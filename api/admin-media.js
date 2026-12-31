import { requireAdminAuth } from "./_auth.js";
import {
  readAdminStore,
  writeAdminStore,
  uploadBlobFile,
  deleteBlobFile,
  isPersistentStorageConfigured,
} from "./_store.js";

const ALLOWED_MIME = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp", "image/svg+xml"]);
const MAX_BYTES = 5 * 1024 * 1024;

export default async function handler(req, res) {
  const session = requireAdminAuth(req, res);
  if (!session) return;

  if (req.method === "POST") {
    if (!isPersistentStorageConfigured()) {
      return res.status(503).json({
        ok: false,
        status: "not_configured",
        error: "Persistent image storage requires BLOB_READ_WRITE_TOKEN in Vercel environment variables.",
      });
    }

    const { filename, contentType, dataUrl, label } = req.body || {};
    if (!filename || !dataUrl || typeof dataUrl !== "string") {
      return res.status(400).json({ ok: false, error: "Missing image file payload." });
    }

    const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ ok: false, error: "Invalid base64 image data URL." });
    }

    const mime = (contentType || match[1] || "").toLowerCase();
    if (!ALLOWED_MIME.has(mime)) {
      return res.status(400).json({ ok: false, error: "Only JPG, PNG, WebP, and SVG images are supported." });
    }

    const buffer = Buffer.from(match[2], "base64");
    if (buffer.length > MAX_BYTES) {
      return res.status(400).json({ ok: false, error: "Image must be 5 MB or smaller." });
    }

    try {
      const uploaded = await uploadBlobFile({ filename, contentType: mime, buffer });
      const store = await readAdminStore();
      const mediaItem = {
        id: `med-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        name: filename,
        label: String(label || filename).trim(),
        url: uploaded.url,
        contentType: mime,
        size: buffer.length,
        uploadedAt: new Date().toISOString(),
      };
      store.media.unshift(mediaItem);
      await writeAdminStore(store);
      return res.status(200).json({ ok: true, media: mediaItem });
    } catch (err) {
      console.error("[admin-media] Upload failed:", err?.message || err);
      return res.status(502).json({ ok: false, error: err?.message || "Failed to upload image." });
    }
  }

  if (req.method === "DELETE") {
    const { id, url } = req.body || {};
    const store = await readAdminStore();
    const target = store.media.find((m) => (id && m.id === id) || (url && m.url === url));
    const targetUrl = target?.url || url;

    if (targetUrl) {
      await deleteBlobFile(targetUrl);
    }
    store.media = store.media.filter((m) => m.id !== id && m.url !== targetUrl);
    await writeAdminStore(store);
    return res.status(200).json({ ok: true });
  }

  res.setHeader("Allow", "POST, DELETE");
  return res.status(405).json({ ok: false, error: "Method not allowed" });
}
