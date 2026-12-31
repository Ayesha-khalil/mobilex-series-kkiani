import { requireAdminAuth, hashPassword, verifyPasswordHash, safeEqual } from "./_auth.js";
import { readAdminStore, writeAdminStore, isPersistentStorageConfigured } from "./_store.js";
import { PRODUCT_CATALOG } from "./_catalog.js";

const ORDER_STATUSES = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered"];

export default async function handler(req, res) {
  const session = requireAdminAuth(req, res);
  if (!session) return;

  if (req.method === "GET") {
    const store = await readAdminStore();
    const { passwordHash, ...safeSettings } = store.settings;
    return res.status(200).json({
      ok: true,
      persistentStorage: isPersistentStorageConfigured(),
      baseProducts: Object.values(PRODUCT_CATALOG),
      store: {
        ...store,
        settings: {
          ...safeSettings,
          adminEmail: safeSettings.adminEmail || process.env.ADMIN_EMAIL || "ayeshakhalil880@gmail.com",
          hasCustomPassword: Boolean(passwordHash),
        },
      },
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = req.body || {};
  const { type, action, payload } = body;
  const store = await readAdminStore();

  try {
    if (type === "product") {
      if (action === "create") {
        const name = String(payload?.name || "").trim();
        const category = String(payload?.category || "").trim();
        const price = Number(payload?.price);
        if (!name || !category || !Number.isFinite(price) || price < 0) {
          return res.status(400).json({ ok: false, error: "Product name, category, and valid price are required." });
        }
        const id = Date.now();
        const stockVal = payload?.stock !== undefined && payload?.stock !== "" ? Math.max(0, Math.round(Number(payload.stock))) : 10;
        const saleVal = payload?.salePrice !== undefined && payload?.salePrice !== "" && Number(payload.salePrice) > 0 ? Math.round(Number(payload.salePrice)) : null;
        const isAvailable = payload?.available !== false && payload?.status !== "inactive";
        const newProduct = {
          id,
          name,
          category,
          brand: String(payload?.brand || "").trim(),
          model: String(payload?.model || "").trim(),
          style: String(payload?.style || "").trim(),
          price: Math.round(price),
          ...(saleVal ? { salePrice: saleVal } : {}),
          stock: stockVal,
          status: isAvailable ? "active" : "inactive",
          available: isAvailable,
          createdAt: new Date().toISOString(),
          img: String(payload?.img || "cover-aesthetic-butterfly.jpg").trim(),
          gallery: Array.isArray(payload?.gallery) ? payload.gallery : [],
          fit: payload?.fit === "cover" ? "cover" : "cutout",
          badge: String(payload?.badge || category).trim(),
          desc: String(payload?.desc || "").trim(),
          isAdminAdded: true,
          tags: `${name} ${category} ${payload?.brand || ""} ${payload?.model || ""} ${payload?.style || ""}`.toLowerCase(),
        };
        store.products.added.push(newProduct);
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, product: newProduct, persistentStorage: isPersistentStorageConfigured() });
      }

      if (action === "update") {
        const id = Number(payload?.id);
        if (!id) return res.status(400).json({ ok: false, error: "Product ID is required." });
        const addedIdx = store.products.added.findIndex((p) => Number(p.id) === id);
        const fields = {
          ...(payload?.name !== undefined ? { name: String(payload.name).trim() } : {}),
          ...(payload?.category !== undefined ? { category: String(payload.category).trim() } : {}),
          ...(payload?.brand !== undefined ? { brand: String(payload.brand).trim() } : {}),
          ...(payload?.model !== undefined ? { model: String(payload.model).trim() } : {}),
          ...(payload?.style !== undefined ? { style: String(payload.style).trim() } : {}),
          ...(payload?.price !== undefined ? { price: Math.round(Number(payload.price)) } : {}),
          ...(payload?.salePrice !== undefined ? { salePrice: payload.salePrice !== "" && Number(payload.salePrice) > 0 ? Math.round(Number(payload.salePrice)) : null } : {}),
          ...(payload?.stock !== undefined && payload?.stock !== "" ? { stock: Math.max(0, Math.round(Number(payload.stock))) } : {}),
          ...(payload?.img !== undefined ? { img: String(payload.img).trim() } : {}),
          ...(payload?.gallery !== undefined ? { gallery: Array.isArray(payload.gallery) ? payload.gallery : [] } : {}),
          ...(payload?.badge !== undefined ? { badge: String(payload.badge).trim() } : {}),
          ...(payload?.desc !== undefined ? { desc: String(payload.desc).trim() } : {}),
          ...(payload?.available !== undefined ? { available: Boolean(payload.available), status: Boolean(payload.available) ? "active" : "inactive" } : {}),
        };
        if (addedIdx > -1) {
          store.products.added[addedIdx] = { ...store.products.added[addedIdx], ...fields };
        } else if (PRODUCT_CATALOG[id]) {
          store.products.updated[id] = { ...(store.products.updated[id] || {}), ...fields };
        } else {
          return res.status(404).json({ ok: false, error: "Product not found." });
        }
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, persistentStorage: isPersistentStorageConfigured() });
      }

      if (action === "delete") {
        const id = Number(payload?.id);
        if (!id) return res.status(400).json({ ok: false, error: "Product ID is required." });
        const addedIdx = store.products.added.findIndex((p) => Number(p.id) === id);
        if (addedIdx > -1) {
          store.products.added.splice(addedIdx, 1);
        } else {
          if (!store.products.deleted.includes(id)) store.products.deleted.push(id);
          delete store.products.updated[id];
        }
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, persistentStorage: isPersistentStorageConfigured() });
      }
    }

    if (type === "category") {
      if (action === "create") {
        const name = String(payload?.name || "").trim();
        if (!name) return res.status(400).json({ ok: false, error: "Category name is required." });
        const cat = {
          id: `cat-${Date.now()}`,
          name,
          desc: String(payload?.desc || "").trim(),
          img: String(payload?.img || "earbuds-anc.jpg").trim(),
        };
        store.categories.added.push(cat);
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, category: cat, persistentStorage: isPersistentStorageConfigured() });
      }

      if (action === "update") {
        const id = String(payload?.id || "").trim();
        if (!id) return res.status(400).json({ ok: false, error: "Category ID is required." });
        const addedIdx = store.categories.added.findIndex((c) => c.id === id || c.name === id);
        const fields = {
          ...(payload?.name !== undefined ? { name: String(payload.name).trim() } : {}),
          ...(payload?.desc !== undefined ? { desc: String(payload.desc).trim() } : {}),
          ...(payload?.img !== undefined ? { img: String(payload.img).trim() } : {}),
        };
        if (addedIdx > -1) {
          store.categories.added[addedIdx] = { ...store.categories.added[addedIdx], ...fields };
        } else {
          store.categories.updated[id] = { ...(store.categories.updated[id] || {}), ...fields };
        }
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, persistentStorage: isPersistentStorageConfigured() });
      }

      if (action === "delete") {
        const id = String(payload?.id || "").trim();
        const addedIdx = store.categories.added.findIndex((c) => c.id === id || c.name === id);
        if (addedIdx > -1) {
          store.categories.added.splice(addedIdx, 1);
        } else if (id && !store.categories.deleted.includes(id)) {
          store.categories.deleted.push(id);
        }
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, persistentStorage: isPersistentStorageConfigured() });
      }
    }

    if (type === "homepage" && action === "update") {
      store.homepage = {
        ...store.homepage,
        announcementText: String(payload?.announcementText ?? store.homepage.announcementText),
        heroTitle: String(payload?.heroTitle ?? store.homepage.heroTitle),
        heroDescription: String(payload?.heroDescription ?? store.homepage.heroDescription),
        heroImage: String(payload?.heroImage ?? store.homepage.heroImage),
        bannerTitle: String(payload?.bannerTitle ?? store.homepage.bannerTitle),
        bannerDescription: String(payload?.bannerDescription ?? store.homepage.bannerDescription),
        bannerImage: String(payload?.bannerImage ?? store.homepage.bannerImage),
        featuredProductIds: Array.isArray(payload?.featuredProductIds)
          ? payload.featuredProductIds.map(Number).filter(Boolean)
          : store.homepage.featuredProductIds,
        promoEnabled: Boolean(payload?.promoEnabled),
        promoText: String(payload?.promoText ?? store.homepage.promoText),
      };
      await writeAdminStore(store);
      return res.status(200).json({ ok: true, homepage: store.homepage, persistentStorage: isPersistentStorageConfigured() });
    }

    if (type === "order_status" && action === "update") {
      const orderId = String(payload?.orderId || "").trim();
      const status = String(payload?.status || "").trim();
      if (!orderId || !ORDER_STATUSES.includes(status)) {
        return res.status(400).json({ ok: false, error: "Valid Order ID and status are required." });
      }
      const order = store.orders.find((o) => o.orderId === orderId);
      if (!order) return res.status(404).json({ ok: false, error: "Order not found." });
      order.status = status;
      order.updatedAt = new Date().toISOString();
      await writeAdminStore(store);
      return res.status(200).json({ ok: true, order, persistentStorage: isPersistentStorageConfigured() });
    }

    if (type === "settings") {
      if (action === "updateProfile") {
        store.settings.adminName = String(payload?.adminName || store.settings.adminName).trim();
        if (payload?.adminEmail) store.settings.adminEmail = String(payload.adminEmail).trim();
        if (payload?.whatsappNumber) store.settings.whatsappNumber = String(payload.whatsappNumber).trim();
        if (payload?.storeTagline !== undefined) store.settings.storeTagline = String(payload.storeTagline).trim();
        if (payload?.deliveryCharge !== undefined && Number.isFinite(Number(payload.deliveryCharge))) {
          store.settings.deliveryCharge = Math.max(0, Math.round(Number(payload.deliveryCharge)));
        }
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, persistentStorage: isPersistentStorageConfigured() });
      }

      if (action === "changePassword") {
        const current = String(payload?.currentPassword || "");
        const nextPw = String(payload?.newPassword || "");
        if (nextPw.length < 6) {
          return res.status(400).json({ ok: false, error: "New password must be at least 6 characters." });
        }
        const currentValid = store.settings.passwordHash
          ? verifyPasswordHash(current, store.settings.passwordHash)
          : safeEqual(current, process.env.ADMIN_PASSWORD || "");
        if (!currentValid) {
          return res.status(401).json({ ok: false, error: "Current password is incorrect." });
        }
        store.settings.passwordHash = hashPassword(nextPw);
        await writeAdminStore(store);
        return res.status(200).json({ ok: true, persistentStorage: isPersistentStorageConfigured() });
      }
    }

    return res.status(400).json({ ok: false, error: "Unsupported admin action." });
  } catch (err) {
    console.error("[admin-data] Error:", err?.message || err);
    return res.status(500).json({ ok: false, error: err?.message || "Server error saving data." });
  }
}
