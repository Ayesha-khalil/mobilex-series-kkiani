import { readAdminStore } from "./_store.js";

// Public storefront configuration endpoint (never exposes orders, passwords, or secrets).
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const store = await readAdminStore();
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    products: store.products,
    categories: store.categories,
    homepage: store.homepage,
    settings: {
      deliveryCharge: store.settings.deliveryCharge,
      whatsappNumber: store.settings.whatsappNumber,
      storeTagline: store.settings.storeTagline,
    },
  });
}
