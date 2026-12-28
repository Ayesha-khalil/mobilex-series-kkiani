// Shared Resend transactional email helper for MobileX K&K Vercel Serverless Functions.
// Credentials MUST be configured via Vercel Environment Variables (never hardcoded).

const sentEmailKeys = new Set();

export async function sendAdminEmail({ dedupeKey, subject, text, html, replyTo }) {
  if (dedupeKey && sentEmailKeys.has(dedupeKey)) {
    return {
      ok: true,
      status: "duplicate_skipped",
      message: "Email notification for this ID was already sent.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail =
    process.env.ORDER_NOTIFICATION_EMAIL ||
    process.env.ADMIN_EMAIL ||
    "ayeshakhalil880@gmail.com";
  const fromEmail = process.env.RESEND_FROM_EMAIL || "MobileX K&K <onboarding@resend.dev>";

  if (!apiKey) {
    console.warn(`[email] Not configured for ${dedupeKey || subject}: missing RESEND_API_KEY`);
    return {
      ok: false,
      status: "not_configured",
      error: "Email service is not configured. Set RESEND_API_KEY (and optionally RESEND_FROM_EMAIL) in Vercel environment variables.",
    };
  }

  try {
    const payload = {
      from: fromEmail,
      to: [adminEmail],
      subject,
      text,
      html,
    };
    if (replyTo) payload.reply_to = replyTo;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data?.id) {
      const errMsg = data?.message || data?.error || `Resend HTTP ${response.status}`;
      console.error(`[email] Failed for ${dedupeKey || subject}:`, errMsg);
      return {
        ok: false,
        status: "failed",
        error: errMsg,
      };
    }

    if (dedupeKey) sentEmailKeys.add(dedupeKey);
    console.log(`[email] Sent ${dedupeKey || subject} -> ${adminEmail} (id: ${data.id})`);
    return {
      ok: true,
      status: "sent",
      recipient: adminEmail,
      messageId: data.id,
    };
  } catch (err) {
    const errMsg = err?.message || "Network error contacting email provider";
    console.error(`[email] Exception for ${dedupeKey || subject}:`, errMsg);
    return {
      ok: false,
      status: "failed",
      error: errMsg,
    };
  }
}

export function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
