import { put, list, del } from "@vercel/blob";

// Persistent Admin Store backed by official @vercel/blob SDK (BLOB_READ_WRITE_TOKEN).
// Falls back to in-memory store during local runs when BLOB_READ_WRITE_TOKEN is absent.

const STATE_PATH = "mobilex-admin/store-data.json";

const DEFAULT_STATE = {
  products: {
    added: [],
    updated: {},
    deleted: [],
  },
  categories: {
    added: [],
    updated: {},
    deleted: [],
  },
  homepage: {
    announcementText: "",
    heroTitle: "",
    heroDescription: "",
    heroImage: "",
    bannerTitle: "",
    bannerDescription: "",
    bannerImage: "",
    featuredProductIds: [],
    promoEnabled: false,
    promoText: "",
  },
  orders: [],
  media: [],
  settings: {
    adminName: "MobileX K&K Admin",
    adminEmail: "",
    passwordHash: "",
    deliveryCharge: 200,
    whatsappNumber: "0317 0501579",
    storeTagline: "Model-Exact Phone Covers, Earbuds, Adapters & Type-C Leads",
  },
};

let memoryState = structuredClone(DEFAULT_STATE);

function getBlobToken() {
  const token = (process.env.BLOB_READ_WRITE_TOKEN || "").trim();
  if (!token || token === "your_vercel_blob_token_here") return "";
  return token;
}

export function isPersistentStorageConfigured() {
  return Boolean(getBlobToken());
}

function mergeDefaults(raw) {
  const s = raw && typeof raw === "object" ? raw : {};
  return {
    products: {
      added: Array.isArray(s.products?.added) ? s.products.added : [],
      updated: s.products?.updated && typeof s.products.updated === "object" ? s.products.updated : {},
      deleted: Array.isArray(s.products?.deleted) ? s.products.deleted : [],
    },
    categories: {
      added: Array.isArray(s.categories?.added) ? s.categories.added : [],
      updated: s.categories?.updated && typeof s.categories.updated === "object" ? s.categories.updated : {},
      deleted: Array.isArray(s.categories?.deleted) ? s.categories.deleted : [],
    },
    homepage: { ...DEFAULT_STATE.homepage, ...(s.homepage || {}) },
    orders: Array.isArray(s.orders) ? s.orders : [],
    media: Array.isArray(s.media) ? s.media : [],
    settings: { ...DEFAULT_STATE.settings, ...(s.settings || {}) },
  };
}

export async function readAdminStore() {
  const token = getBlobToken();
  if (!token) {
    return mergeDefaults(memoryState);
  }

  try {
    const { blobs } = await list({ prefix: STATE_PATH, limit: 1, token });
    const blob = (blobs || []).find((b) => b.pathname === STATE_PATH);
    if (!blob || !blob.url) {
      return mergeDefaults(DEFAULT_STATE);
    }

    const dataRes = await fetch(blob.url, { cache: "no-store" });
    if (!dataRes.ok) {
      return mergeDefaults(memoryState);
    }
    const json = await dataRes.json().catch(() => ({}));
    const merged = mergeDefaults(json);
    memoryState = merged;
    return merged;
  } catch (err) {
    console.error("[store] readAdminStore failed:", err?.message || err);
    return mergeDefaults(memoryState);
  }
}

export async function writeAdminStore(nextState) {
  const normalized = mergeDefaults(nextState);
  memoryState = normalized;

  const token = getBlobToken();
  if (!token) {
    return { ok: true, persistent: false, state: normalized };
  }

  await put(STATE_PATH, JSON.stringify(normalized), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 0,
    token,
  });

  return { ok: true, persistent: true, state: normalized };
}

export async function uploadBlobFile({ filename, contentType, buffer }) {
  const token = getBlobToken();
  if (!token) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured. Add it to .env.local for localhost or Vercel Environment Variables.");
  }

  const safeName = String(filename || "image.png").replace(/[^a-zA-Z0-9._-]/g, "-");
  const pathname = `mobilex-media/${Date.now()}-${safeName}`;

  const blob = await put(pathname, buffer, {
    access: "public",
    contentType: contentType || "application/octet-stream",
    addRandomSuffix: true,
    token,
  });

  return {
    url: blob.url,
    pathname: blob.pathname || pathname,
    contentType: contentType || "image/png",
  };
}

export async function deleteBlobFile(url) {
  const token = getBlobToken();
  if (!token || !url || !url.includes("blob.vercel-storage.com")) {
    return { ok: true, deletedRemote: false };
  }

  try {
    await del(url, { token });
    return { ok: true, deletedRemote: true };
  } catch (err) {
    console.error("[store] deleteBlobFile failed:", err?.message || err);
    return { ok: false, deletedRemote: false };
  }
}
