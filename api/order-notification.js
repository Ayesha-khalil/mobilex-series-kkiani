import { sendAdminEmail, escapeHtml } from "./_email.js";

// Vercel Serverless Function: Automatic Order Notification (Email + Meta WhatsApp Business Cloud API)
// Credentials MUST be configured via Vercel Environment Variables (never hardcoded).

const DELIVERY_CHARGE = 200; // Central fixed delivery charge (PKR)
const SUPPORTED_CITIES = ["Islamabad", "Rawalpindi"];
const sentOrders = new Set();

function formatMoney(n) {
  return "Rs. " + Number(n || 0).toLocaleString("en-PK");
}

function buildOrderText(order) {
  const subtotal = order.items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0), 0);
  const delivery = DELIVERY_CHARGE;
  const finalTotal = subtotal + delivery;

  const itemLines = order.items
    .map((item) => {
      const lines = [item.name];
      if (item.model) lines.push(`Model: ${item.model}`);
      lines.push(`Qty: ${item.qty}`);
      lines.push(`Price: ${formatMoney(item.price)} (Subtotal: ${formatMoney(item.price * item.qty)})`);
      return lines.join("\n");
    })
    .join("\n\n");

  const noteLine = order.customer.note ? `\nInstructions: ${order.customer.note}` : "";

  return `NEW ORDER - MOBILEX K&K

Order ID: ${order.orderId}
Customer: ${order.customer.name}
Phone: ${order.customer.phone}
City: ${order.customer.city}
Area / Sector: ${order.customer.area}
Address: ${order.customer.address}${noteLine}

Products:
${itemLines}

Subtotal: ${formatMoney(subtotal)}
Delivery Charges (${order.customer.city}): ${formatMoney(delivery)}
Final Payable Amount: ${formatMoney(finalTotal)}
Payment Method: ${order.paymentMethod || "Cash on Delivery"}

NEW ORDER RECEIVED.`;
}

async function sendWithRetry(url, token, payload, maxRetries = 2) {
  let lastError = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        return { ok: true, data };
      }

      lastError = data?.error?.message || `Meta API HTTP ${response.status}`;
      const isRetryable = response.status === 429 || response.status >= 500;
      if (!isRetryable || attempt === maxRetries) {
        return { ok: false, status: response.status, error: lastError, data };
      }
    } catch (err) {
      lastError = err?.message || "Network error contacting Meta WhatsApp API";
      if (attempt === maxRetries) {
        return { ok: false, status: 502, error: lastError };
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
  }

  return { ok: false, status: 502, error: lastError || "Unknown error" };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const order = req.body;
  if (
    !order ||
    !order.orderId ||
    !order.customer?.name ||
    !order.customer?.phone ||
    !order.customer?.city ||
    !order.customer?.area ||
    !order.customer?.address ||
    !Array.isArray(order.items) ||
    order.items.length === 0
  ) {
    return res.status(400).json({
      ok: false,
      status: "invalid_order",
      error: "Incomplete order details. Order notification was not sent.",
    });
  }

  if (!SUPPORTED_CITIES.includes(order.customer.city)) {
    return res.status(400).json({
      ok: false,
      status: "unsupported_city",
      error: "Delivery is currently limited to Islamabad and Rawalpindi only.",
    });
  }

  if (sentOrders.has(order.orderId)) {
    return res.status(200).json({
      ok: true,
      status: "duplicate_skipped",
      orderId: order.orderId,
      message: "Notification for this order was already sent.",
    });
  }

  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const recipient = (process.env.WHATSAPP_RECIPIENT_NUMBER || "923170501579").replace(/[^\d]/g, "");
  const apiVersion = process.env.WHATSAPP_API_VERSION || "v21.0";
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || "en_US";

  const messageText = buildOrderText(order);

  // 1. Automatic Admin Email Notification via Resend
  const subtotal = order.items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0), 0);
  const delivery = DELIVERY_CHARGE;
  const finalTotal = subtotal + delivery;
  const emailResult = await sendAdminEmail({
    dedupeKey: `order:${order.orderId}`,
    subject: "New Order Received - MobileX K&K",
    replyTo: order.customer.email || undefined,
    text: `${messageText}\nCustomer Email: ${order.customer.email || "Not provided"}\nOrder Date: ${order.orderDate || new Date().toLocaleString("en-PK")}`,
    html: `<div style="font-family:sans-serif;max-width:600px;border:1px solid #e5e0d5;border-radius:12px;overflow:hidden">
      <div style="background:#0b0b0b;color:#c9a44c;padding:18px 22px"><strong>New Order Received - MobileX K&amp;K</strong></div>
      <div style="padding:20px 22px;color:#141519;font-size:14px;line-height:1.6">
        <p><strong>Order ID:</strong> ${escapeHtml(order.orderId)}<br>
        <strong>Order Date:</strong> ${escapeHtml(order.orderDate || new Date().toLocaleString("en-PK"))}<br>
        <strong>Payment Method:</strong> ${escapeHtml(order.paymentMethod || "Cash on Delivery")}</p>
        <p><strong>Customer:</strong> ${escapeHtml(order.customer.name)}<br>
        <strong>Phone:</strong> ${escapeHtml(order.customer.phone)}<br>
        <strong>Email:</strong> ${escapeHtml(order.customer.email || "Not provided")}<br>
        <strong>City:</strong> ${escapeHtml(order.customer.city)}<br>
        <strong>Area / Sector:</strong> ${escapeHtml(order.customer.area)}<br>
        <strong>Address:</strong> ${escapeHtml(order.customer.address)}</p>
        <pre style="background:#f7f5f0;padding:12px;border-radius:8px;white-space:pre-wrap;font-family:inherit">${escapeHtml(messageText)}</pre>
        <p><strong>Subtotal:</strong> ${formatMoney(subtotal)}<br>
        <strong>Delivery (${escapeHtml(order.customer.city)}):</strong> ${formatMoney(delivery)}<br>
        <strong>Final Payable Amount:</strong> ${formatMoney(finalTotal)}</p>
      </div>
    </div>`,
  });

  if (!phoneNumberId || !accessToken) {
    return res.status(emailResult.ok ? 200 : 503).json({
      ok: emailResult.ok,
      status: emailResult.ok ? "email_sent_wa_not_configured" : "not_configured",
      orderId: order.orderId,
      emailStatus: emailResult.status,
      emailMessageId: emailResult.messageId || null,
      emailError: emailResult.error || null,
      whatsappStatus: "not_configured",
      error: emailResult.ok
        ? null
        : "Neither WhatsApp Cloud API nor Email (RESEND_API_KEY) credentials are configured in Vercel.",
    });
  }

  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  const payload = templateName
    ? {
        messaging_product: "whatsapp",
        to: recipient,
        type: "template",
        template: {
          name: templateName,
          language: { code: templateLang },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: String(order.orderId) },
                { type: "text", text: String(order.customer.name) },
                { type: "text", text: String(order.customer.phone) },
                { type: "text", text: String(order.customer.address) },
                { type: "text", text: formatMoney(order.total) },
              ],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "text",
        text: { preview_url: false, body: messageText },
      };

  const result = await sendWithRetry(endpoint, accessToken, payload);

  if (!result.ok) {
    return res.status(emailResult.ok ? 200 : (result.status || 502)).json({
      ok: emailResult.ok,
      status: emailResult.ok ? "email_sent_wa_failed" : "failed",
      orderId: order.orderId,
      emailStatus: emailResult.status,
      emailMessageId: emailResult.messageId || null,
      emailError: emailResult.error || null,
      whatsappStatus: "failed",
      error: result.error,
    });
  }

  sentOrders.add(order.orderId);
  return res.status(200).json({
    ok: true,
    status: "sent",
    orderId: order.orderId,
    recipient: `+${recipient}`,
    messageId: result.data?.messages?.[0]?.id || null,
    emailStatus: emailResult.status,
    emailMessageId: emailResult.messageId || null,
    emailError: emailResult.error || null,
  });
}
