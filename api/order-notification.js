import { sendAdminEmail, sendEmail, escapeHtml } from "./_email.js";
import { PRODUCT_CATALOG } from "./_catalog.js";
import { readAdminStore, writeAdminStore } from "./_store.js";

// Vercel Serverless Function: Automatic Order Notification (Brevo Email + Meta WhatsApp Cloud API)
// Credentials MUST be configured via Vercel Environment Variables (never hardcoded).

const DELIVERY_CHARGE = 200; // Central fixed delivery charge (PKR)
const SUPPORTED_CITIES = ["Islamabad", "Rawalpindi"];
const sentOrders = new Set();

function formatMoney(n) {
  return "Rs. " + Number(n || 0).toLocaleString("en-PK");
}

/** Validate items against server-side PRODUCT_CATALOG + admin store and compute authoritative totals. */
function computeAuthoritativeOrder(items, store) {
  const verifiedItems = [];
  let subtotal = 0;
  const deletedSet = new Set((store?.products?.deleted || []).map(Number));
  const addedMap = new Map((store?.products?.added || []).map((p) => [Number(p.id), p]));
  const updatedMap = store?.products?.updated || {};
  const delivery = Number.isFinite(Number(store?.settings?.deliveryCharge))
    ? Math.max(0, Math.round(Number(store.settings.deliveryCharge)))
    : DELIVERY_CHARGE;

  for (const raw of items) {
    const id = Number(raw?.id);
    const qty = Number(raw?.qty);
    if (deletedSet.has(id)) return null;

    const base = PRODUCT_CATALOG[id] || addedMap.get(id);
    const override = updatedMap[id] || {};
    const catalogItem = base ? { ...base, ...override } : null;
    if (!catalogItem || catalogItem.available === false || !Number.isInteger(qty) || qty < 1 || qty > 50) {
      return null;
    }
    const unitPrice = Number(catalogItem.price);
    const lineTotal = unitPrice * qty;
    subtotal += lineTotal;
    verifiedItems.push({
      id: catalogItem.id,
      name: catalogItem.name,
      model: raw?.model ? String(raw.model).trim() : (catalogItem.model || ""),
      qty,
      unitPrice,
      lineTotal,
    });
  }

  const finalTotal = subtotal + delivery;
  return { verifiedItems, subtotal, delivery, finalTotal };
}

function splitModelAndColour(modelStr) {
  const raw = String(modelStr || "").trim();
  const match = raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (match) {
    return { model: match[1].trim(), colour: match[2].trim() };
  }
  return { model: raw, colour: "" };
}

function buildOrderText(order, computed) {
  const { verifiedItems, subtotal, delivery, finalTotal } = computed;
  const itemLines = verifiedItems
    .map((item) => {
      const { model, colour } = splitModelAndColour(item.model);
      const lines = [item.name];
      if (model) lines.push(`Model: ${model}`);
      if (colour) lines.push(`Colour: ${colour}`);
      lines.push(`Qty: ${item.qty}`);
      lines.push(`Unit Price: ${formatMoney(item.unitPrice)} (Subtotal: ${formatMoney(item.lineTotal)})`);
      return lines.join("\n");
    })
    .join("\n\n");

  const noteLine = order.customer.note ? `\nInstructions: ${order.customer.note}` : "";

  return `NEW ORDER - MOBILEX K&K

Order ID: ${order.orderId}
Order Date: ${order.orderDate}
Payment Method: ${order.paymentMethod || "Cash on Delivery"}

Customer: ${order.customer.name}
Phone: ${order.customer.phone}
Email: ${order.customer.email || "Not provided"}
City: ${order.customer.city}
Area / Sector: ${order.customer.area}
Address: ${order.customer.address}${noteLine}

Products:
${itemLines}

Subtotal: ${formatMoney(subtotal)}
Delivery Charges (${order.customer.city}): ${formatMoney(delivery)}
Final Payable Amount: ${formatMoney(finalTotal)}

NEW ORDER RECEIVED.`;
}

function buildOrderHtml(order, computed) {
  const { verifiedItems, subtotal, delivery, finalTotal } = computed;
  const rowsHtml = verifiedItems
    .map(
      (item) => {
        const { model, colour } = splitModelAndColour(item.model);
        return `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #e8e4da;color:#141519;">
          <strong>${escapeHtml(item.name)}</strong>
          ${model ? `<div style="font-size:12px;color:#666157;margin-top:2px;">Model: ${escapeHtml(model)}</div>` : ""}
          ${colour ? `<div style="font-size:12px;color:#666157;margin-top:2px;">Colour: ${escapeHtml(colour)}</div>` : ""}
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #e8e4da;text-align:center;color:#141519;">${item.qty}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e8e4da;text-align:right;color:#141519;white-space:nowrap;">${formatMoney(item.unitPrice)}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e8e4da;text-align:right;font-weight:700;color:#0b0b0b;white-space:nowrap;">${formatMoney(item.lineTotal)}</td>
      </tr>`;
      }
    )
    .join("");

  return `<!doctype html>
<html>
<body style="margin:0;padding:16px;background:#f7f5f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e0d5;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="background:#0b0b0b;padding:22px 24px;border-bottom:2px solid #c9a44c;">
        <div style="font-size:11px;letter-spacing:2px;color:#c9a44c;font-weight:700;text-transform:uppercase;">MobileX K&amp;K</div>
        <h1 style="margin:6px 0 0;font-size:20px;color:#ffffff;">New Order Received</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:22px 24px;color:#141519;font-size:14px;line-height:1.6;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#faf9f6;border:1px solid #e8e4da;border-radius:10px;padding:12px 14px;margin-bottom:18px;">
          <tr>
            <td style="padding:4px 0;"><strong>Order ID:</strong> ${escapeHtml(order.orderId)}</td>
            <td style="padding:4px 0;text-align:right;"><strong>Date:</strong> ${escapeHtml(order.orderDate)}</td>
          </tr>
          <tr>
            <td colspan="2" style="padding:4px 0;"><strong>Payment Method:</strong> ${escapeHtml(order.paymentMethod || "Cash on Delivery")}</td>
          </tr>
        </table>

        <h2 style="margin:0 0 8px;font-size:14px;color:#0b0b0b;text-transform:uppercase;letter-spacing:0.5px;">Customer &amp; Delivery Details</h2>
        <p style="margin:0 0 18px;">
          <strong>Full Name:</strong> ${escapeHtml(order.customer.name)}<br>
          <strong>Phone Number:</strong> ${escapeHtml(order.customer.phone)}<br>
          <strong>Email:</strong> ${escapeHtml(order.customer.email || "Not provided")}<br>
          <strong>City:</strong> ${escapeHtml(order.customer.city)}<br>
          <strong>Area / Sector:</strong> ${escapeHtml(order.customer.area)}<br>
          <strong>Delivery Address:</strong> ${escapeHtml(order.customer.address)}
          ${order.customer.note ? `<br><strong>Instructions:</strong> ${escapeHtml(order.customer.note)}` : ""}
        </p>

        <h2 style="margin:0 0 8px;font-size:14px;color:#0b0b0b;text-transform:uppercase;letter-spacing:0.5px;">Order Items</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:13px;margin-bottom:16px;">
          <thead>
            <tr style="background:#0b0b0b;color:#e6c97a;">
              <th align="left" style="padding:9px 8px;">Product</th>
              <th align="center" style="padding:9px 8px;">Qty</th>
              <th align="right" style="padding:9px 8px;">Unit Price</th>
              <th align="right" style="padding:9px 8px;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#faf9f6;border:1px solid #e8e4da;border-radius:10px;padding:12px 14px;font-size:14px;">
          <tr>
            <td style="padding:4px 0;color:#666157;">Products Subtotal</td>
            <td style="padding:4px 0;text-align:right;font-weight:600;">${formatMoney(subtotal)}</td>
          </tr>
          <tr>
            <td style="padding:4px 0;color:#666157;">Delivery Charges (${escapeHtml(order.customer.city)})</td>
            <td style="padding:4px 0;text-align:right;font-weight:600;">${formatMoney(delivery)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0 2px;border-top:1px solid #e0dbd0;font-size:15px;font-weight:700;color:#0b0b0b;">Final Payable Amount</td>
            <td style="padding:8px 0 2px;border-top:1px solid #e0dbd0;text-align:right;font-size:16px;font-weight:700;color:#9e7a28;">${formatMoney(finalTotal)}</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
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

  const store = await readAdminStore();
  const computed = computeAuthoritativeOrder(order.items, store);
  if (!computed) {
    return res.status(400).json({
      ok: false,
      status: "invalid_items",
      error: "One or more ordered products or quantities are invalid.",
    });
  }

  if (sentOrders.has(order.orderId)) {
    return res.status(200).json({
      ok: true,
      status: "duplicate_skipped",
      orderId: order.orderId,
      emailStatus: "duplicate_skipped",
      whatsappStatus: "duplicate_skipped",
      message: "Notification for this order was already sent.",
    });
  }

  const normalizedOrder = {
    ...order,
    orderDate: order.orderDate || new Date().toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" }),
  };

  // Persist order into admin store for Order Management & Dashboard
  if (!store.orders.some((o) => o.orderId === order.orderId)) {
    store.orders.unshift({
      orderId: order.orderId,
      orderDate: normalizedOrder.orderDate,
      createdAt: order.createdAt || new Date().toISOString(),
      status: "Pending",
      paymentMethod: order.paymentMethod || "Cash on Delivery",
      customer: {
        name: order.customer.name,
        phone: order.customer.phone,
        email: order.customer.email || "",
        city: order.customer.city,
        area: order.customer.area,
        address: order.customer.address,
        note: order.customer.note || "",
      },
      items: computed.verifiedItems,
      subtotal: computed.subtotal,
      deliveryCharge: computed.delivery,
      total: computed.finalTotal,
    });
    try {
      await writeAdminStore(store);
    } catch (err) {
      console.error("[order-notification] Failed to persist order:", err?.message || err);
    }
  }

  const messageText = buildOrderText(normalizedOrder, computed);
  const messageHtml = buildOrderHtml(normalizedOrder, computed);

  // 1. Automatic Admin Email Notification via Brevo
  const emailResult = await sendAdminEmail({
    dedupeKey: `order:${order.orderId}`,
    subject: "New Order Received - MobileX K&K",
    replyTo: order.customer.email || undefined,
    text: messageText,
    html: messageHtml,
  });

  // 1b. Automatic Customer Order Confirmation Email via Brevo (if customer provided a valid email)
  const customerEmail = String(order.customer.email || "").trim();
  const hasValidCustomerEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail);
  let customerEmailResult = { ok: false, status: "not_provided", messageId: null, error: null };
  if (hasValidCustomerEmail) {
    const customerText =
`Thank you for your order with MobileX K&K!

Order ID: ${normalizedOrder.orderId}
Order Status: Pending (Order Received)
Order Date: ${normalizedOrder.orderDate}

Delivery Details:
City: ${normalizedOrder.customer.city}
Area / Sector: ${normalizedOrder.customer.area}
Address: ${normalizedOrder.customer.address}

${messageText.split("Products:\n")[1] || ""}`;

    const customerHtml = messageHtml
      .replace("New Order Received</h1>", "Order Confirmed — Thank You!</h1>")
      .replace(
        "<h2 style=\"margin:0 0 8px;font-size:14px;color:#0b0b0b;text-transform:uppercase;letter-spacing:0.5px;\">Customer &amp; Delivery Details</h2>",
        `<p style="margin:0 0 14px;color:#141519;">Hi <strong>${escapeHtml(normalizedOrder.customer.name)}</strong>, thank you for ordering from <strong>MobileX K&amp;K</strong>! Your order status is currently <strong>Pending (Order Received)</strong>.</p><h2 style="margin:0 0 8px;font-size:14px;color:#0b0b0b;text-transform:uppercase;letter-spacing:0.5px;">Delivery Details</h2>`
      )
      .replace(
        "NEW ORDER RECEIVED.",
        "Questions? WhatsApp us at 0317 0501579."
      );

    customerEmailResult = await sendEmail({
      dedupeKey: `customer-order:${order.orderId}`,
      toEmail: customerEmail,
      toName: normalizedOrder.customer.name,
      subject: `Order Confirmed (${order.orderId}) - MobileX K&K`,
      text: customerText,
      html: customerHtml,
    });
  }

  // Record email delivery status on saved order for Admin Panel visibility
  try {
    const idx = store.orders.findIndex((o) => o.orderId === order.orderId);
    if (idx !== -1) {
      store.orders[idx].adminEmailStatus = emailResult.status;
      store.orders[idx].customerEmailStatus = customerEmailResult.status;
      await writeAdminStore(store);
    }
  } catch (err) {
    console.error("[order-notification] Failed to update order email status:", err?.message || err);
  }

  // 2. Automatic WhatsApp Cloud API Notification (if configured)
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const recipient = (process.env.WHATSAPP_RECIPIENT_NUMBER || "923170501579").replace(/[^\d]/g, "");
  const apiVersion = process.env.WHATSAPP_API_VERSION || "v21.0";
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || "en_US";

  if (!phoneNumberId || !accessToken) {
    if (emailResult.ok) sentOrders.add(order.orderId);
    return res.status(emailResult.ok ? 200 : 503).json({
      ok: emailResult.ok,
      status: emailResult.ok ? "email_sent_wa_not_configured" : "not_configured",
      orderId: order.orderId,
      subtotal: computed.subtotal,
      deliveryCharge: computed.delivery,
      total: computed.finalTotal,
      emailStatus: emailResult.status,
      emailMessageId: emailResult.messageId || null,
      emailError: emailResult.error || null,
      customerEmailStatus: customerEmailResult.status,
      customerEmailMessageId: customerEmailResult.messageId || null,
      customerEmailError: customerEmailResult.error || null,
      whatsappStatus: "not_configured",
      error: emailResult.ok
        ? null
        : emailResult.error || "Email (BREVO_API_KEY) and WhatsApp credentials are not configured in Vercel.",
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
                { type: "text", text: formatMoney(computed.finalTotal) },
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

  const waResult = await sendWithRetry(endpoint, accessToken, payload);
  if (emailResult.ok || waResult.ok) {
    sentOrders.add(order.orderId);
  }

  return res.status(emailResult.ok || waResult.ok ? 200 : (waResult.status || 502)).json({
    ok: emailResult.ok || waResult.ok,
    status: waResult.ok ? "sent" : (emailResult.ok ? "email_sent_wa_failed" : "failed"),
    orderId: order.orderId,
    subtotal: computed.subtotal,
    deliveryCharge: computed.delivery,
    total: computed.finalTotal,
    recipient: `+${recipient}`,
    messageId: waResult.data?.messages?.[0]?.id || null,
    emailStatus: emailResult.status,
    emailMessageId: emailResult.messageId || null,
    emailError: emailResult.error || null,
    customerEmailStatus: customerEmailResult.status,
    customerEmailMessageId: customerEmailResult.messageId || null,
    customerEmailError: customerEmailResult.error || null,
    whatsappStatus: waResult.ok ? "sent" : "failed",
    error: waResult.ok ? null : waResult.error,
  });
}
