const OWNER_PHONE = "03325550883";
const OWNER_WA = "923325550883";
const OWNER_EMAIL = "hello@mobilexkk.example";
const PROMO_RATE = 0.25; // 25% OFF Quaid-e-Azam Day Sale

const phoneBrands = {
  "iPhone": [
    "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16",
    "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15",
    "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14",
    "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 13 Mini",
    "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12", "iPhone 12 Mini",
    "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11", "iPhone XS / X / XR"
  ],
  "Samsung": [
    "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24",
    "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23",
    "Galaxy S22 Ultra", "Galaxy S21+ 5G",
    "Galaxy A55", "Galaxy A54", "Galaxy A35", "Galaxy A25",
    "Galaxy A15", "Galaxy A14", "Galaxy A05s", "Galaxy A05"
  ],
  "Infinix": [
    "Note 40 Pro", "Note 40", "Note 30 Pro", "Note 30",
    "Hot 40 Pro", "Hot 40i", "Hot 30", "Hot 20",
    "Smart 8 Pro", "Smart 8", "Zero 30 5G", "GT 20 Pro"
  ],
  "Tecno": [
    "Camon 30 Pro", "Camon 30", "Camon 20 Pro", "Camon 20",
    "Spark 20 Pro+", "Spark 20", "Spark 10 Pro", "Spark 10C",
    "Pova 6 Pro", "Pova 5", "Pop 8"
  ],
  "Xiaomi / Redmi": [
    "Redmi Note 14 Pro", "Redmi Note 14",
    "Redmi Note 13 Pro+", "Redmi Note 13 Pro", "Redmi Note 13",
    "Redmi Note 12", "Redmi 13C", "Redmi 12", "Redmi A3",
    "Poco X6 Pro", "Poco F6"
  ],
  "Oppo": [
    "Reno 12 Pro", "Reno 11 F", "Reno 10",
    "F25 Pro", "F21 Pro", "F19 Pro+",
    "A79 5G", "A60", "A58", "A38", "A18"
  ],
  "Vivo": [
    "V30 Pro", "V30", "V29", "V27",
    "Y100", "Y36", "Y28", "Y27", "Y17s", "Y03"
  ],
  "Realme": [
    "Realme 12 Pro+", "Realme 12", "Realme 11",
    "Realme C67", "Realme C55", "Realme C53", "Realme C35",
    "Narzo N55", "GT 6"
  ],
  "OnePlus": [
    "OnePlus 12", "OnePlus 12R", "OnePlus 11",
    "Nord 4", "Nord CE 4", "Nord 3", "OnePlus 9 Pro"
  ],
  "Google Pixel": [
    "Pixel 9 Pro", "Pixel 9",
    "Pixel 8 Pro", "Pixel 8", "Pixel 8a",
    "Pixel 7 Pro", "Pixel 7", "Pixel 6 Pro", "Pixel 6a"
  ]
};

const allModelOptions = [];
Object.entries(phoneBrands).forEach(([brand, models]) => {
  models.forEach(model => allModelOptions.push(`${brand} — ${model}`));
});

const products = [
  // Phone Covers (14 styles — Aesthetic/Painted + Matte/MagSafe/Puffer/Leather/Armor/Colors)
  { id: 100, name: "Aesthetic Purple Butterfly Painted Case", category: "Phone Covers", style: "Aesthetic", price: 1399, img: "cover-aesthetic-butterfly.jpg", fit: "cover", badge: "Aesthetic", desc: "Hand-painted style lavender & violet wavy butterfly design with protective raised camera frame.", tags: "cover case aesthetic butterfly purple lavender painted cute printed iphone samsung infinix tecno redmi oppo vivo" },
  { id: 107, name: "Pastel Daisy Floral Cover", category: "Phone Covers", style: "Aesthetic", price: 1299, img: "cover-aesthetic-daisy.svg", fit: "cover", badge: "Floral", desc: "Soft sage-cream matte case decorated with white daisies and dark green protective edge.", tags: "cover case aesthetic floral daisy flower cute pastel printed iphone android infinix samsung" },
  { id: 108, name: "Retro Groovy Wave Swirl Case", category: "Phone Covers", style: "Aesthetic", price: 1349, img: "cover-aesthetic-swirl.svg", fit: "cover", badge: "Trending", desc: "Dreamy lilac, blush pink, and violet wavy stripes for a trendy aesthetic everyday look.", tags: "cover case aesthetic swirl wave groovy lilac pink purple cute printed" },
  { id: 109, name: "Pastel Heart Checker Aesthetic Case", category: "Phone Covers", style: "Aesthetic", price: 1299, img: "cover-aesthetic-heart.svg", fit: "cover", badge: "Cute Style", desc: "Blush-cream checkerboard pattern with dainty rose hearts and cushioned corner protection.", tags: "cover case aesthetic heart checker pink rose cute printed" },
  { id: 110, name: "Celestial Moon & Stars Night Case", category: "Phone Covers", style: "Aesthetic", price: 1399, img: "cover-aesthetic-moon.svg", fit: "cover", badge: "Night Art", desc: "Deep slate night-sky artwork with glowing crescent moon, stars, and soft clouds.", tags: "cover case aesthetic moon stars night sky galaxy painted printed" },
  { id: 111, name: "Minimal Cherry Print Ivory Cover", category: "Phone Covers", style: "Aesthetic", price: 1249, img: "cover-aesthetic-cherry.svg", fit: "cover", badge: "Minimal Art", desc: "Cream matte shell with cute burgundy cherry pairs and sage leaves — clean and durable.", tags: "cover case aesthetic cherry fruit cute ivory minimal printed" },
  { id: 112, name: "Hand-Painted Tulip Garden Case", category: "Phone Covers", style: "Aesthetic", price: 1349, img: "cover-aesthetic-tulip.svg", fit: "cover", badge: "Painted", desc: "Warm neutral cream back featuring painted blush, lilac, and peach tulip stems.", tags: "cover case aesthetic tulip flower painted pastel art printed" },
  { id: 113, name: "Lavender Gold Marble Case", category: "Phone Covers", style: "Aesthetic", price: 1499, img: "cover-aesthetic-marble.svg", fit: "cover", badge: "Marble Art", desc: "Soft flowing lilac-grey marble veins accented with subtle muted gold ribbons.", tags: "cover case aesthetic marble lavender gold lilac luxury printed" },
  { id: 101, name: "Matte Silicone Soft Cover", category: "Phone Covers", style: "Matte", price: 1199, img: "cover-matte.jpg", fit: "cover", badge: "All Models", desc: "Soft-touch matte charcoal silicone finish with raised camera lip and smooth grip.", tags: "cover case back cover silicone matte iphone samsung redmi infinix tecno oppo vivo" },
  { id: 102, name: "Quilted Puffer Soft Cover", category: "Phone Covers", style: "Puffer", price: 1499, img: "cover-puffer.jpg", fit: "cover", badge: "Puffer", desc: "Cushioned taupe-grey puffer ridges with soft protective frame for everyday drops.", tags: "cover case puffer quilted soft style trendy" },
  { id: 103, name: "PU Leather Flip Wallet Case", category: "Phone Covers", style: "Leather", price: 1899, img: "cover-leather.jpg", fit: "cover", badge: "Wallet Flip", desc: "Espresso-charcoal stitched leather book cover with magnetic clasp and card slots.", tags: "cover case leather flip wallet pouch book cover" },
  { id: 104, name: "Camera Slide-Shield Armor Case", category: "Phone Covers", style: "Armor", price: 1799, img: "cover-slide.jpg", fit: "cover", badge: "Lens Guard", desc: "Rugged matte slate shell featuring a sliding rear door to keep camera lenses scratch-free.", tags: "cover case slide camera shield armor rugged lens guard" },
  { id: 105, name: "MagSafe Silicone Case (Plum)", category: "Phone Covers", style: "MagSafe", price: 2199, img: "dj-iphone-12-silicone-case-with-magsafe-plum.webp", fit: "cutout", badge: "MagSafe", desc: "Plum matte silicone back case with built-in magnetic ring for fast wireless chargers.", tags: "cover case magsafe magnetic ring silicone plum iphone" },
  { id: 106, name: "Assorted Matte Color Covers", category: "Phone Covers", style: "Colors", price: 1099, img: "cases-assorted.jpg", fit: "cover", badge: "Multi-Color", desc: "Clean slim matte covers available in slate, navy, sand, terracotta, and classic charcoal.", tags: "cover case colors silicone slim assorted matte all phones" },

  // Earbuds & Audio (15 items)
  { id: 201, name: "Stealth Pro ANC Wireless Earbuds", category: "Earbuds & Audio", price: 8999, img: "earbuds-anc.jpg", fit: "cover", badge: "ANC", desc: "Active noise cancellation, quad-mic clear calls, and compact matte graphite charging pod.", tags: "earbuds anc noise cancelling pro wireless bluetooth pods" },
  { id: 202, name: "Trio Pods TWS Collection", category: "Earbuds & Audio", price: 5499, img: "earbuds-tws.jpg", fit: "cover", badge: "Best Seller", desc: "Compact true wireless earbuds with snap-on protective case and rich everyday bass.", tags: "earbuds tws wireless bluetooth pods audio" },
  { id: 203, name: "Pro Wireless Earbuds (White)", category: "Earbuds & Audio", price: 6499, img: "earbuds-white.jpg", fit: "cover", badge: "Popular", desc: "Soft silicone ear-tip fit, instant pairing, and pocket-sized fast-charge case.", tags: "earbuds airpods pro wireless white bluetooth" },
  { id: 204, name: "Classic White Wireless Pods", category: "Earbuds & Audio", price: 4299, img: "earbuds-pods.jpg", fit: "cover", badge: "Lightweight", desc: "Half-in-ear wireless pods for comfortable all-day calls, music, and podcasts.", tags: "earbuds pods airpods wireless light white" },
  { id: 205, name: "Everyday AirPods Edition", category: "Earbuds & Audio", price: 4999, img: "dj-apple-airpods.webp", fit: "cutout", badge: "Wireless", desc: "Clean wireless stem earbuds delivering balanced stereo sound and long standby.", tags: "earbuds airpods wireless charging case" },
  { id: 206, name: "Matte Over-Ear ANC Headphones", category: "Earbuds & Audio", price: 15999, img: "headphones-3.jpg", fit: "cover", badge: "Studio ANC", desc: "Soft cushioned matte over-ear headphones with deep noise cancelling and 30h battery.", tags: "headphones sony anc wireless over ear bluetooth" },
  { id: 207, name: "Minimalist Wireless Headphones", category: "Earbuds & Audio", price: 12999, img: "headphones-4.jpg", fit: "cover", badge: "Over-Ear", desc: "Balanced crisp audio in a lightweight matte graphite finish for desk or travel.", tags: "headphones wireless over ear matte desk" },
  { id: 208, name: "Plush Bass Studio Headphones", category: "Earbuds & Audio", price: 10999, img: "handsfree-2.jpg", fit: "cover", badge: "Deep Bass", desc: "Wrap-around padded earcups tuned for punchy low-end and immersive movies.", tags: "headphones headset studio bass over ear" },
  { id: 209, name: "Classic Foldable Headphones", category: "Earbuds & Audio", price: 7999, img: "headphones-1.jpg", fit: "cover", badge: "Foldable", desc: "Wireless + AUX foldable headphones built for comfortable daily commuting.", tags: "headphones foldable wireless bluetooth black" },
  { id: 210, name: "Brushed Alloy Wired Headphones", category: "Earbuds & Audio", price: 11499, img: "headphones-2.jpg", fit: "cover", badge: "Hi-Fi Wired", desc: "Aluminum earcups with warm brown leather headband and detachable braided audio cord.", tags: "headphones wired hifi studio alloy leather" },
  { id: 211, name: "Max Silver Over-Ear Headphones", category: "Earbuds & Audio", price: 18999, img: "dj-apple-airpods-max-silver.webp", fit: "cutout", badge: "Flagship", desc: "Anodized silver over-ear headphones with breathable mesh headband & spatial audio.", tags: "headphones airpods max silver over ear flagship" },
  { id: 212, name: "Portable Bluetooth Speaker", category: "Earbuds & Audio", price: 6999, img: "speaker-1.jpg", fit: "cover", badge: "Water-Ready", desc: "Punchy 360° bass in a durable woven fabric cylinder built for indoor & outdoor use.", tags: "speaker bluetooth portable jbl bass wireless" },
  { id: 213, name: "Studio Bookshelf Audio Speaker", category: "Earbuds & Audio", price: 9499, img: "speaker-2.jpg", fit: "cover", badge: "Room Audio", desc: "Warm balanced acoustics for desktop setups, bedrooms, and casual studio listening.", tags: "speaker studio bookshelf audio desktop" },
  { id: 214, name: "Mini Smart Speaker (Slate Grey)", category: "Earbuds & Audio", price: 7499, img: "dj-apple-homepod-mini-cosmic-grey.webp", fit: "cutout", badge: "Compact", desc: "Compact fabric sphere smart speaker with crisp vocals and room-filling sound.", tags: "speaker smart homepod mini grey wireless" },
  { id: 215, name: "Echo Plus 360° Smart Speaker", category: "Earbuds & Audio", price: 8999, img: "dj-amazon-echo-plus.webp", fit: "cutout", badge: "Smart Audio", desc: "Cylindrical smart speaker with clear voice pickup and rich omnidirectional sound.", tags: "speaker echo plus smart bluetooth" },

  // Handsfree & Neckbands (4 items)
  { id: 301, name: "Classic 3.5mm Wired Handsfree", category: "Handsfree", price: 999, img: "handsfree-1.jpg", fit: "cover", badge: "3.5mm Jack", desc: "Clear inline microphone, balanced vocals, and tangle-resistant daily cable.", tags: "handsfree handfree wired 3.5mm earphone mic" },
  { id: 302, name: "Type-C DAC Wired Handsfree", category: "Handsfree", price: 1699, img: "handsfree-1.jpg", fit: "cover", badge: "Type-C", desc: "Built-in digital audio chip for Samsung, Xiaomi & USB-C smartphones with strong bass.", tags: "handsfree handfree type-c usb-c wired earphone" },
  { id: 303, name: "Lightning Wired Handsfree", category: "Handsfree", price: 1899, img: "handsfree-1.jpg", fit: "cover", badge: "iPhone", desc: "Direct Lightning plug wired earphones with volume buttons and crisp call mic.", tags: "handsfree handfree lightning iphone wired" },
  { id: 304, name: "Flex Magnetic Wireless Neckband", category: "Handsfree", price: 3499, img: "dj-beats-flex-wireless-earphones.webp", fit: "cutout", badge: "Wireless", desc: "Flexible everyday neckband earphones with magnetic snap buds and 12h+ playback.", tags: "handsfree handfree neckband beats flex wireless earphones" }
];

// Clean any legacy removed-category items saved in an old browser cart
let cart = JSON.parse(localStorage.getItem("mobilex-cart") || "[]").filter(item =>
  products.some(p => p.id === item.id)
);

let activeCategory = "All";
let activeBrand = "All";
let activeModel = "All";
let activeStyle = "All";
let modalProductId = null;
let lastOrderMessage = "";

const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
const salePrice = price => Math.round(price * (1 - PROMO_RATE));

const grid = document.getElementById("productGrid");
const coverFinder = document.getElementById("coverFinder");
const brandChipsEl = document.getElementById("brandChips");
const modelStep = document.getElementById("modelStep");
const modelStepLabel = document.getElementById("modelStepLabel");
const modelChipsEl = document.getElementById("modelChips");
const styleStepNum = document.getElementById("styleStepNum");
const resetFinderBtn = document.getElementById("resetFinder");
const selectedFitBanner = document.getElementById("selectedFitBanner");
const selectedFitText = document.getElementById("selectedFitText");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");

// Cart drawer views
const overlay = document.getElementById("cartOverlay");
const cartView = document.getElementById("cartView");
const orderForm = document.getElementById("orderForm");
const orderConfirm = document.getElementById("orderConfirm");
const formError = document.getElementById("formError");

// Promo Modal & Countdown Timer
const promoModal = document.getElementById("promoModal");

function getSaleEndTime() {
  // Count down to end of Dec 25, 2026 (Quaid-e-Azam Day); if past, use a rolling 20h+ window
  const quaidDayEnd = new Date(2026, 11, 25, 23, 59, 59).getTime();
  const now = Date.now();
  if (quaidDayEnd > now) return quaidDayEnd;

  let savedEnd = Number(localStorage.getItem("mobilex-quaid-sale-end") || 0);
  if (!savedEnd || savedEnd <= now) {
    savedEnd = now + (20 * 3600 + 4 * 60 + 56) * 1000;
    localStorage.setItem("mobilex-quaid-sale-end", String(savedEnd));
  }
  return savedEnd;
}

const saleEndTimestamp = getSaleEndTime();

function updateCountdown() {
  let diffSec = Math.max(0, Math.floor((saleEndTimestamp - Date.now()) / 1000));
  if (diffSec === 0) diffSec = 20 * 3600 + 4 * 60 + 56;

  const hrs = String(Math.floor(diffSec / 3600)).padStart(2, "0");
  const mins = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
  const secs = String(diffSec % 60).padStart(2, "0");
  const formatted = `${hrs} : ${mins} : ${secs} sec left`;

  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");
  if (cdHours) cdHours.textContent = hrs;
  if (cdMins) cdMins.textContent = mins;
  if (cdSecs) cdSecs.textContent = secs;

  document.querySelectorAll("[data-countdown-inline]").forEach(el => {
    el.textContent = formatted;
  });
}

function openPromoModal() {
  updateCountdown();
  promoModal.classList.add("open");
  promoModal.setAttribute("aria-hidden", "false");
}

function closePromoModal() {
  promoModal.classList.remove("open");
  promoModal.setAttribute("aria-hidden", "true");
  sessionStorage.setItem("mobilex-quaid-promo-seen", "1");
}

document.getElementById("openPromoBtn").addEventListener("click", openPromoModal);
document.getElementById("heroPromoBtn").addEventListener("click", openPromoModal);
document.getElementById("closePromo").addEventListener("click", closePromoModal);
document.getElementById("dismissPromoBtn").addEventListener("click", closePromoModal);
promoModal.addEventListener("click", e => {
  if (e.target === promoModal) closePromoModal();
});
document.getElementById("claimPromoBtn").addEventListener("click", () => {
  closePromoModal();
  toast("25% OFF Quaid-e-Azam Day sale applied to all items!");
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

function showCartView(viewName) {
  cartView.hidden = viewName !== "cart";
  orderForm.hidden = viewName !== "form";
  orderConfirm.hidden = viewName !== "confirm";
  document.getElementById("cartTitle").innerHTML =
    viewName === "form" ? "Order details" :
    viewName === "confirm" ? "Order confirmed" :
    `Your cart <span id="cartItemsLabel">(${cart.reduce((s, i) => s + i.qty, 0)})</span>`;
}

function currentModelValue() {
  if (activeBrand !== "All" && activeModel !== "All") {
    return `${activeBrand} — ${activeModel}`;
  }
  if (activeBrand !== "All") {
    return `${activeBrand} — ${phoneBrands[activeBrand][0]}`;
  }
  return allModelOptions[0];
}

function groupedModelOptionsMarkup(selectedVal) {
  let html = "";
  Object.entries(phoneBrands).forEach(([brand, models]) => {
    html += `<optgroup label="${brand}">`;
    models.forEach(model => {
      const val = `${brand} — ${model}`;
      html += `<option value="${val}"${val === selectedVal ? " selected" : ""}>${model}</option>`;
    });
    html += `</optgroup>`;
  });
  return html;
}

function renderBrandChips() {
  const brandButtons = [`<button class="brand-chip ${activeBrand === "All" ? "active" : ""}" type="button" data-brand="All">All Brands</button>`];
  Object.entries(phoneBrands).forEach(([brand, models]) => {
    brandButtons.push(`<button class="brand-chip ${activeBrand === brand ? "active" : ""}" type="button" data-brand="${brand}">${brand} <small>(${models.length})</small></button>`);
  });
  brandChipsEl.innerHTML = brandButtons.join("");
}

function renderModelChips() {
  if (activeBrand === "All") {
    modelStep.hidden = true;
    styleStepNum.textContent = "2";
  } else {
    modelStep.hidden = false;
    styleStepNum.textContent = "3";
    modelStepLabel.textContent = `Select ${activeBrand} model`;
    const models = phoneBrands[activeBrand] || [];
    modelChipsEl.innerHTML =
      `<button class="model-chip ${activeModel === "All" ? "active" : ""}" type="button" data-model="All">All ${activeBrand} models</button>` +
      models.map(m => `<button class="model-chip ${activeModel === m ? "active" : ""}" type="button" data-model="${m}">${m}</button>`).join("");
  }

  const hasSelection = activeBrand !== "All" || activeModel !== "All" || activeStyle !== "All";
  resetFinderBtn.hidden = !hasSelection;

  if (activeBrand !== "All") {
    selectedFitBanner.hidden = false;
    const label = activeModel !== "All" ? `${activeBrand} → ${activeModel}` : `All ${activeBrand} models`;
    selectedFitText.textContent = `Showing covers ready for: ${label}${activeStyle !== "All" ? ` · ${activeStyle} style` : ""}`;
  } else if (activeStyle !== "All") {
    selectedFitBanner.hidden = false;
    selectedFitText.textContent = `Showing ${activeStyle} style covers for all brands & models`;
  } else {
    selectedFitBanner.hidden = true;
  }
}

function setCategory(cat) {
  activeCategory = cat;
  if (cat !== "Phone Covers") {
    activeBrand = "All";
    activeModel = "All";
    activeStyle = "All";
  }
  document.querySelectorAll(".filter").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === cat);
  });
  document.querySelectorAll("#styleChips .chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.style === activeStyle);
  });
  coverFinder.hidden = cat !== "Phone Covers";
  if (cat === "Phone Covers") {
    renderBrandChips();
    renderModelChips();
  }
  renderProducts();
}

function renderProducts() {
  const term = searchInput.value.toLowerCase().trim();
  const shown = products.filter(p => {
    const matchCategory = activeCategory === "All" || p.category === activeCategory;
    const matchStyle = activeCategory !== "Phone Covers" || activeStyle === "All" || p.style === activeStyle;
    const hay = `${p.name} ${p.category} ${p.style || ""} ${p.desc} ${p.tags}`.toLowerCase();
    return matchCategory && matchStyle && (!term || hay.includes(term));
  });

  const parts = [`Showing ${shown.length} ${shown.length === 1 ? "product" : "products"}`];
  if (activeCategory !== "All") parts.push(`in ${activeCategory}`);
  if (activeCategory === "Phone Covers" && activeBrand !== "All") {
    parts.push(`for ${activeModel !== "All" ? activeModel : activeBrand}`);
  }
  if (activeCategory === "Phone Covers" && activeStyle !== "All") {
    parts.push(`· ${activeStyle} style`);
  }
  resultCount.textContent = parts.join(" ");

  const defaultSelected = currentModelValue();
  const fitPillText = activeBrand !== "All"
    ? (activeModel !== "All" ? `Fits ${activeModel}` : `All ${activeBrand} models`)
    : "";

  grid.innerHTML = shown.length ? shown.map(p => {
    const isCover = p.category === "Phone Covers";
    const fitPill = isCover && fitPillText ? `<span class="fit-pill">${fitPillText}</span>` : "";
    const modelPicker = isCover
      ? `<select class="model-select" data-model-for="${p.id}" aria-label="Select phone model for ${p.name}">${groupedModelOptionsMarkup(defaultSelected)}</select>`
      : "";
    const discounted = salePrice(p.price);
    return `
      <article class="product-card">
        <div class="product-photo ${p.fit === "cutout" ? "cutout" : ""}" data-preview="${p.id}" role="button" tabindex="0" aria-label="View larger image of ${p.name}">
          ${p.badge ? `<span class="badge-tag">${p.badge}</span>` : ""}
          <span class="badge-sale">-25%</span>
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <span class="zoom-hint" aria-hidden="true">⤢</span>
        </div>
        <p class="product-category">${p.category}${p.style ? ` · ${p.style}` : ""}</p>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        ${fitPill}
        ${modelPicker}
        <div class="product-bottom">
          <div class="price-group">
            <span class="price">${money(discounted)}</span>
            <del class="price-old">${money(p.price)}</del>
          </div>
          <button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>
        </div>
      </article>
    `;
  }).join("") : `<p class="empty-state">No products matched your search. Try "butterfly", "daisy", "matte", "earbuds", or "handsfree".</p>`;
}

function addToCart(product, model = "") {
  const key = `${product.id}::${model}`;
  const found = cart.find(x => x.key === key);
  if (found) {
    found.qty++;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      fit: product.fit,
      model,
      qty: 1
    });
  }
  saveCart();
  toast(model ? `${product.name} (${model.replace(/^[^—]+—\s*/, "")}) added` : `${product.name} added to cart`);
}

function saveCart() {
  localStorage.setItem("mobilex-cart", JSON.stringify(cart));
  renderCart();
}

function cartTotals() {
  const original = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const finalTotal = cart.reduce((sum, item) => sum + salePrice(item.price) * item.qty, 0);
  const discount = original - finalTotal;
  return { original, discount, finalTotal };
}

/** Resolve current root-level image and fit style for a cart item. */
function resolveCartMedia(item) {
  const match = products.find(p => p.id === item.id);
  return {
    img: match ? match.img : (item.img || "").replace(/^images\//, ""),
    fit: match ? match.fit : (item.fit || "cover")
  };
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const { original, discount, finalTotal } = cartTotals();

  document.getElementById("cartCount").textContent = count;
  const labelEl = document.getElementById("cartItemsLabel");
  if (labelEl) labelEl.textContent = `(${count})`;
  document.getElementById("cartOriginal").textContent = money(original);
  document.getElementById("cartDiscount").textContent = `- ${money(discount)}`;
  document.getElementById("cartSubtotal").textContent = money(finalTotal);
  document.getElementById("orderDiscount").textContent = `- ${money(discount)}`;
  document.getElementById("orderTotal").textContent = money(finalTotal);

  document.getElementById("cartItems").innerHTML = cart.length ? cart.map((item, idx) => {
    const unitFinal = salePrice(item.price);
    const { img: thumbImg, fit: thumbFit } = resolveCartMedia(item);
    return `
    <div class="cart-item">
      ${thumbImg ? `<img class="cart-thumb ${thumbFit === "cutout" ? "cutout" : ""}" src="${thumbImg}" alt="">` : ""}
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        ${item.model ? `<span class="cart-item-meta">${item.model}</span>` : ""}
        <small>${money(unitFinal)} <del>${money(item.price)}</del> × ${item.qty}</small>
      </div>
      <div class="cart-controls">
        <button class="qty-btn" data-qty-dec="${idx}" aria-label="Decrease quantity">−</button>
        <button class="qty-btn" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
        <button class="remove-item" data-remove="${idx}">Remove</button>
      </div>
    </div>
  `;
  }).join("") : `<p class="empty-cart">Your cart is waiting for something good.</p>`;
}

let toastTimer;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

// Product Modal Quick View
const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalImageWrap = document.getElementById("modalImageWrap");
const modalModelWrap = document.getElementById("modalModelWrap");
const modalModelSelect = document.getElementById("modalModelSelect");

function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  modalProductId = p.id;
  modalImage.src = p.img;
  modalImage.alt = p.name;
  modalImageWrap.classList.toggle("cutout", p.fit === "cutout");
  document.getElementById("modalCategory").textContent = `${p.category}${p.style ? ` · ${p.style}` : ""}`;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalOldPrice").textContent = money(p.price);
  document.getElementById("modalPrice").textContent = money(salePrice(p.price));

  const cardSelect = grid.querySelector(`[data-model-for="${p.id}"]`);
  if (p.category === "Phone Covers") {
    modalModelWrap.hidden = false;
    const chosen = cardSelect ? cardSelect.value : currentModelValue();
    modalModelSelect.innerHTML = groupedModelOptionsMarkup(chosen);
  } else {
    modalModelWrap.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalProductId = null;
}

document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});
document.getElementById("modalAddBtn").addEventListener("click", () => {
  const p = products.find(x => x.id === modalProductId);
  if (!p) return;
  const model = p.category === "Phone Covers" ? modalModelSelect.value : "";
  addToCart(p, model);
  closeModal();
});

// Grid clicks (add to cart or open preview)
grid.addEventListener("click", e => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const p = products.find(x => x.id === Number(addBtn.dataset.add));
    if (!p) return;
    const select = grid.querySelector(`[data-model-for="${p.id}"]`);
    addToCart(p, select ? select.value : "");
    return;
  }
  const preview = e.target.closest("[data-preview]");
  if (preview) openModal(Number(preview.dataset.preview));
});

grid.addEventListener("keydown", e => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const preview = e.target.closest("[data-preview]");
  if (preview) {
    e.preventDefault();
    openModal(Number(preview.dataset.preview));
  }
});

// Cart quantity & remove
document.getElementById("cartItems").addEventListener("click", e => {
  const dec = e.target.closest("[data-qty-dec]");
  const inc = e.target.closest("[data-qty-inc]");
  const rem = e.target.closest("[data-remove]");
  if (dec) {
    const i = Number(dec.dataset.qtyDec);
    if (cart[i]) {
      cart[i].qty > 1 ? cart[i].qty-- : cart.splice(i, 1);
      saveCart();
    }
  } else if (inc) {
    const i = Number(inc.dataset.qtyInc);
    if (cart[i]) {
      cart[i].qty++;
      saveCart();
    }
  } else if (rem) {
    cart.splice(Number(rem.dataset.remove), 1);
    saveCart();
  }
});

// Main Category Filters
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("[data-category]");
  if (btn) setCategory(btn.dataset.category);
});

// Phone Cover Finder: Brand, Exact Model, Style
brandChipsEl.addEventListener("click", e => {
  const chip = e.target.closest("[data-brand]");
  if (!chip) return;
  activeBrand = chip.dataset.brand;
  activeModel = "All";
  renderBrandChips();
  renderModelChips();
  renderProducts();
});

modelChipsEl.addEventListener("click", e => {
  const chip = e.target.closest("[data-model]");
  if (!chip) return;
  activeModel = chip.dataset.model;
  renderModelChips();
  renderProducts();
});

document.getElementById("styleChips").addEventListener("click", e => {
  const chip = e.target.closest("[data-style]");
  if (!chip) return;
  activeStyle = chip.dataset.style;
  document.querySelectorAll("#styleChips .chip").forEach(c => c.classList.toggle("active", c === chip));
  renderModelChips();
  renderProducts();
});

resetFinderBtn.addEventListener("click", () => {
  activeBrand = "All";
  activeModel = "All";
  activeStyle = "All";
  document.querySelectorAll("#styleChips .chip").forEach(c => c.classList.toggle("active", c.dataset.style === "All"));
  renderBrandChips();
  renderModelChips();
  renderProducts();
});

document.querySelectorAll("[data-jump-category]").forEach(el => {
  el.addEventListener("click", () => {
    setCategory(el.dataset.jumpCategory);
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", renderProducts);

// Cart drawer open / close
document.getElementById("cartButton").addEventListener("click", () => {
  showCartView("cart");
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
});
function closeCart() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
}
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", e => {
  if (e.target === overlay) closeCart();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (promoModal.classList.contains("open")) closePromoModal();
    if (modal.classList.contains("open")) closeModal();
    if (overlay.classList.contains("open")) closeCart();
  }
});

// Cart → Order Form
document.getElementById("proceedOrderBtn").addEventListener("click", () => {
  if (!cart.length) {
    toast("Please add an item to your cart first");
    return;
  }
  formError.hidden = true;
  showCartView("form");
});

document.getElementById("backToCartBtn").addEventListener("click", () => {
  showCartView("cart");
});

// Submit Order Form → Save Order + Confirmation Screen with Message Links to 03325550883
orderForm.addEventListener("submit", e => {
  e.preventDefault();
  if (!cart.length) {
    formError.textContent = "Your cart is empty.";
    formError.hidden = false;
    return;
  }

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const note = document.getElementById("custNote").value.trim();

  if (!name || !phone || !email || !address) {
    formError.textContent = "Please fill in your name, phone number, email, and delivery address.";
    formError.hidden = false;
    return;
  }
  formError.hidden = true;

  const orderId = "MXK-" + Math.floor(100000 + Math.random() * 900000);
  const { original, discount, finalTotal } = cartTotals();
  const itemLines = cart.map(x => `• ${x.name}${x.model ? ` [${x.model}]` : ""} x ${x.qty} — ${money(salePrice(x.price) * x.qty)}`).join("\n");

  const orderRecord = {
    orderId,
    createdAt: new Date().toISOString(),
    customer: { name, phone, email, address, note },
    items: cart,
    originalTotal: original,
    discount,
    total: finalTotal
  };

  const savedOrders = JSON.parse(localStorage.getItem("mobilex-orders") || "[]");
  savedOrders.push(orderRecord);
  localStorage.setItem("mobilex-orders", JSON.stringify(savedOrders));

  lastOrderMessage =
`MobileX K&K — Order Confirmation
Order ID: ${orderId}

Items:
${itemLines}

Original: ${money(original)}
Quaid-e-Azam Day (25% OFF): -${money(discount)}
Final Total: ${money(finalTotal)}

Customer Details:
Name: ${name}
Phone: ${phone}
Email: ${email}
Address: ${address}${note ? `\nNote: ${note}` : ""}

Please confirm my order (${OWNER_PHONE}).`;

  document.getElementById("confirmOrderId").textContent = orderId;
  document.getElementById("confirmSummary").textContent = lastOrderMessage;

  const encMsg = encodeURIComponent(lastOrderMessage);
  document.getElementById("sendSmsBtn").href = `sms:${OWNER_PHONE}?body=${encMsg}`;
  document.getElementById("sendWaBtn").href = `https://wa.me/${OWNER_WA}?text=${encMsg}`;
  document.getElementById("sendEmailBtn").href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`MobileX K&K Order ${orderId}`)}&body=${encMsg}`;

  cart = [];
  saveCart();
  orderForm.reset();
  showCartView("confirm");
  toast(`Order ${orderId} confirmed!`);
});

document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  if (!lastOrderMessage) return;
  try {
    await navigator.clipboard.writeText(lastOrderMessage);
    toast("Order message copied! Paste and send to 03325550883");
  } catch {
    toast("Copy not supported — please select & copy the box above");
  }
});

document.getElementById("continueShoppingBtn").addEventListener("click", () => {
  closeCart();
  showCartView("cart");
});

// Mobile menu
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(a => {
  a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

// Normalize legacy cart items
cart = cart.map(item => ({
  ...item,
  key: item.key || `${item.id}::${item.model || ""}`,
  model: item.model || "",
  ...resolveCartMedia(item)
}));

saveCart();
renderBrandChips();
renderProducts();
updateCountdown();
setInterval(updateCountdown, 1000);

// Show 25% Quaid-e-Azam Day popup automatically on first open in session
if (!sessionStorage.getItem("mobilex-quaid-promo-seen")) {
  setTimeout(openPromoModal, 350);
}
