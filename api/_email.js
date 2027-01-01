// Shared Brevo Transactional Email helper for MobileX K&K Vercel Serverless Functions.
// Credentials MUST be configured via Vercel Environment Variables (never hardcoded).

const sentEmailKeys = new Set();

export async function sendEmail({ dedupeKey, toEmail, toName, subject, text, html, replyTo }) {
  if (dedupeKey && sentEmailKeys.has(dedupeKey)) {
    return {
      ok: true,
      status: "duplicate_skipped",
      message: "Email notification for this ID was already sent.",
    };
  }

  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || "ayeshakhalil880@gmail.com";
  const senderName = process.env.BREVO_SENDER_NAME || "MobileX K&K";

  if (!apiKey) {
    console.warn(`[email] Brevo not configured for ${dedupeKey || "notification"}: missing BREVO_API_KEY`);
    return {
      ok: false,
      status: "not_configured",
      error: "Email service is not configured. Set BREVO_API_KEY in Vercel environment variables.",
    };
  }

  try {
    const payload = {
      sender: { name: senderName, email: senderEmail },
      to: [{ email: toEmail, name: toName || "Customer" }],
      subject,
      htmlContent: html,
      textContent: text,
    };
    if (replyTo) {
      payload.replyTo = { email: replyTo };
    }

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data?.messageId) {
      const errMsg = data?.message || data?.code || `Brevo HTTP ${response.status}`;
      console.error(`[email] Brevo failed for ${dedupeKey || "notification"}:`, errMsg);
      return {
        ok: false,
        status: "failed",
        error: errMsg,
      };
    }

    if (dedupeKey) sentEmailKeys.add(dedupeKey);
    console.log(`[email] Brevo sent ${dedupeKey || "notification"} (id: ${data.messageId})`);
    return {
      ok: true,
      status: "sent",
      recipient: toEmail,
      messageId: data.messageId,
    };
  } catch (err) {
    const errMsg = err?.message || "Network error contacting Brevo email API";
    console.error(`[email] Brevo exception for ${dedupeKey || "notification"}:`, errMsg);
    return {
      ok: false,
      status: "failed",
      error: errMsg,
    };
  }
}

export async function sendAdminEmail({ dedupeKey, subject, text, html, replyTo }) {
  const adminEmail =
    process.env.ORDER_NOTIFICATION_EMAIL ||
    process.env.ADMIN_EMAIL ||
    "ayeshakhalil880@gmail.com";
  return sendEmail({
    dedupeKey,
    toEmail: adminEmail,
    toName: "MobileX K&K Admin",
    subject,
    text,
    html,
    replyTo,
  });
}

export function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
