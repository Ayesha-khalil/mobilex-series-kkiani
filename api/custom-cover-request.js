import { sendAdminEmail, escapeHtml } from "./_email.js";

// Vercel Serverless Function: Custom Phone Cover Request (Brevo Email + WhatsApp Cloud API)
// Never hardcode credentials. Configure BREVO_API_KEY, WHATSAPP_*, and optional BLOB_READ_WRITE_TOKEN in Vercel.

const ALLOWED_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const sentCustomRequests = new Set();

function validateImageMeta(img, label) {
  if (!img) return null;
  if (!ALLOWED_TYPES.has(String(img.type || "").toLowerCase())) {
    return `${label} must be a JPG, JPEG, PNG, or WebP image.`;
  }
  if (Number(img.size || 0) > MAX_IMAGE_BYTES) {
    return `${label} must be 5 MB or smaller.`;
  }
  return null;
}

function buildCustomMessage(reqData) {
  const lines = [
    "CUSTOM COVER REQUEST - MOBILEX K&K",
    "",
    `Request ID: ${reqData.requestId}`,
    `Customer: ${reqData.name}`,
    `WhatsApp / Phone: ${reqData.phone}`,
    `Phone Brand: ${reqData.brand}`,
    `Exact Model: ${reqData.model}`,
    `Design Type: ${reqData.designType}`,
  ];
  if (reqData.colors) lines.push(`Preferred Colours: ${reqData.colors}`);
  if (reqData.customText) lines.push(`Custom Text to Print: ${reqData.customText}`);
  if (reqData.instructions) lines.push(`Instructions: ${reqData.instructions}`);
  if (reqData.mainImage?.name) lines.push(`Main Photo: ${reqData.mainImage.name}${reqData.mainImage.url ? ` (${reqData.mainImage.url})` : ""}`);
  if (reqData.refImage?.name) lines.push(`Reference Photo: ${reqData.refImage.name}${reqData.refImage.url ? ` (${reqData.refImage.url})` : ""}`);
  lines.push("");
  lines.push("Price: To be confirmed after design review");
  lines.push("Delivery: Islamabad / Rawalpindi (Rs. 200)");
  lines.push("NEW CUSTOMIZATION REQUEST RECEIVED.");
  return lines.join("\n");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = req.body || {};
  const { name, phone, brand, model, designType, colors, customText, instructions, mainImage, refImage } = body;

  if (!name || !phone || !brand || !model || !designType || !mainImage) {
    return res.status(400).json({
      ok: false,
      status: "invalid_request",
      error: "Please fill in all required fields and upload your main picture.",
    });
  }

  const mainImgErr = validateImageMeta(mainImage, "Main picture");
  if (mainImgErr) return res.status(400).json({ ok: false, status: "invalid_image", error: mainImgErr });

  if (refImage) {
    const refImgErr = validateImageMeta(refImage, "Reference image");
    if (refImgErr) return res.status(400).json({ ok: false, status: "invalid_image", error: refImgErr });
  }

  const requestId = body.requestId || `MXK-C${Math.floor(100000 + Math.random() * 900000)}`;
  if (sentCustomRequests.has(requestId)) {
    return res.status(200).json({
      ok: true,
      requestId,
      storageStatus: "already_processed",
      whatsappStatus: "duplicate_skipped",
    });
  }

  // Note: Persistent image storage requires BLOB_READ_WRITE_TOKEN (Vercel Blob) or S3-compatible credentials.
  const storageStatus = process.env.BLOB_READ_WRITE_TOKEN ? "configured_pending_sdk" : "not_configured";

  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const recipient = (process.env.WHATSAPP_RECIPIENT_NUMBER || "923170501579").replace(/[^\d]/g, "");
  const apiVersion = process.env.WHATSAPP_API_VERSION || "v21.0";

  let whatsappStatus = "not_configured";
  let whatsappError = "";

  const customMessageText = buildCustomMessage({
    requestId,
    name,
    phone,
    brand,
    model,
    designType,
    colors,
    customText,
    instructions,
    mainImage,
    refImage,
  });

  // 1. Automatic Admin Email Notification via Brevo
  const emailResult = await sendAdminEmail({
    dedupeKey: `custom:${requestId}`,
    subject: "New Custom Phone Cover Request - MobileX K&K",
    text: `${customMessageText}\nSubmission Date: ${new Date().toLocaleString("en-PK")}\nStorage Status: ${storageStatus}`,
    html: `<div style="font-family:sans-serif;max-width:600px;border:1px solid #e5e0d5;border-radius:12px;overflow:hidden">
      <div style="background:#0b0b0b;color:#c9a44c;padding:18px 22px"><strong>New Custom Phone Cover Request - MobileX K&amp;K</strong></div>
      <div style="padding:20px 22px;color:#141519;font-size:14px;line-height:1.6">
        <p><strong>Request ID:</strong> ${escapeHtml(requestId)}<br>
        <strong>Submitted:</strong> ${escapeHtml(new Date().toLocaleString("en-PK"))}</p>
        <p><strong>Customer:</strong> ${escapeHtml(name)}<br>
        <strong>WhatsApp / Phone:</strong> ${escapeHtml(phone)}<br>
        <strong>Brand &amp; Model:</strong> ${escapeHtml(brand)} — ${escapeHtml(model)}<br>
        <strong>Design Type:</strong> ${escapeHtml(designType)}<br>
        <strong>Preferred Colours:</strong> ${escapeHtml(colors || "Not specified")}<br>
        <strong>Custom Text:</strong> ${escapeHtml(customText || "None")}<br>
        <strong>Instructions:</strong> ${escapeHtml(instructions || "None")}</p>
        <p><strong>Main Photo:</strong> ${escapeHtml(mainImage.name)}${mainImage.url ? ` — <a href="${escapeHtml(mainImage.url)}">Preview / Download</a>` : " (cloud storage not configured yet)"}<br>
        ${refImage?.name ? `<strong>Reference Image:</strong> ${escapeHtml(refImage.name)}${refImage.url ? ` — <a href="${escapeHtml(refImage.url)}">Preview / Download</a>` : " (cloud storage not configured yet)"}` : ""}</p>
      </div>
    </div>`,
  });

  if (phoneNumberId && accessToken) {
    const messageText = customMessageText;

    try {
      const response = await fetch(`https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: recipient,
          type: "text",
          text: { preview_url: false, body: messageText },
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        whatsappStatus = "sent";
        sentCustomRequests.add(requestId);
      } else {
        whatsappStatus = "failed";
        whatsappError = data?.error?.message || `Meta API HTTP ${response.status}`;
      }
    } catch (err) {
      whatsappStatus = "failed";
      whatsappError = err?.message || "Network error contacting Meta WhatsApp API";
    }
  }

  return res.status(200).json({
    ok: true,
    requestId,
    storageStatus,
    emailStatus: emailResult.status,
    emailMessageId: emailResult.messageId || null,
    emailError: emailResult.error || null,
    whatsappStatus,
    whatsappError,
    recipient: `+${recipient}`,
  });
}
