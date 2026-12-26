// Vercel Serverless Function: Automatic WhatsApp Order Notification
// Uses the official Meta WhatsApp Business Cloud API.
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
  const recipient = (process.env.WHATSAPP_RECIPIENT_NUMBER || "923325550883").replace(/[^\d]/g, "");
  const apiVersion = process.env.WHATSAPP_API_VERSION || "v21.0";
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || "en_US";

  if (!phoneNumberId || !accessToken) {
    return res.status(503).json({
      ok: false,
      status: "not_configured",
      orderId: order.orderId,
      error:
        "WhatsApp Business Cloud API credentials are not configured. Set WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_ACCESS_TOKEN in Vercel environment variables.",
    });
  }

  const messageText = buildOrderText(order);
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
    return res.status(result.status || 502).json({
      ok: false,
      status: "failed",
      orderId: order.orderId,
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
  });
}
