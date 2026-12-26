// Vercel Serverless Function: Private Admin Endpoint for Customer Customization Requests
// Protected by ADMIN_PASSWORD environment variable.

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(503).json({
      ok: false,
      status: "not_configured",
      error: "ADMIN_PASSWORD is not configured in Vercel environment variables.",
    });
  }

  const authHeader = req.headers.authorization || "";
  const supplied = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (supplied !== adminPassword) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }

  const hasBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  return res.status(200).json({
    ok: true,
    storageStatus: hasBlob ? "configured" : "not_configured",
    requests: [],
    note: hasBlob
      ? "Cloud storage token detected. Install @vercel/blob to list persisted files from Vercel Blob."
      : "Set BLOB_READ_WRITE_TOKEN in Vercel to enable persistent server-side photo storage.",
  });
}
