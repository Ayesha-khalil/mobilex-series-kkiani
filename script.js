const OWNER_PHONE = "03170501579";
const OWNER_WA = "923170501579";
const OWNER_EMAIL = "hello@mobilexkk.example";
const DELIVERY_CHARGE = 200; // Central fixed delivery charge (PKR) for Islamabad & Rawalpindi
const SUPPORTED_CITIES = ["Islamabad", "Rawalpindi"];
const DEFAULT_COVERS_LIMIT = 12;

const brandCatalog = [
  {
    brand: "Apple iPhone",
    short: "iPhone",
    tagline: "iPhone 11, 12, 13, 13 Pro Max, 14, 14 Pro Max, 15 & 15 Pro Max",
    flagshipImg: "butterfly-3d-group.jpg",
    models: ["iPhone 11", "iPhone 12", "iPhone 13", "iPhone 13 Pro Max", "iPhone 14", "iPhone 14 Pro Max", "iPhone 15", "iPhone 15 Pro Max"]
  },
  {
    brand: "Samsung Galaxy",
    short: "Samsung",
    tagline: "S24 Ultra, S23 Ultra, A55, A35 & A15",
    flagshipImg: "cover-samsung-galaxy-s24-ultra-floral.jpg",
    models: ["Samsung Galaxy S24 Ultra", "Samsung Galaxy S23 Ultra", "Samsung A55", "Samsung A35", "Samsung A15"]
  },
  {
    brand: "Infinix",
    short: "Infinix",
    tagline: "Note 40, Hot 40, Hot 50, Hot 60i & Zero 30",
    flagshipImg: "cover-infinix-note-40-cute-cartoon.jpg",
    models: ["Infinix Note 40", "Infinix Hot 40", "Infinix Hot 50", "Infinix Hot 60i", "Infinix Zero 30"]
  },
  {
    brand: "Tecno",
    short: "Tecno",
    tagline: "Camon 30, Spark 20, Spark 30 & Pova 6",
    flagshipImg: "cover-tecno-camon-30-luxury-leather.jpg",
    models: ["Tecno Camon 30", "Tecno Spark 20", "Tecno Spark 30", "Tecno Pova 6"]
  },
  {
    brand: "Xiaomi / Redmi",
    short: "Redmi",
    tagline: "Note 13, Note 13 Pro, Note 12 & 13C",
    flagshipImg: "cover-redmi-note-13-pro-aesthetic-painted.jpg",
    models: ["Redmi Note 13", "Redmi Note 13 Pro", "Redmi Note 12", "Redmi 13C"]
  },
  {
    brand: "Oppo",
    short: "Oppo",
    tagline: "Reno 12 Pro, F25 Pro, A79 5G & A58",
    flagshipImg: "cover-oppo-reno-12-pro-glitter-colorful.jpg",
    models: ["Oppo Reno 12 Pro", "Oppo F25 Pro", "Oppo A79 5G", "Oppo A58"]
  },
  {
    brand: "Vivo",
    short: "Vivo",
    tagline: "V30 Pro, V29, Y100 & Y28",
    flagshipImg: "cover-vivo-v30-pro-butterfly-floral.jpg",
    models: ["Vivo V30 Pro", "Vivo V29", "Vivo Y100", "Vivo Y28"]
  }
];

const coverProducts = [
  {
    "id": 9105,
    "name": "Infinix Hot 60i",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 60i",
    "style": "Cute Cartoon",
    "price": 599,
    "img": "infinix-hot-60i-cartoon-group.jpg",
    "fit": "cover",
    "badge": "All 3 Colours",
    "desc": "Colourful 3D cartoon soft silicone phone covers for Infinix Hot 60i in Black, Pink, and Maroon with raised camera protection.",
    "tags": "infinix infinix hot 60i hot 60i cartoon cute black pink maroon phone cover case"
  },
  {
    "id": 9106,
    "name": "Infinix Hot 60i — Black",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 60i",
    "style": "Cute Cartoon",
    "price": 599,
    "img": "infinix-hot-60i-black.jpg",
    "fit": "cover",
    "badge": "Black",
    "desc": "Black 3D cartoon soft silicone phone cover for Infinix Hot 60i with white heart dots and raised camera protection.",
    "tags": "infinix infinix hot 60i hot 60i black cartoon cute phone cover case"
  },
  {
    "id": 9107,
    "name": "Infinix Hot 60i — Pink",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 60i",
    "style": "Cute Cartoon",
    "price": 599,
    "img": "infinix-hot-60i-pink.jpg",
    "fit": "cover",
    "badge": "Pink",
    "desc": "Hot pink 3D cartoon soft silicone phone cover for Infinix Hot 60i with white heart dots and raised camera protection.",
    "tags": "infinix infinix hot 60i hot 60i pink hot pink cartoon cute phone cover case"
  },
  {
    "id": 9108,
    "name": "Infinix Hot 60i — Maroon",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 60i",
    "style": "Cute Cartoon",
    "price": 599,
    "img": "infinix-hot-60i-maroon.jpg",
    "fit": "cover",
    "badge": "Maroon",
    "desc": "Maroon 3D cartoon soft silicone phone cover for Infinix Hot 60i with white heart dots and raised camera protection.",
    "tags": "infinix infinix hot 60i hot 60i maroon burgundy wine cartoon cute phone cover case"
  },
  {
    "id": 1001,
    "name": "Stealth MagSafe Matte Black Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 11",
    "style": "Matte Black",
    "price": 1399,
    "img": "cover-apple-iphone-16-pro-max-matte-black.jpg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Tactile matte obsidian finish with subtle built-in MagSafe alignment ring and raised camera lip.",
    "tags": "apple iphone iphone iphone 11 matte black stealth magsafe matte black case phone cover case"
  },
  {
    "id": 1002,
    "name": "Saddle Espresso MagSafe Leather Cover",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 13 Pro Max",
    "style": "Luxury Leather",
    "price": 2199,
    "img": "cover-iphone-16-pro-max-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Full-grain pebbled leather shell with stitched perimeter and precision metallic camera bezel.",
    "tags": "apple iphone iphone iphone 13 pro max luxury leather saddle espresso magsafe leather cover phone cover case"
  },
  {
    "id": 1003,
    "name": "Twilight Monarch Floral Clear Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 13 Pro Max",
    "style": "Butterfly & Floral",
    "price": 1499,
    "img": "cover-iphone-16-pro-max-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Iridescent lavender butterfly and cherry blossom artwork over shock-absorbing clear bumpers.",
    "tags": "apple iphone iphone iphone 13 pro max butterfly & floral twilight monarch floral clear case phone cover case"
  },
  {
    "id": 1004,
    "name": "Crystal Titanium Edge Clear Cover",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 14 Pro Max",
    "style": "Transparent",
    "price": 1199,
    "img": "cover-iphone-16-pro-max-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Anti-yellowing optical clear polycarbonate shell showcasing original iPhone finish and rails.",
    "tags": "apple iphone iphone iphone 14 pro max transparent crystal titanium edge clear cover phone cover case"
  },
  {
    "id": 1005,
    "name": "Cobalt & Cream Abstract Wave Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 15",
    "style": "Aesthetic Painted",
    "price": 1449,
    "img": "cover-iphone-16-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Painterly ultramarine, terracotta, and warm ivory fluid strokes around precision dual-lens cutout.",
    "tags": "apple iphone iphone iphone 15 aesthetic painted cobalt & cream abstract wave case phone cover case"
  },
  {
    "id": 1006,
    "name": "Aurora Stardust Iridescent Glitter Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 15",
    "style": "Glitter & Colorful",
    "price": 1549,
    "img": "cover-iphone-16-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Sparkling multi-angle galaxy shimmer flakes suspended in a slim anti-shock frame.",
    "tags": "apple iphone iphone iphone 15 glitter & colorful aurora stardust iridescent glitter case phone cover case"
  },
  {
    "id": 1007,
    "name": "Cloudy Shiba & Star Pastel Cover",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 15",
    "style": "Cute Cartoon",
    "price": 1499,
    "img": "cover-iphone-16-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Adorable smiling shiba pup and fluffy pastel clouds printed on soft-touch matte silicone.",
    "tags": "apple iphone iphone iphone 15 cute cartoon cloudy shiba & star pastel cover phone cover case"
  },
  {
    "id": 1008,
    "name": "Titan Carbon Armor Air-Cushion Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 15 Pro Max",
    "style": "Shockproof",
    "price": 1899,
    "img": "cover-iphone-15-pro-max-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Carbon-weave backplate with four reinforced corner bumpers and deep raised lens guard.",
    "tags": "apple iphone iphone iphone 15 pro max shockproof titan carbon armor air-cushion case phone cover case"
  },
  {
    "id": 1009,
    "name": "Sculpted Kinetic Slate 3D Wave Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 15 Pro Max",
    "style": "3D Printed",
    "price": 1699,
    "img": "cover-iphone-15-pro-max-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "Tactile 3D-printed topographic ridges offering extra palm grip and unique angled light play.",
    "tags": "apple iphone iphone iphone 15 pro max 3d printed sculpted kinetic slate 3d wave case phone cover case"
  },
  {
    "id": 1010,
    "name": "Midnight Navy Stitched MagSafe Leather",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 15 Pro Max",
    "style": "Luxury Leather",
    "price": 2099,
    "img": "cover-iphone-15-pro-max-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Deep navy textured leather cover with microfiber inner lining and brushed gold camera trim.",
    "tags": "apple iphone iphone iphone 15 pro max luxury leather midnight navy stitched magsafe leather phone cover case"
  },
  {
    "id": 1011,
    "name": "Deep Violet Meadow Butterfly Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 14",
    "style": "Butterfly & Floral",
    "price": 1399,
    "img": "cover-iphone-14-pro-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Botanical purple daisies and layered violet butterflies with raised scratch-free lens border.",
    "tags": "apple iphone iphone iphone 14 butterfly & floral deep violet meadow butterfly case phone cover case"
  },
  {
    "id": 1012,
    "name": "Frost Clear Bumper MagSafe Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 14",
    "style": "Transparent",
    "price": 1099,
    "img": "cover-iphone-14-pro-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Ultra-clear hybrid backplate designed to spotlight your original iPhone 14 finish.",
    "tags": "apple iphone iphone iphone 14 transparent frost clear bumper magsafe case phone cover case"
  },
  {
    "id": 1013,
    "name": "Rose Champagne Confetti Sparkle Cover",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 14 Pro Max",
    "style": "Glitter & Colorful",
    "price": 1499,
    "img": "cover-iphone-14-pro-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Shimmering rose-gold foil flakes and holographic sparkle bursts with cushioned edges.",
    "tags": "apple iphone iphone iphone 14 pro max glitter & colorful rose champagne confetti sparkle cover phone cover case"
  },
  {
    "id": 1014,
    "name": "Strawberry Bunny Pastel Matte Cover",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 13",
    "style": "Cute Cartoon",
    "price": 1399,
    "img": "cover-iphone-13-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Kawaii bunny & strawberry pattern on velvety shock-absorbing matte TPU.",
    "tags": "apple iphone iphone iphone 13 cute cartoon strawberry bunny pastel matte cover phone cover case"
  },
  {
    "id": 1015,
    "name": "Velvet Charcoal Slim Grip Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 13",
    "style": "Matte Black",
    "price": 1199,
    "img": "cover-iphone-13-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Minimalist fingerprint-resistant matte black cover tailored for diagonal dual lenses.",
    "tags": "apple iphone iphone iphone 13 matte black velvet charcoal slim grip case phone cover case"
  },
  {
    "id": 1016,
    "name": "Matcha Cream Retro Swirl Case",
    "category": "Phone Covers",
    "brand": "Apple iPhone",
    "model": "iPhone 13",
    "style": "Aesthetic Painted",
    "price": 1349,
    "img": "cover-iphone-13-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Soothing matcha sage and warm oat swirling retro curves with precise port cutouts.",
    "tags": "apple iphone iphone iphone 13 aesthetic painted matcha cream retro swirl case phone cover case"
  },
  {
    "id": 1017,
    "name": "Botanical Wildflower Clear Bumper Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung Galaxy S24 Ultra",
    "style": "Butterfly & Floral",
    "price": 1499,
    "img": "cover-samsung-galaxy-s24-ultra-floral.jpg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Crystal clear bumper cover adorned with delicate painted wildflowers and precision 5-ring S24 Ultra cutouts.",
    "tags": "samsung galaxy samsung samsung galaxy s24 ultra butterfly & floral botanical wildflower clear bumper case phone cover case"
  },
  {
    "id": 1018,
    "name": "Phantom Obsidian Matte S-Pen Armor",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung Galaxy S24 Ultra",
    "style": "Matte Black",
    "price": 1399,
    "img": "cover-samsung-galaxy-s24-ultra-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Boxy titanium-edge matte black shell with open S-Pen dock and individual metallic camera rings.",
    "tags": "samsung galaxy samsung samsung galaxy s24 ultra matte black phantom obsidian matte s-pen armor phone cover case"
  },
  {
    "id": 1019,
    "name": "Titanium Rugged Defender Guard Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung Galaxy S24 Ultra",
    "style": "Shockproof",
    "price": 1999,
    "img": "cover-samsung-galaxy-s24-ultra-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Multi-layer tactical shockproof casing with corner air cushions and raised 5-lens armor wall.",
    "tags": "samsung galaxy samsung samsung galaxy s24 ultra shockproof titanium rugged defender guard case phone cover case"
  },
  {
    "id": 1020,
    "name": "Burgundy Executive Stitched Leather",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung Galaxy S24 Ultra",
    "style": "Luxury Leather",
    "price": 2299,
    "img": "cover-samsung-galaxy-s24-ultra-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Tailored wine-burgundy leather wrap preserving crisp Ultra square corners and S-Pen access.",
    "tags": "samsung galaxy samsung samsung galaxy s24 ultra luxury leather burgundy executive stitched leather phone cover case"
  },
  {
    "id": 1021,
    "name": "Crystal Edge Botanic Clear Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung Galaxy S23 Ultra",
    "style": "Transparent",
    "price": 1099,
    "img": "cover-samsung-galaxy-s23-ultra-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Clear scratch-resistant back showcasing Phantom Green & Cream glass with 5 individual camera holes.",
    "tags": "samsung galaxy samsung samsung galaxy s23 ultra transparent crystal edge botanic clear case phone cover case"
  },
  {
    "id": 1022,
    "name": "Voronoi Emerald Slate 3D Mesh Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung Galaxy S23 Ultra",
    "style": "3D Printed",
    "price": 1749,
    "img": "cover-samsung-galaxy-s23-ultra-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "3D-printed raised honeycomb cells that dissipate heat and deliver bold geometric grip.",
    "tags": "samsung galaxy samsung samsung galaxy s23 ultra 3d printed voronoi emerald slate 3d mesh case phone cover case"
  },
  {
    "id": 1023,
    "name": "Gilded Sage & Lilac Brushstroke Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung Galaxy S23 Ultra",
    "style": "Aesthetic Painted",
    "price": 1449,
    "img": "cover-samsung-galaxy-s23-ultra-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Soft painterly pastel clouds accented with subtle gold strokes around all 5 Ultra lenses.",
    "tags": "samsung galaxy samsung samsung galaxy s23 ultra aesthetic painted gilded sage & lilac brushstroke case phone cover case"
  },
  {
    "id": 1024,
    "name": "Cozy Baby Bear Coffee Cup Cover",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A55",
    "style": "Cute Cartoon",
    "price": 1399,
    "img": "cover-samsung-a55-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Cute bear & iced latte illustration on soft cushioned matte shell with Key Island side fit.",
    "tags": "samsung galaxy samsung samsung a55 cute cartoon cozy baby bear coffee cup cover phone cover case"
  },
  {
    "id": 1025,
    "name": "Mermaid Aqua Prism Glitter Cover",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A55",
    "style": "Glitter & Colorful",
    "price": 1499,
    "img": "cover-samsung-a55-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Vibrant ocean turquoise shimmer and prism glints hugging the triple vertical lens stack.",
    "tags": "samsung galaxy samsung samsung a55 glitter & colorful mermaid aqua prism glitter cover phone cover case"
  },
  {
    "id": 1026,
    "name": "Key-Island Matte Charcoal Grip Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A55",
    "style": "Matte Black",
    "price": 1249,
    "img": "cover-samsung-a55-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Sleek matte black soft silicone tailored around the raised Awesome A55 volume frame.",
    "tags": "samsung galaxy samsung samsung a55 matte black key-island matte charcoal grip case phone cover case"
  },
  {
    "id": 1027,
    "name": "Sky Blue Daisy & Morpho Butterfly Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A35",
    "style": "Butterfly & Floral",
    "price": 1349,
    "img": "cover-samsung-a35-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Crisp white daisies and azure butterflies arranged cleanly around the triple vertical lenses.",
    "tags": "samsung galaxy samsung samsung a35 butterfly & floral sky blue daisy & morpho butterfly case phone cover case"
  },
  {
    "id": 1028,
    "name": "Iceblue Air-Bumper Clear Cover",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A35",
    "style": "Transparent",
    "price": 999,
    "img": "cover-samsung-a35-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Light slim transparent TPU highlighting Samsung A35's glossy glass back.",
    "tags": "samsung galaxy samsung samsung a35 transparent iceblue air-bumper clear cover phone cover case"
  },
  {
    "id": 1029,
    "name": "Terracotta Sunset Abstract Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A35",
    "style": "Aesthetic Painted",
    "price": 1399,
    "img": "cover-samsung-a35-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Warm desert terracotta, slate blue, and sand painted arches on matte anti-slip finish.",
    "tags": "samsung galaxy samsung samsung a35 aesthetic painted terracotta sunset abstract case phone cover case"
  },
  {
    "id": 1030,
    "name": "Cobalt Shield Rugged Drop Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A15",
    "style": "Shockproof",
    "price": 1699,
    "img": "cover-samsung-a15-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Reinforced bumper corners and deep triple-lens recess built for everyday drop safety.",
    "tags": "samsung galaxy samsung samsung a15 shockproof cobalt shield rugged drop case phone cover case"
  },
  {
    "id": 1031,
    "name": "Happy Dino & Daisy Mint Cover",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A15",
    "style": "Cute Cartoon",
    "price": 1399,
    "img": "cover-samsung-a15-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Cheerful cartoon green dinosaur with tiny blossoms and soft cushioned border.",
    "tags": "samsung galaxy samsung samsung a15 cute cartoon happy dino & daisy mint cover phone cover case"
  },
  {
    "id": 1032,
    "name": "Sunset Peach Holographic Glitter Case",
    "category": "Phone Covers",
    "brand": "Samsung Galaxy",
    "model": "Samsung A15",
    "style": "Glitter & Colorful",
    "price": 1449,
    "img": "cover-samsung-a15-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Glowing sunset coral-gold glitter swirl that catches light from every angle.",
    "tags": "samsung galaxy samsung samsung a15 glitter & colorful sunset peach holographic glitter case phone cover case"
  },
  {
    "id": 1033,
    "name": "Pastel Bunny & Clouds 3D Relief Cover",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Note 40",
    "style": "Cute Cartoon",
    "price": 1499,
    "img": "cover-infinix-note-40-cute-cartoon.jpg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Adorable pastel lavender-pink embossed bunny & clouds tailored around Note 40's Active Halo camera island.",
    "tags": "infinix infinix infinix note 40 cute cartoon pastel bunny & clouds 3d relief cover phone cover case"
  },
  {
    "id": 1034,
    "name": "Olive Forest Gold-Trim Leather Case",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Note 40",
    "style": "Luxury Leather",
    "price": 1949,
    "img": "cover-infinix-note-40-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Executive stitched forest leather case complementing Note 40's gold Active Halo bezel.",
    "tags": "infinix infinix infinix note 40 luxury leather olive forest gold-trim leather case phone cover case"
  },
  {
    "id": 1035,
    "name": "Carbon Matte Halo-Cutout Case",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Note 40",
    "style": "Matte Black",
    "price": 1249,
    "img": "cover-infinix-note-40-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Smooth anti-smudge matte black cover with precision wide rectangular Halo island cutout.",
    "tags": "infinix infinix infinix note 40 matte black carbon matte halo-cutout case phone cover case"
  },
  {
    "id": 1036,
    "name": "Sculpted Desert Dune 3D Ripple Case",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Note 40",
    "style": "3D Printed",
    "price": 1649,
    "img": "cover-infinix-note-40-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "Raised ergonomic 3D ripple grooves engineered for comfortable single-hand Note 40 grip.",
    "tags": "infinix infinix infinix note 40 3d printed sculpted desert dune 3d ripple case phone cover case"
  },
  {
    "id": 1037,
    "name": "Starlight Lavender Crystal Glitter Case",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 40",
    "style": "Glitter & Colorful",
    "price": 1449,
    "img": "cover-infinix-hot-40-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Dazzling violet-blue sparkle gradient tailored to Hot 40's triple-ring square camera plate.",
    "tags": "infinix infinix infinix hot 40 glitter & colorful starlight lavender crystal glitter case phone cover case"
  },
  {
    "id": 1038,
    "name": "Blush Rose & Pearl Butterfly Cover",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 40",
    "style": "Butterfly & Floral",
    "price": 1349,
    "img": "cover-infinix-hot-40-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Romantic blush pink roses and violet butterflies around a raised camera rim.",
    "tags": "infinix infinix infinix hot 40 butterfly & floral blush rose & pearl butterfly cover phone cover case"
  },
  {
    "id": 1039,
    "name": "Tactical Slate Corner-Guard Armor",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 40",
    "style": "Shockproof",
    "price": 1749,
    "img": "cover-infinix-hot-40-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Heavy shockproof bumper ribs and raised edge shielding Hot 40 front and back.",
    "tags": "infinix infinix infinix hot 40 shockproof tactical slate corner-guard armor phone cover case"
  },
  {
    "id": 1040,
    "name": "Dreamy Cloud & Lavender Wave Cover",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 50",
    "style": "Aesthetic Painted",
    "price": 1399,
    "img": "cover-infinix-hot-50-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Artistic fluid pastel horizon tailored around Hot 50's sleek vertical triple-lens pill.",
    "tags": "infinix infinix infinix hot 50 aesthetic painted dreamy cloud & lavender wave cover phone cover case"
  },
  {
    "id": 1041,
    "name": "Slim Ultra-Clear Hot 50 Bumper",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 50",
    "style": "Transparent",
    "price": 999,
    "img": "cover-infinix-hot-50-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Lightweight crystal clear case preserving Hot 50's ultra-slim 7.7mm silhouette.",
    "tags": "infinix infinix infinix hot 50 transparent slim ultra-clear hot 50 bumper phone cover case"
  },
  {
    "id": 1042,
    "name": "Stealth Matte Slim Guard Cover",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Hot 50",
    "style": "Matte Black",
    "price": 1199,
    "img": "cover-infinix-hot-50-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Clean silky matte black finish with precision vertical squircle camera opening.",
    "tags": "infinix infinix infinix hot 50 matte black stealth matte slim guard cover phone cover case"
  },
  {
    "id": 1043,
    "name": "Champagne Tan & Gold Stitched Leather",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Zero 30",
    "style": "Luxury Leather",
    "price": 1999,
    "img": "cover-infinix-zero-30-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Warm saddle-tan leather cover crafted for Zero 30's stepped gold rectangular camera bar.",
    "tags": "infinix infinix infinix zero 30 luxury leather champagne tan & gold stitched leather phone cover case"
  },
  {
    "id": 1044,
    "name": "Golden Tulip & Cream Butterfly Cover",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Zero 30",
    "style": "Butterfly & Floral",
    "price": 1399,
    "img": "cover-infinix-zero-30-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Hand-drawn peach tulips and golden butterflies framing the Zero 30 camera module.",
    "tags": "infinix infinix infinix zero 30 butterfly & floral golden tulip & cream butterfly cover phone cover case"
  },
  {
    "id": 1045,
    "name": "3D Geometric Hex Coral & Plum Case",
    "category": "Phone Covers",
    "brand": "Infinix",
    "model": "Infinix Zero 30",
    "style": "3D Printed",
    "price": 1649,
    "img": "cover-infinix-zero-30-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "Raised hexagonal 3D-printed faceted backplate with distinct light-catching facets.",
    "tags": "infinix infinix infinix zero 30 3d printed 3d geometric hex coral & plum case phone cover case"
  },
  {
    "id": 1046,
    "name": "Espresso Stitched Executive Leather",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Camon 30",
    "style": "Luxury Leather",
    "price": 2099,
    "img": "cover-tecno-camon-30-luxury-leather.jpg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Rich espresso pebbled leather tailored around Camon 30's signature circular watch-dial camera module.",
    "tags": "tecno tecno tecno camon 30 luxury leather espresso stitched executive leather phone cover case"
  },
  {
    "id": 1047,
    "name": "Botanical Sage & Ochre Canvas Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Camon 30",
    "style": "Aesthetic Painted",
    "price": 1449,
    "img": "cover-tecno-camon-30-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Painterly sage olive and ochre strokes circling the iconic Camon 30 lens ring.",
    "tags": "tecno tecno tecno camon 30 aesthetic painted botanical sage & ochre canvas case phone cover case"
  },
  {
    "id": 1048,
    "name": "Obsidian Metallic-Ring Matte Cover",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Camon 30",
    "style": "Matte Black",
    "price": 1249,
    "img": "cover-tecno-camon-30-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Matte charcoal body with chamfered bronze-tinted ring lip around the circular module.",
    "tags": "tecno tecno tecno camon 30 matte black obsidian metallic-ring matte cover phone cover case"
  },
  {
    "id": 1049,
    "name": "Crystal Ring Showcase Clear Cover",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Camon 30",
    "style": "Transparent",
    "price": 1099,
    "img": "cover-tecno-camon-30-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "High-transparency hybrid shell showing off Camon 30's side-mounted rangefinder ring.",
    "tags": "tecno tecno tecno camon 30 transparent crystal ring showcase clear cover phone cover case"
  },
  {
    "id": 1050,
    "name": "Mint Panda & Bamboo Kawaii Cover",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Spark 20",
    "style": "Cute Cartoon",
    "price": 1399,
    "img": "cover-tecno-spark-20-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Playful tumbling panda and bamboo shoots printed neatly around the Spark 20 square island.",
    "tags": "tecno tecno tecno spark 20 cute cartoon mint panda & bamboo kawaii cover phone cover case"
  },
  {
    "id": 1051,
    "name": "Ocean Prism Iridescent Glitter Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Spark 20",
    "style": "Glitter & Colorful",
    "price": 1449,
    "img": "cover-tecno-spark-20-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Radiant aqua-violet holographic glitter back with raised corner shock absorbers.",
    "tags": "tecno tecno tecno spark 20 glitter & colorful ocean prism iridescent glitter case phone cover case"
  },
  {
    "id": 1052,
    "name": "Lavender Bouquet & Clover Floral Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Spark 20",
    "style": "Butterfly & Floral",
    "price": 1349,
    "img": "cover-tecno-spark-20-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Lush purple blossoms and luck clovers around the glossy triple-ring Spark 20 bump.",
    "tags": "tecno tecno tecno spark 20 butterfly & floral lavender bouquet & clover floral case phone cover case"
  },
  {
    "id": 1053,
    "name": "3D Radial Ripple Slate & Coral Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Spark 30",
    "style": "3D Printed",
    "price": 1599,
    "img": "cover-tecno-spark-30-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "Concentric 3D-printed ridges radiating out from Spark 30's centered circular camera disc.",
    "tags": "tecno tecno tecno spark 30 3d printed 3d radial ripple slate & coral case phone cover case"
  },
  {
    "id": 1054,
    "name": "Defender Ring-Guard Heavy Armor",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Spark 30",
    "style": "Shockproof",
    "price": 1799,
    "img": "cover-tecno-spark-30-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Reinforced bezel collar protecting Spark 30's large center ring with tactile side grips.",
    "tags": "tecno tecno tecno spark 30 shockproof defender ring-guard heavy armor phone cover case"
  },
  {
    "id": 1055,
    "name": "Nordic Slate & Blush Brush Art Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Spark 30",
    "style": "Aesthetic Painted",
    "price": 1399,
    "img": "cover-tecno-spark-30-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Clean modern brushstrokes orbiting Spark 30's centered circular camera island.",
    "tags": "tecno tecno tecno spark 30 aesthetic painted nordic slate & blush brush art case phone cover case"
  },
  {
    "id": 1056,
    "name": "Mecha Cyber Armor Green-Line Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Pova 6",
    "style": "Shockproof",
    "price": 1899,
    "img": "cover-tecno-pova-6-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Angular tactical shockproof casing engineered around Pova 6's futuristic Mecha LED camera island.",
    "tags": "tecno tecno tecno pova 6 shockproof mecha cyber armor green-line case phone cover case"
  },
  {
    "id": 1057,
    "name": "3D Honeycomb Cyber-Grid Tech Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Pova 6",
    "style": "3D Printed",
    "price": 1699,
    "img": "cover-tecno-pova-6-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "Sculpted 3D cyber-grid ventilation channels tailored to Pova 6's gaming chassis.",
    "tags": "tecno tecno tecno pova 6 3d printed 3d honeycomb cyber-grid tech case phone cover case"
  },
  {
    "id": 1058,
    "name": "Stealth Gamer Matte Black Case",
    "category": "Phone Covers",
    "brand": "Tecno",
    "model": "Tecno Pova 6",
    "style": "Matte Black",
    "price": 1299,
    "img": "cover-tecno-pova-6-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Sleek matte black soft-touch shell with crisp triangular-bevel Pova 6 island cutout.",
    "tags": "tecno tecno tecno pova 6 matte black stealth gamer matte black case phone cover case"
  },
  {
    "id": 1059,
    "name": "Sage & Lilac Fluid Wave Painted Case",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 13 Pro",
    "style": "Aesthetic Painted",
    "price": 1449,
    "img": "cover-redmi-note-13-pro-aesthetic-painted.jpg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Dreamy hand-painted sage green, lilac, and ivory waves crafted around Note 13 Pro's 200MP camera island.",
    "tags": "xiaomi / redmi redmi redmi note 13 pro aesthetic painted sage & lilac fluid wave painted case phone cover case"
  },
  {
    "id": 1060,
    "name": "Periwinkle Butterfly & Wild Rose Case",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 13 Pro",
    "style": "Butterfly & Floral",
    "price": 1399,
    "img": "cover-redmi-note-13-pro-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Layered pastel butterflies & wild roses framing the dual oversized 200MP lenses.",
    "tags": "xiaomi / redmi redmi redmi note 13 pro butterfly & floral periwinkle butterfly & wild rose case phone cover case"
  },
  {
    "id": 1061,
    "name": "Aurora Purple Crystal Clear Cover",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 13 Pro",
    "style": "Transparent",
    "price": 1099,
    "img": "cover-redmi-note-13-pro-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Crystal clear shock bumper highlighting Note 13 Pro's glass camera island.",
    "tags": "xiaomi / redmi redmi redmi note 13 pro transparent aurora purple crystal clear cover phone cover case"
  },
  {
    "id": 1062,
    "name": "Titan Guard 200MP Lens Shield Armor",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 13 Pro",
    "style": "Shockproof",
    "price": 1799,
    "img": "cover-redmi-note-13-pro-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Rugged multi-corner shock armor with raised perimeter wall around the 200MP block.",
    "tags": "xiaomi / redmi redmi redmi note 13 pro shockproof titan guard 200mp lens shield armor phone cover case"
  },
  {
    "id": 1063,
    "name": "Silk Matte Charcoal Exact-Cut Case",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 13",
    "style": "Matte Black",
    "price": 1199,
    "img": "cover-redmi-note-13-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Precision individual-ring cutouts and velvety fingerprint-proof matte black back.",
    "tags": "xiaomi / redmi redmi redmi note 13 matte black silk matte charcoal exact-cut case phone cover case"
  },
  {
    "id": 1064,
    "name": "Kawaii Frog & Daisy Cream Cover",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 13",
    "style": "Cute Cartoon",
    "price": 1349,
    "img": "cover-redmi-note-13-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Cheerful little smiling frog wearing a daisy crown on smooth drop-ready silicone.",
    "tags": "xiaomi / redmi redmi redmi note 13 cute cartoon kawaii frog & daisy cream cover phone cover case"
  },
  {
    "id": 1065,
    "name": "Emerald Galaxy Sparkle Clear Case",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 13",
    "style": "Glitter & Colorful",
    "price": 1449,
    "img": "cover-redmi-note-13-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Shimmering mint-emerald star confetti embedded inside durable clear TPU.",
    "tags": "xiaomi / redmi redmi redmi note 13 glitter & colorful emerald galaxy sparkle clear case phone cover case"
  },
  {
    "id": 1066,
    "name": "Classic Charcoal Pebble Leather Cover",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 12",
    "style": "Luxury Leather",
    "price": 1899,
    "img": "cover-redmi-note-12-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Pebbled charcoal leather shell with refined stitching and raised rectangular camera collar.",
    "tags": "xiaomi / redmi redmi redmi note 12 luxury leather classic charcoal pebble leather cover phone cover case"
  },
  {
    "id": 1067,
    "name": "3D Canyon Terracotta Wave Case",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 12",
    "style": "3D Printed",
    "price": 1599,
    "img": "cover-redmi-note-12-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "Sculpted 3D-printed topographic layers in warm terracotta tones for tactile comfort.",
    "tags": "xiaomi / redmi redmi redmi note 12 3d printed 3d canyon terracotta wave case phone cover case"
  },
  {
    "id": 1068,
    "name": "Ice Blue Clear Slim Guard Cover",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi Note 12",
    "style": "Transparent",
    "price": 999,
    "img": "cover-redmi-note-12-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Clean slim transparent case keeping Note 12 light in your pocket.",
    "tags": "xiaomi / redmi redmi redmi note 12 transparent ice blue clear slim guard cover phone cover case"
  },
  {
    "id": 1069,
    "name": "Sleepy Kitty & Crescent Moon Case",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi 13C",
    "style": "Cute Cartoon",
    "price": 1349,
    "img": "cover-redmi-13c-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Sweet sleeping kitten perched on a golden moon around Redmi 13C's twin glossy camera discs.",
    "tags": "xiaomi / redmi redmi redmi 13c cute cartoon sleepy kitty & crescent moon case phone cover case"
  },
  {
    "id": 1070,
    "name": "Unicorn Pastel Rainbow Glitter Case",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi 13C",
    "style": "Glitter & Colorful",
    "price": 1449,
    "img": "cover-redmi-13c-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Colorful iridescent pastel swirl with glowing sparkles and soft edge bumpers.",
    "tags": "xiaomi / redmi redmi redmi 13c glitter & colorful unicorn pastel rainbow glitter case phone cover case"
  },
  {
    "id": 1071,
    "name": "Rugged Tire-Tread Black Armor",
    "category": "Phone Covers",
    "brand": "Xiaomi / Redmi",
    "model": "Redmi 13C",
    "style": "Shockproof",
    "price": 1699,
    "img": "cover-redmi-13c-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Anti-slip tire-tread textured armor shielding Redmi 13C's dual big camera rings.",
    "tags": "xiaomi / redmi redmi redmi 13c shockproof rugged tire-tread black armor phone cover case"
  },
  {
    "id": 1072,
    "name": "Champagne Rose Pearl Glitter Cover",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo Reno 12 Pro",
    "style": "Glitter & Colorful",
    "price": 1549,
    "img": "cover-oppo-reno-12-pro-glitter-colorful.jpg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Iridescent rose-champagne shimmer framing Reno 12 Pro's sleek vertical pill camera island.",
    "tags": "oppo oppo oppo reno 12 pro glitter & colorful champagne rose pearl glitter cover phone cover case"
  },
  {
    "id": 1073,
    "name": "Silver Nebula & Dusty Mauve Wave Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo Reno 12 Pro",
    "style": "Aesthetic Painted",
    "price": 1449,
    "img": "cover-oppo-reno-12-pro-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Fluid silver-mauve artistic strokes complementing the futuristic Reno 12 Pro profile.",
    "tags": "oppo oppo oppo reno 12 pro aesthetic painted silver nebula & dusty mauve wave case phone cover case"
  },
  {
    "id": 1074,
    "name": "Mocha Taupe Stitched Leather Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo Reno 12 Pro",
    "style": "Luxury Leather",
    "price": 1999,
    "img": "cover-oppo-reno-12-pro-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Soft mocha pebbled leather with champagne-gold pill cutout trim.",
    "tags": "oppo oppo oppo reno 12 pro luxury leather mocha taupe stitched leather case phone cover case"
  },
  {
    "id": 1075,
    "name": "Nebula Silver Ultra-Clear Cover",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo Reno 12 Pro",
    "style": "Transparent",
    "price": 1099,
    "img": "cover-oppo-reno-12-pro-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Optical-clarity bumper case showcasing Reno 12 Pro's liquid metallic back ripple.",
    "tags": "oppo oppo oppo reno 12 pro transparent nebula silver ultra-clear cover phone cover case"
  },
  {
    "id": 1076,
    "name": "Coral Peony & Gold Butterfly Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo F25 Pro",
    "style": "Butterfly & Floral",
    "price": 1399,
    "img": "cover-oppo-f25-pro-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Warm coral peonies and delicate gold-edged butterflies around the twin-ring island.",
    "tags": "oppo oppo oppo f25 pro butterfly & floral coral peony & gold butterfly case phone cover case"
  },
  {
    "id": 1077,
    "name": "Slim Obsidian Matte Pro Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo F25 Pro",
    "style": "Matte Black",
    "price": 1199,
    "img": "cover-oppo-f25-pro-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Velvet matte black finish with precision twin overlapping camera circle cutout.",
    "tags": "oppo oppo oppo f25 pro matte black slim obsidian matte pro case phone cover case"
  },
  {
    "id": 1078,
    "name": "Peachy Bear & Heart Checker Cover",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo F25 Pro",
    "style": "Cute Cartoon",
    "price": 1399,
    "img": "cover-oppo-f25-pro-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Cute pastel checker heart backdrop with joyful little bear illustration.",
    "tags": "oppo oppo oppo f25 pro cute cartoon peachy bear & heart checker cover phone cover case"
  },
  {
    "id": 1079,
    "name": "3D Feather-Wave Mint Slate Cover",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo A79 5G",
    "style": "3D Printed",
    "price": 1649,
    "img": "cover-oppo-a79-5g-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "3D-printed feather relief grooves echoing Oppo A79's Glowing Feather texture.",
    "tags": "oppo oppo oppo a79 5g 3d printed 3d feather-wave mint slate cover phone cover case"
  },
  {
    "id": 1080,
    "name": "Emerald-Trim Hybrid Armor Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo A79 5G",
    "style": "Shockproof",
    "price": 1749,
    "img": "cover-oppo-a79-5g-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Air-pocket bumper armor engineered around A79's wide dual-ring camera rectangle.",
    "tags": "oppo oppo oppo a79 5g shockproof emerald-trim hybrid armor case phone cover case"
  },
  {
    "id": 1081,
    "name": "Botanical Sage & Ivory Arch Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo A79 5G",
    "style": "Aesthetic Painted",
    "price": 1349,
    "img": "cover-oppo-a79-5g-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Minimalist organic arches in soothing sage and cream tones.",
    "tags": "oppo oppo oppo a79 5g aesthetic painted botanical sage & ivory arch case phone cover case"
  },
  {
    "id": 1082,
    "name": "Silk Satin Matte Black Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo A58",
    "style": "Matte Black",
    "price": 1199,
    "img": "cover-oppo-a58-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Clean satin-matte charcoal case tailored for A58's vertical twin-ring pill.",
    "tags": "oppo oppo oppo a58 matte black silk satin matte black case phone cover case"
  },
  {
    "id": 1083,
    "name": "Violet Stardust Shimmer Case",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo A58",
    "style": "Glitter & Colorful",
    "price": 1449,
    "img": "cover-oppo-a58-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Glowing purple galaxy confetti sparkle backplate with protective raised edge.",
    "tags": "oppo oppo oppo a58 glitter & colorful violet stardust shimmer case phone cover case"
  },
  {
    "id": 1084,
    "name": "Classic Black Croc-Grain Leather",
    "category": "Phone Covers",
    "brand": "Oppo",
    "model": "Oppo A58",
    "style": "Luxury Leather",
    "price": 1899,
    "img": "cover-oppo-a58-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Subtle textured black leather shell with neat stitched borders.",
    "tags": "oppo oppo oppo a58 luxury leather classic black croc-grain leather phone cover case"
  },
  {
    "id": 1085,
    "name": "Violet Butterfly & Cherry Blossom Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo V30 Pro",
    "style": "Butterfly & Floral",
    "price": 1499,
    "img": "cover-vivo-v30-pro-butterfly-floral.jpg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Soft frosted floral shell with violet-blue butterflies tailored around V30 Pro's Zeiss lenses & Aura Light square.",
    "tags": "vivo vivo vivo v30 pro butterfly & floral violet butterfly & cherry blossom case phone cover case"
  },
  {
    "id": 1086,
    "name": "Andaman Blue Ocean Mist Painted Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo V30 Pro",
    "style": "Aesthetic Painted",
    "price": 1449,
    "img": "cover-vivo-v30-pro-aesthetic-painted.svg",
    "fit": "cutout",
    "badge": "Aesthetic Painted",
    "desc": "Flowing seafoam & ocean-blue painterly swirls framing the dual-square Zeiss module.",
    "tags": "vivo vivo vivo v30 pro aesthetic painted andaman blue ocean mist painted case phone cover case"
  },
  {
    "id": 1087,
    "name": "Crystal Aura-Window Clear Cover",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo V30 Pro",
    "style": "Transparent",
    "price": 1099,
    "img": "cover-vivo-v30-pro-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Transparent shell with crystal cutout for both Zeiss camera square and square Aura Light.",
    "tags": "vivo vivo vivo v30 pro transparent crystal aura-window clear cover phone cover case"
  },
  {
    "id": 1088,
    "name": "Teal Peacock Stitched Leather Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo V30 Pro",
    "style": "Luxury Leather",
    "price": 2049,
    "img": "cover-vivo-v30-pro-luxury-leather.svg",
    "fit": "cutout",
    "badge": "Luxury Leather",
    "desc": "Distinctive deep teal leather case with brushed gold dual-square camera trim.",
    "tags": "vivo vivo vivo v30 pro luxury leather teal peacock stitched leather case phone cover case"
  },
  {
    "id": 1089,
    "name": "Velvet Maroon Ruby Glitter Cover",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo V29",
    "style": "Glitter & Colorful",
    "price": 1499,
    "img": "cover-vivo-v29-glitter-colorful.svg",
    "fit": "cutout",
    "badge": "Glitter & Colorful",
    "desc": "Rich burgundy-ruby shimmer particles designed around V29's circular Smart Aura Light ring.",
    "tags": "vivo vivo vivo v29 glitter & colorful velvet maroon ruby glitter cover phone cover case"
  },
  {
    "id": 1090,
    "name": "Blush Puppy & Clover Pastel Cover",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo V29",
    "style": "Cute Cartoon",
    "price": 1399,
    "img": "cover-vivo-v29-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Sweet cream puppy & pastel four-leaf clover illustration on soft matte TPU.",
    "tags": "vivo vivo vivo v29 cute cartoon blush puppy & clover pastel cover phone cover case"
  },
  {
    "id": 1091,
    "name": "Matte Charcoal Aura-Ring Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo V29",
    "style": "Matte Black",
    "price": 1249,
    "img": "cover-vivo-v29-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Precision rectangular island + circular Aura ring opening on silky matte charcoal.",
    "tags": "vivo vivo vivo v29 matte black matte charcoal aura-ring case phone cover case"
  },
  {
    "id": 1092,
    "name": "3D Dune Gold & Slate Wave Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo Y100",
    "style": "3D Printed",
    "price": 1649,
    "img": "cover-vivo-y100-3d-printed.svg",
    "fit": "cutout",
    "badge": "3D Printed",
    "desc": "Sculpted 3D wave lines echoing Vivo Y100's gold-accented twin lens bar.",
    "tags": "vivo vivo vivo y100 3d printed 3d dune gold & slate wave case phone cover case"
  },
  {
    "id": 1093,
    "name": "Defender Slate Gold-Trim Armor",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo Y100",
    "style": "Shockproof",
    "price": 1749,
    "img": "cover-vivo-y100-shockproof.svg",
    "fit": "cutout",
    "badge": "Shockproof",
    "desc": "Rugged shockproof bumper frame with gold-accented camera guard rim.",
    "tags": "vivo vivo vivo y100 shockproof defender slate gold-trim armor phone cover case"
  },
  {
    "id": 1094,
    "name": "Cream Lily & Gold Butterfly Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo Y100",
    "style": "Butterfly & Floral",
    "price": 1349,
    "img": "cover-vivo-y100-butterfly-floral.svg",
    "fit": "cutout",
    "badge": "Butterfly & Floral",
    "desc": "Graceful white lilies and golden butterflies framing the vertical dual-ring plate.",
    "tags": "vivo vivo vivo y100 butterfly & floral cream lily & gold butterfly case phone cover case"
  },
  {
    "id": 1095,
    "name": "Agate Clear Cushion Bumper Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo Y28",
    "style": "Transparent",
    "price": 999,
    "img": "cover-vivo-y28-transparent.svg",
    "fit": "cutout",
    "badge": "Transparent",
    "desc": "Crystal clear protective case displaying Vivo Y28's glittering agate pattern.",
    "tags": "vivo vivo vivo y28 transparent agate clear cushion bumper case phone cover case"
  },
  {
    "id": 1096,
    "name": "Cloud Elephant & Rainbow Pastel Case",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo Y28",
    "style": "Cute Cartoon",
    "price": 1399,
    "img": "cover-vivo-y28-cute-cartoon.svg",
    "fit": "cutout",
    "badge": "Cute Cartoon",
    "desc": "Whimsical baby elephant & pastel rainbow artwork with cushioned corner bumpers.",
    "tags": "vivo vivo vivo y28 cute cartoon cloud elephant & rainbow pastel case phone cover case"
  },
  {
    "id": 1097,
    "name": "Stealth Matte Slim Y28 Cover",
    "category": "Phone Covers",
    "brand": "Vivo",
    "model": "Vivo Y28",
    "style": "Matte Black",
    "price": 1199,
    "img": "cover-vivo-y28-matte-black.svg",
    "fit": "cutout",
    "badge": "Matte Black",
    "desc": "Fingerprint-resistant slim matte black cover with crisp vertical camera opening.",
    "tags": "vivo vivo vivo y28 matte black stealth matte slim y28 cover phone cover case"
  },
];

const audioProducts = [
  // Earbuds (5 separate products — Geman GS-05, GS-07, GS-16, GS-09 & GS-10)
  {
    id: 9115,
    name: "Geman GS-05 Wireless Earbuds 🤍",
    category: "Earbuds",
    price: 2499,
    img: "geman-gs05-case.jpg",
    gallery: [
      "geman-gs05-case.jpg",
      "geman-gs05-hand.jpg",
      "geman-gs05-detail-1.jpg",
      "geman-gs05-detail-2.jpg",
      "geman-gs05-overview.jpg"
    ],
    features: [
      "Premium stylish design",
      "Clear sound quality",
      "Comfortable fit",
      "Touch control"
    ],
    deliveryInfo: "Available across Pakistan.",
    fit: "cover",
    badge: "New Arrival",
    desc: "Enjoy your music with style! Premium stylish design, clear sound quality, comfortable fit, and touch control. Delivery: Available across Pakistan.",
    tags: "geman gaman gs-05 gs05 wireless earbuds white touch control bluetooth pods"
  },
  {
    id: 9116,
    name: "Geman GS-07 Wireless Earbuds 🤍",
    category: "Earbuds",
    price: 2499,
    img: "geman-gs07-case.jpg",
    gallery: [
      "geman-gs07-case.jpg",
      "geman-gs07-overview.jpg"
    ],
    features: [
      "Textured matte charging case",
      "Clear sound quality",
      "Comfortable in-ear fit",
      "Charging cable included"
    ],
    deliveryInfo: "Available across Pakistan.",
    fit: "cover",
    badge: "New Arrival",
    desc: "Enjoy your music with style! Textured matte charging case with silver-accent wireless earbuds, clear sound quality, and comfortable in-ear fit. Delivery: Available across Pakistan.",
    tags: "geman gaman gs-07 gs07 wireless earbuds white textured leather bluetooth pods"
  },
  {
    id: 9117,
    name: "Geman GS-16 Wireless Earbuds 🖤",
    category: "Earbuds",
    price: 2999,
    img: "geman-gs16-open.jpg",
    gallery: [
      "geman-gs16-open.jpg",
      "geman-gs16-case.jpg",
      "geman-gs16-earbud.jpg"
    ],
    features: [
      "Premium textured black charging case",
      "Stylish black wireless earbuds",
      "Metallic detailing",
      "Comfortable design",
      "Wireless connectivity",
      "Compact charging case"
    ],
    deliveryInfo: "Available across Pakistan.",
    fit: "cover",
    badge: "Premium Black",
    desc: "Enjoy powerful sound with a premium black design! Textured black compact charging case with metallic detailing and comfortable wireless earbuds. Delivery: Available across Pakistan.",
    tags: "geman gs-16 gs16 wireless earbuds black metallic textured leather bluetooth pods"
  },
  {
    id: 9118,
    name: "Geman GS-09 Earbuds",
    category: "Earbuds",
    model: "GS-09",
    color: "Black",
    price: 2899,
    img: "geman-gs09-case.jpg",
    gallery: [
      "geman-gs09-case.jpg",
      "geman-gs09-set.jpg"
    ],
    features: [
      "Model: GS-09",
      "Color: Black",
      "Glossy compact charging case",
      "In-ear comfortable fit",
      "Braided Type-C charging cable included"
    ],
    deliveryInfo: "Available across Pakistan.",
    fit: "cover",
    badge: "GS-09 Black",
    desc: "Geman GS-09 Wireless Earbuds in sleek glossy Black with compact charging case, comfortable in-ear fit, and braided Type-C charging cable included.",
    tags: "geman gs-09 gs09 wireless earbuds black in-ear braided type-c bluetooth pods"
  },
  {
    id: 9119,
    name: "Geman GS-10 Earbuds",
    category: "Earbuds",
    model: "GS-10",
    color: "White",
    price: 2799,
    img: "geman-gs10-set.jpg",
    gallery: [
      "geman-gs10-set.jpg",
      "geman-gs10-earbud.jpg"
    ],
    features: [
      "Model: GS-10",
      "Color: White",
      "Compact glossy white charging case",
      "Lightweight half-in-ear fit",
      "USB-A to Type-C charging cable included"
    ],
    deliveryInfo: "Available across Pakistan.",
    fit: "cover",
    badge: "GS-10 White",
    desc: "Geman GS-10 Wireless Earbuds in clean White with compact charging case, comfortable lightweight fit, and Type-C charging cable included.",
    tags: "geman gs-10 gs10 wireless earbuds white type-c bluetooth pods"
  },

  // Mobile Adapters (5 items)
  { id: 301, name: "20W PD Type-C Wall Adapter", category: "Mobile Adapters", price: 1899, img: "adapter-type-c-20w.svg", fit: "cutout", badge: "Type-C", desc: "Compact 20W Power Delivery Type-C wall adapter with built-in surge and temperature protection.", tags: "mobile adapter type-c pd 20w fast charger wall adapter" },
  { id: 302, name: "18W Quick Charge USB-A Adapter", category: "Mobile Adapters", price: 1499, img: "adapter-usb-a-18w.svg", fit: "cutout", badge: "USB-A", desc: "Reliable 18W USB-A quick charging adapter compatible with everyday USB-A charging leads.", tags: "mobile adapter usb-a 18w quick charge wall charger" },
  { id: 303, name: "33W GaN Fast Charging Adapter", category: "Mobile Adapters", price: 2799, img: "adapter-fast-gan-33w.svg", fit: "cutout", badge: "Fast Charge", desc: "High-efficiency 33W GaN fast charging adapter with Type-C and USB-A ports for rapid power.", tags: "mobile adapter fast charging 33w gan dual port type-c usb-a" },
  { id: 304, name: "Samsung 25W Super Fast Adapter", category: "Mobile Adapters", price: 2499, img: "adapter-samsung-25w.svg", fit: "cutout", badge: "Samsung", desc: "25W USB-C Super Fast Charging adapter tuned for Samsung Galaxy S-series and A-series phones.", tags: "mobile adapter samsung 25w super fast charging type-c galaxy" },
  { id: 305, name: "Universal Dual-Port Mobile Adapter", category: "Mobile Adapters", price: 1999, img: "adapter-universal-dual.svg", fit: "cutout", badge: "Universal", desc: "Universal dual-port travel adapter featuring both Type-C and USB-A outputs for two devices.", tags: "mobile adapter universal dual port type-c usb-a travel charger" },

  // Type-C Charging Leads (3 items — Type-C ONLY)
  { id: 401, name: "USB-A to Type-C Charging Lead (1m)", category: "Type-C Charging Leads", price: 699, img: "lead-usb-a-to-type-c.svg", fit: "cutout", badge: "USB-A to C", desc: "Durable 1-meter USB-A to Type-C charging and data sync lead with reinforced strain relief.", tags: "type-c charging lead cable usb-a to type-c fast charge" },
  { id: 402, name: "Type-C to Type-C PD Lead (1.2m)", category: "Type-C Charging Leads", price: 1099, img: "lead-type-c-to-type-c.svg", fit: "cutout", badge: "Type-C to C", desc: "High-speed 60W Power Delivery Type-C to Type-C charging lead for modern Android and iPhone 15/16.", tags: "type-c charging lead cable type-c to type-c pd fast charge" },
  { id: 403, name: "Braided Fast Charging Type-C Lead", category: "Type-C Charging Leads", price: 1299, img: "lead-fast-type-c-braided.svg", fit: "cutout", badge: "Fast Type-C", desc: "Gold-braided tangle-free fast charging Type-C to Type-C lead built for heavy daily bending.", tags: "type-c charging lead cable fast charging braided type-c" }
];

const products = [...coverProducts, ...audioProducts];

// Clean any legacy removed-category items saved in an old browser cart
let cart = JSON.parse(localStorage.getItem("mobilex-cart") || "[]").filter(item =>
  products.some(p => p.id === item.id)
);

// Accessories Shop state
let activeAudioCategory = "AllAudio";

// Phone Covers Gallery state
let activeBrand = "All";
let activeModel = "All";
let activeStyle = "All";
let activePrice = "All";
let coverSort = "featured";
let coverVisibleLimit = DEFAULT_COVERS_LIMIT;

let modalProductId = null;
let lastOrderMessage = "";

const money = n => "Rs. " + Number(n).toLocaleString("en-PK");

// Cover Gallery Elements
const brandCollectionsEl = document.getElementById("brandCollections");
const brandChipsEl = document.getElementById("brandChips");
const modelStep = document.getElementById("modelStep");
const modelStepLabel = document.getElementById("modelStepLabel");
const modelChipsEl = document.getElementById("modelChips");
const styleStepNum = document.getElementById("styleStepNum");
const priceStepNum = document.getElementById("priceStepNum");
const quickModelSelect = document.getElementById("quickModelSelect");
const resetFinderBtn = document.getElementById("resetFinder");
const selectedFitBanner = document.getElementById("selectedFitBanner");
const selectedFitText = document.getElementById("selectedFitText");
const coverSearchInput = document.getElementById("coverSearchInput");
const coverSortSelect = document.getElementById("coverSortSelect");
const coverResultCount = document.getElementById("coverResultCount");
const coversGrid = document.getElementById("coversGrid");
const coversLoadMoreWrap = document.getElementById("coversLoadMoreWrap");
const loadMoreCoversBtn = document.getElementById("loadMoreCoversBtn");
const showAllCoversBtn = document.getElementById("showAllCoversBtn");

// Accessories Store Elements
const grid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const shopMinPriceInput = document.getElementById("shopMinPrice");
const shopMaxPriceInput = document.getElementById("shopMaxPrice");
const resetShopPriceBtn = document.getElementById("resetShopPrice");

// Cart drawer views
const overlay = document.getElementById("cartOverlay");
const cartView = document.getElementById("cartView");
const orderForm = document.getElementById("orderForm");
const orderConfirm = document.getElementById("orderConfirm");
const formError = document.getElementById("formError");

function showCartView(viewName) {
  cartView.hidden = viewName !== "cart";
  orderForm.hidden = viewName !== "form";
  orderConfirm.hidden = viewName !== "confirm";
  document.getElementById("cartTitle").innerHTML =
    viewName === "form" ? "Order details" :
      viewName === "confirm" ? "Order confirmed" :
        `Your cart <span id="cartItemsLabel">(${cart.reduce((s, i) => s + i.qty, 0)})</span>`;
}

/** Populate the quick-jump model selector with all 9 brands and 37 models. */
function initQuickModelSelect() {
  if (!quickModelSelect) return;
  let html = `<option value="">Quick jump to any model (30 models)...</option>`;
  brandCatalog.forEach(entry => {
    html += `<optgroup label="${entry.brand}">`;
    entry.models.forEach(model => {
      const val = `${entry.brand}||${model}`;
      html += `<option value="${val}">${model}</option>`;
    });
    html += `</optgroup>`;
  });
  quickModelSelect.innerHTML = html;
}

function syncQuickModelSelect() {
  if (!quickModelSelect) return;
  quickModelSelect.value =
    activeBrand !== "All" && activeModel !== "All" ? `${activeBrand}||${activeModel}` : "";
}

// Temporarily visible brands in "Covers tailored to your exact phone."
// Other brand data (Vivo, Xiaomi / Redmi, Oppo) is preserved below for future restoration.
const VISIBLE_BRAND_NAMES = new Set(["Apple iPhone", "Samsung Galaxy", "Infinix", "Tecno"]);

/** Render the active Brand Collection showcase cards (Apple iPhone, Samsung Galaxy, Infinix & Tecno). */
function renderBrandCollections() {
  if (!brandCollectionsEl) return;
  const visibleBrands = brandCatalog.filter(entry => VISIBLE_BRAND_NAMES.has(entry.brand));
  const brandMeta = {
    "Apple iPhone": {
      img: "butterfly-3d-group.jpg",
      badge: "8 models · Rs. 599",
      tagline: "3D Butterfly iPhone Case — Hot Pink, Black, Burgundy & Coffee"
    },
    "Samsung Galaxy": {
      img: "samsung-a18-group.jpg",
      badge: "3 colours · Rs. 599",
      tagline: "Samsung Galaxy A18 — Black, Purple & Maroon"
    },
    "Infinix": {
      img: "infinix-hot-60i-cartoon-group.jpg",
      badge: "3 colours · Rs. 599",
      tagline: "Infinix Hot 60i — Black, Pink & Maroon"
    },
    "Tecno": {
      img: "tecno-spark-40-4g-group.jpg",
      badge: "3 colours · Rs. 599",
      tagline: "Tecno Spark 40 4G — Tom & Jerry 3D Case"
    }
  };
  brandCollectionsEl.innerHTML = visibleBrands.map(entry => {
    const meta = brandMeta[entry.brand] || {};
    const imgSrc = meta.img || entry.flagshipImg;
    const pillText = meta.badge || `${entry.models.length} models`;
    const descText = meta.tagline || entry.tagline;
    return `
      <button class="brand-collection-card" type="button" data-collection-brand="${entry.brand}">
        <div class="brand-collection-thumb">
          <img src="${imgSrc}" alt="${entry.brand} phone covers" loading="lazy">
        </div>
        <div class="brand-collection-meta">
          <div class="brand-collection-top">
            <strong>${entry.brand}</strong>
            <span class="brand-count-pill">${pillText}</span>
          </div>
          <small>${descText}</small>
        </div>
      </button>
    `;
  }).join("");
}

function renderBrandChips() {
  if (!brandChipsEl) return;
  const buttons = [
    `<button class="brand-chip ${activeBrand === "All" ? "active" : ""}" type="button" data-brand="All">All Brands <small>(${coverProducts.length})</small></button>`
  ];
  brandCatalog.forEach(entry => {
    const count = coverProducts.filter(p => p.brand === entry.brand).length;
    buttons.push(
      `<button class="brand-chip ${activeBrand === entry.brand ? "active" : ""}" type="button" data-brand="${entry.brand}">${entry.brand} <small>(${count})</small></button>`
    );
  });
  brandChipsEl.innerHTML = buttons.join("");
}

function renderModelChips() {
  if (!modelStep || !modelChipsEl) return;
  if (activeBrand === "All") {
    modelStep.hidden = true;
    styleStepNum.textContent = "2";
    priceStepNum.textContent = "3";
  } else {
    modelStep.hidden = false;
    styleStepNum.textContent = "3";
    priceStepNum.textContent = "4";
    modelStepLabel.textContent = `Select exact ${activeBrand} model`;
    const entry = brandCatalog.find(b => b.brand === activeBrand);
    const models = entry ? entry.models : [];
    const brandCount = coverProducts.filter(p => p.brand === activeBrand).length;
    modelChipsEl.innerHTML =
      `<button class="model-chip ${activeModel === "All" ? "active" : ""}" type="button" data-model="All">All ${entry ? entry.short : activeBrand} (${brandCount})</button>` +
      models.map(m => {
        const mCount = coverProducts.filter(p => p.brand === activeBrand && p.model === m).length;
        return `<button class="model-chip ${activeModel === m ? "active" : ""}" type="button" data-model="${m}">${m} (${mCount})</button>`;
      }).join("");
  }

  const hasFilter = activeBrand !== "All" || activeModel !== "All" || activeStyle !== "All" || activePrice !== "All" || coverSearchInput.value.trim() !== "" || coverSort !== "featured";
  resetFinderBtn.hidden = !hasFilter;

  if (activeBrand !== "All" || activeStyle !== "All" || activePrice !== "All") {
    selectedFitBanner.hidden = false;
    const parts = [];
    if (activeBrand !== "All") {
      parts.push(activeModel !== "All" ? `${activeBrand} → ${activeModel}` : `All ${activeBrand} models`);
    } else {
      parts.push("All brands");
    }
    if (activeStyle !== "All") parts.push(activeStyle);
    if (activePrice !== "All") {
      const priceLabel = activePrice === "under-1300" ? "Under Rs. 1,300" : activePrice === "1300-1700" ? "Rs. 1,300 – Rs. 1,700" : "Above Rs. 1,700";
      parts.push(priceLabel);
    }
    selectedFitText.textContent = `Showing compatible phone covers: ${parts.join(" · ")}`;
  } else {
    selectedFitBanner.hidden = true;
  }

  syncQuickModelSelect();
}

/** Build a product card for either a model-specific phone cover or an accessory product. */
function renderProductCard(p) {
  const isCover = p.category === "Phone Covers" || p.category === "Mobile Covers";
  const effectivePrice = p.salePrice && Number(p.salePrice) > 0 && Number(p.salePrice) < Number(p.price)
    ? Number(p.salePrice)
    : Number(p.price);
  const hasSale = effectivePrice < Number(p.price);
  const compatMarkup = isCover
    ? `<div class="product-compat-row">${p.brand ? `<span class="compat-brand-pill">${p.brand}</span>` : ""}${p.model ? `<span class="compat-model-pill">${p.model}</span>` : ""}</div>${p.style ? `<p class="product-style-line">${p.style} Cover</p>` : ""}`
    : `<p class="product-category">${p.category}</p>`;

  const hasGallery = Array.isArray(p.gallery) && p.gallery.length > 1;
  const priceLabel = hasGallery ? `PKR ${effectivePrice.toLocaleString("en-PK")}` : money(effectivePrice);
  const actionsMarkup = hasGallery
    ? `<button class="quick-view-btn" type="button" data-preview="${p.id}">View Details</button>
       <button class="bf-card-add" type="button" data-add="${p.id}">Order Now</button>`
    : `<button class="quick-view-btn" type="button" data-preview="${p.id}">Quick View</button>
       <button class="add-button" type="button" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>`;

  return `
    <article class="product-card">
      <div class="product-photo ${p.fit === "cutout" ? "cutout" : ""}" data-preview="${p.id}" role="button" tabindex="0" aria-label="View details for ${p.name}">
        ${p.badge ? `<span class="badge-tag">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${isCover && p.model ? `${p.model} ${p.name}` : p.name}" loading="lazy">
        <span class="zoom-hint" aria-hidden="true">⤢</span>
      </div>
      ${compatMarkup}
      <h3>${p.name}</h3>
      <p class="product-desc">${p.desc || ""}</p>
      <div class="product-bottom">
        <div class="price-group">
          <span class="price">${priceLabel}</span>
          ${hasSale ? `<del class="price-old">${money(p.price)}</del>` : ""}
        </div>
        <div class="card-actions">
          ${actionsMarkup}
        </div>
      </div>
    </article>
  `;
}

function matchesPriceRange(price, rangeKey) {
  if (rangeKey === "All") return true;
  if (rangeKey === "under-1300") return price < 1300;
  if (rangeKey === "1300-1700") return price >= 1300 && price <= 1700;
  if (rangeKey === "above-1700") return price > 1700;
  return true;
}

/** Order unfiltered showcase covers so newly added admin covers, flagship photos, and all brands appear first. */
function getShowcaseOrderedCovers(list) {
  const adminAdded = list.filter(p => p.isAdminAdded || Number(p.id) > 1000000000);
  const builtIn = list.filter(p => !p.isAdminAdded && Number(p.id) <= 1000000000);
  const realPhotos = builtIn.filter(p => p.img.endsWith(".jpg"));
  const rest = builtIn.filter(p => !p.img.endsWith(".jpg"));
  const interleaved = [];
  const byBrand = brandCatalog.map(b => rest.filter(p => p.brand === b.brand));
  const maxLen = Math.max(0, ...byBrand.map(a => a.length));
  for (let i = 0; i < maxLen; i++) {
    byBrand.forEach(arr => {
      if (arr[i]) interleaved.push(arr[i]);
    });
  }
  const knownBrands = new Set(brandCatalog.map(b => b.brand));
  const otherCovers = rest.filter(p => !knownBrands.has(p.brand));
  return [...adminAdded, ...realPhotos, ...interleaved, ...otherCovers];
}

function renderCoversGallery() {
  if (!coversGrid) return;
  const term = coverSearchInput ? coverSearchInput.value.toLowerCase().trim() : "";
  let matched = coverProducts.filter(p => {
    if (activeBrand !== "All" && p.brand !== activeBrand) return false;
    if (activeModel !== "All" && p.model !== activeModel) return false;
    if (activeStyle !== "All" && p.style !== activeStyle) return false;
    if (!matchesPriceRange(p.price, activePrice)) return false;
    if (term && !p.tags.includes(term) && !p.desc.toLowerCase().includes(term)) return false;
    return true;
  });

  if (coverSort === "price-asc") {
    matched = [...matched].sort((a, b) => a.price - b.price);
  } else if (coverSort === "price-desc") {
    matched = [...matched].sort((a, b) => b.price - a.price);
  } else if (activeBrand === "All" && activeStyle === "All" && activePrice === "All" && !term) {
    matched = getShowcaseOrderedCovers(matched);
  }

  const isUnfiltered = activeBrand === "All" && activeModel === "All" && activeStyle === "All" && activePrice === "All" && !term && coverSort === "featured";
  const shown = isUnfiltered ? matched.slice(0, coverVisibleLimit) : matched;

  const summaryParts = [`Showing ${shown.length} of ${matched.length} compatible ${matched.length === 1 ? "cover" : "covers"}`];
  if (activeBrand !== "All") summaryParts.push(`for ${activeModel !== "All" ? activeModel : activeBrand}`);
  if (activeStyle !== "All") summaryParts.push(`· ${activeStyle}`);
  coverResultCount.textContent = summaryParts.join(" ");

  coversGrid.innerHTML = shown.length
    ? shown.map(renderProductCard).join("")
    : `<p class="empty-state">No compatible covers matched those filters. Try clearing one filter or searching another model.</p>`;

  if (isUnfiltered && shown.length < matched.length) {
    coversLoadMoreWrap.hidden = false;
    loadMoreCoversBtn.textContent = `Show 12 more (${shown.length}/${matched.length})`;
    showAllCoversBtn.textContent = `Show all ${matched.length} covers`;
  } else {
    coversLoadMoreWrap.hidden = true;
  }
}

function setAudioCategory(cat) {
  activeAudioCategory = cat;
  document.querySelectorAll("#filters [data-category]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === cat);
  });
  renderAudioProducts();
}

function renderAudioProducts() {
  const term = searchInput.value.toLowerCase().trim();
  const minVal = shopMinPriceInput && shopMinPriceInput.value !== "" ? Number(shopMinPriceInput.value) : null;
  const maxVal = shopMaxPriceInput && shopMaxPriceInput.value !== "" ? Number(shopMaxPriceInput.value) : null;
  const hasPriceFilter = minVal !== null || maxVal !== null;
  if (resetShopPriceBtn) resetShopPriceBtn.hidden = !hasPriceFilter;

  const shown = audioProducts.filter(p => {
    const matchCategory = activeAudioCategory === "AllAudio" || p.category === activeAudioCategory;
    const matchMin = minVal === null || p.price >= minVal;
    const matchMax = maxVal === null || p.price <= maxVal;
    const hay = `${p.name} ${p.category} ${p.desc} ${p.tags}`.toLowerCase();
    return matchCategory && matchMin && matchMax && (!term || hay.includes(term));
  });

  const label = activeAudioCategory === "AllAudio" ? "Earbuds, Mobile Adapters & Type-C Charging Leads" : activeAudioCategory;
  resultCount.textContent = `Showing ${shown.length} ${shown.length === 1 ? "product" : "products"} in ${label}`;

  grid.innerHTML = shown.length
    ? shown.map(renderProductCard).join("")
    : `<p class="empty-state">No products matched your filters. Try adjusting the price range or search term.</p>`;
}

function selectCoverBrand(brand, model = "All") {
  activeBrand = brand;
  activeModel = model;
  coverVisibleLimit = DEFAULT_COVERS_LIMIT;
  renderBrandCollections();
  renderBrandChips();
  renderModelChips();
  renderCoversGallery();
}

function resetCoverFilters() {
  activeBrand = "All";
  activeModel = "All";
  activeStyle = "All";
  activePrice = "All";
  coverSort = "featured";
  if (coverSearchInput) coverSearchInput.value = "";
  if (coverSortSelect) coverSortSelect.value = "featured";
  coverVisibleLimit = DEFAULT_COVERS_LIMIT;
  document.querySelectorAll("#styleChips .chip").forEach(c => c.classList.toggle("active", c.dataset.style === "All"));
  document.querySelectorAll("#priceChips .chip").forEach(c => c.classList.toggle("active", c.dataset.price === "All"));
  renderBrandCollections();
  renderBrandChips();
  renderModelChips();
  renderCoversGallery();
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
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = cart.length > 0 ? DELIVERY_CHARGE : 0;
  const finalTotal = subtotal + delivery;
  return { subtotal, delivery, finalTotal };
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
  const { subtotal, delivery, finalTotal } = cartTotals();

  document.getElementById("cartCount").textContent = count;
  const labelEl = document.getElementById("cartItemsLabel");
  if (labelEl) labelEl.textContent = `(${count})`;
  document.getElementById("cartSubtotal").textContent = money(subtotal);
  const cartDeliveryEl = document.getElementById("cartDelivery");
  if (cartDeliveryEl) cartDeliveryEl.textContent = money(delivery);
  const cartFinalEl = document.getElementById("cartFinalTotal");
  if (cartFinalEl) cartFinalEl.textContent = money(finalTotal);

  const orderSubtotalEl = document.getElementById("orderSubtotal");
  if (orderSubtotalEl) orderSubtotalEl.textContent = money(subtotal);
  const orderDeliveryEl = document.getElementById("orderDelivery");
  if (orderDeliveryEl) orderDeliveryEl.textContent = money(delivery);
  document.getElementById("orderTotal").textContent = money(finalTotal);

  const citySelectEl = document.getElementById("custCity");
  const orderCityDisplayEl = document.getElementById("orderCityDisplay");
  if (orderCityDisplayEl) {
    orderCityDisplayEl.textContent = citySelectEl && citySelectEl.value ? citySelectEl.value : "Select city";
  }

  document.getElementById("cartItems").innerHTML = cart.length ? cart.map((item, idx) => {
    const { img: thumbImg, fit: thumbFit } = resolveCartMedia(item);
    return `
    <div class="cart-item">
      ${thumbImg ? `<img class="cart-thumb ${thumbFit === "cutout" ? "cutout" : ""}" src="${thumbImg}" alt="">` : ""}
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        ${item.model ? `<span class="cart-item-meta">${item.model}</span>` : ""}
        <small>${money(item.price)} × ${item.qty}</small>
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
const modalCompatWrap = document.getElementById("modalCompatWrap");
const modalBrandText = document.getElementById("modalBrandText");
const modalModelText = document.getElementById("modalModelText");
const modalStyleText = document.getElementById("modalStyleText");

function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  modalProductId = p.id;
  modalImage.src = p.img;
  modalImage.alt = p.category === "Phone Covers" ? `${p.model} ${p.name}` : p.name;
  modalImageWrap.classList.toggle("cutout", p.fit === "cutout");

  const gallery = Array.isArray(p.gallery) && p.gallery.length > 1 ? p.gallery : null;
  modalImageWrap.classList.toggle("has-gallery", Boolean(gallery));
  const modalThumbsEl = document.getElementById("modalThumbs");
  if (modalThumbsEl) {
    if (gallery) {
      modalThumbsEl.hidden = false;
      modalThumbsEl.innerHTML = gallery.map((src, idx) => `
        <button type="button" class="modal-thumb ${idx === 0 ? "active" : ""}" data-modal-src="${src}" aria-label="View image ${idx + 1} of ${p.name}">
          <img src="${src}" alt="${p.name} angle ${idx + 1}">
        </button>
      `).join("");
    } else {
      modalThumbsEl.hidden = true;
      modalThumbsEl.innerHTML = "";
    }
  }

  const modalFeaturesEl = document.getElementById("modalFeatures");
  if (modalFeaturesEl) {
    if (Array.isArray(p.features) && p.features.length) {
      modalFeaturesEl.hidden = false;
      modalFeaturesEl.innerHTML = p.features.map(f => `<li>${f}</li>`).join("");
    } else {
      modalFeaturesEl.hidden = true;
      modalFeaturesEl.innerHTML = "";
    }
  }

  const modalDeliveryEl = document.getElementById("modalDelivery");
  if (modalDeliveryEl) {
    if (p.deliveryInfo) {
      modalDeliveryEl.hidden = false;
      modalDeliveryEl.textContent = `Delivery: ${p.deliveryInfo}`;
    } else {
      modalDeliveryEl.hidden = true;
      modalDeliveryEl.textContent = "";
    }
  }

  document.getElementById("modalCategory").textContent = `${p.category}${p.style ? ` · ${p.style}` : ""}`;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = gallery ? "Enjoy your music with style!" : p.desc;
  document.getElementById("modalPrice").textContent = gallery ? `PKR ${Number(p.price).toLocaleString("en-PK")}` : money(p.price);

  if (p.category === "Phone Covers") {
    modalCompatWrap.hidden = false;
    modalBrandText.textContent = p.brand;
    modalModelText.textContent = p.model;
    modalStyleText.textContent = p.style;
  } else {
    modalCompatWrap.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

const modalThumbsWrap = document.getElementById("modalThumbs");
if (modalThumbsWrap) {
  modalThumbsWrap.addEventListener("click", e => {
    const thumb = e.target.closest("[data-modal-src]");
    if (!thumb) return;
    modalImage.src = thumb.dataset.modalSrc;
    modalThumbsWrap.querySelectorAll(".modal-thumb").forEach(btn => {
      btn.classList.toggle("active", btn === thumb);
    });
  });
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
  const model = p.category === "Phone Covers" ? `${p.brand} — ${p.model}` : "";
  addToCart(p, model);
  closeModal();
});

/** Shared click/keyboard handler for Add to Cart and Quick View across both product grids. */
function bindProductGridEvents(containerEl) {
  containerEl.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const p = products.find(x => x.id === Number(addBtn.dataset.add));
      if (!p) return;
      const model = p.category === "Phone Covers" ? `${p.brand} — ${p.model}` : "";
      addToCart(p, model);
      return;
    }
    const preview = e.target.closest("[data-preview]");
    if (preview) openModal(Number(preview.dataset.preview));
  });

  containerEl.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const preview = e.target.closest("[data-preview]");
    if (preview && preview.tagName !== "BUTTON") {
      e.preventDefault();
      openModal(Number(preview.dataset.preview));
    }
  });
}

if (coversGrid) bindProductGridEvents(coversGrid);
bindProductGridEvents(grid);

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

// Brand Collections click — jump straight to the matching featured product section
if (brandCollectionsEl) {
  brandCollectionsEl.addEventListener("click", e => {
    const card = e.target.closest("[data-collection-brand]");
    if (!card) return;
    const brand = card.dataset.collectionBrand;
    if (brand === "Apple iPhone") {
      const el = document.getElementById("butterfly-cases");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (brand === "Infinix") {
      const el = document.getElementById("infinix-hot-60i");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (brand === "Tecno") {
      const el = document.getElementById("tecno-spark-40-4g");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (brand === "Samsung Galaxy") {
      const el = document.getElementById("samsung-galaxy-a18");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  });
}

// Cover Finder: Brand, Exact Model, Style, Price, Quick Model, Sort, Search
if (brandChipsEl) {
  brandChipsEl.addEventListener("click", e => {
    const chip = e.target.closest("[data-brand]");
    if (chip) selectCoverBrand(chip.dataset.brand);
  });
}

if (modelChipsEl) {
  modelChipsEl.addEventListener("click", e => {
    const chip = e.target.closest("[data-model]");
    if (!chip) return;
    activeModel = chip.dataset.model;
    renderModelChips();
    renderCoversGallery();
  });
}

if (quickModelSelect) {
  quickModelSelect.addEventListener("change", () => {
    const val = quickModelSelect.value;
    if (!val) {
      selectCoverBrand("All");
      return;
    }
    const [brand, model] = val.split("||");
    selectCoverBrand(brand, model);
  });
}

const styleChipsEl = document.getElementById("styleChips");
if (styleChipsEl) {
  styleChipsEl.addEventListener("click", e => {
    const chip = e.target.closest("[data-style]");
    if (!chip) return;
    activeStyle = chip.dataset.style;
    document.querySelectorAll("#styleChips .chip").forEach(c => c.classList.toggle("active", c === chip));
    renderModelChips();
    renderCoversGallery();
  });
}

const priceChipsEl = document.getElementById("priceChips");
if (priceChipsEl) {
  priceChipsEl.addEventListener("click", e => {
    const chip = e.target.closest("[data-price]");
    if (!chip) return;
    activePrice = chip.dataset.price;
    document.querySelectorAll("#priceChips .chip").forEach(c => c.classList.toggle("active", c === chip));
    renderModelChips();
    renderCoversGallery();
  });
}

if (coverSortSelect) {
  coverSortSelect.addEventListener("change", () => {
    coverSort = coverSortSelect.value;
    renderModelChips();
    renderCoversGallery();
  });
}

if (coverSearchInput) {
  coverSearchInput.addEventListener("input", () => {
    renderModelChips();
    renderCoversGallery();
  });
}

if (resetFinderBtn) resetFinderBtn.addEventListener("click", resetCoverFilters);

if (loadMoreCoversBtn) {
  loadMoreCoversBtn.addEventListener("click", () => {
    coverVisibleLimit += 12;
    renderCoversGallery();
  });
}

if (showAllCoversBtn) {
  showAllCoversBtn.addEventListener("click", () => {
    coverVisibleLimit = coverProducts.length;
    renderCoversGallery();
  });
}

// Earbuds, Adapters & Type-C Leads Filters & Search
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("[data-category]");
  if (btn) setAudioCategory(btn.dataset.category);
});

searchInput.addEventListener("input", renderAudioProducts);

const shopPriceChipsEl = document.getElementById("shopPriceChips");
if (shopPriceChipsEl) {
  shopPriceChipsEl.addEventListener("click", e => {
    const chip = e.target.closest("[data-shop-price]");
    if (!chip) return;
    shopPriceChipsEl.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
    const range = chip.dataset.shopPrice;
    if (range === "All") {
      if (shopMinPriceInput) shopMinPriceInput.value = "";
      if (shopMaxPriceInput) shopMaxPriceInput.value = "";
    } else {
      const [lo, hi] = range.split("-");
      if (shopMinPriceInput) shopMinPriceInput.value = lo;
      if (shopMaxPriceInput) shopMaxPriceInput.value = Number(hi) >= 999999 ? "" : hi;
    }
    renderAudioProducts();
  });
}

[shopMinPriceInput, shopMaxPriceInput].forEach(inp => {
  if (!inp) return;
  inp.addEventListener("input", () => {
    if (shopPriceChipsEl) {
      shopPriceChipsEl.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.shopPrice === "All" && !shopMinPriceInput.value && !shopMaxPriceInput.value));
    }
    renderAudioProducts();
  });
});

if (resetShopPriceBtn) {
  resetShopPriceBtn.addEventListener("click", () => {
    if (shopMinPriceInput) shopMinPriceInput.value = "";
    if (shopMaxPriceInput) shopMaxPriceInput.value = "";
    if (shopPriceChipsEl) {
      shopPriceChipsEl.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.shopPrice === "All"));
    }
    renderAudioProducts();
  });
}

document.querySelectorAll("[data-jump-category]").forEach(el => {
  el.addEventListener("click", () => {
    const cat = el.dataset.jumpCategory;
    if (cat === "Phone Covers") {
      const targetEl = document.getElementById("butterfly-cases");
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    } else {
      setAudioCategory(cat);
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
  });
});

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

const custCityEl = document.getElementById("custCity");
if (custCityEl) {
  custCityEl.addEventListener("change", () => {
    const orderCityDisplayEl = document.getElementById("orderCityDisplay");
    if (orderCityDisplayEl) {
      orderCityDisplayEl.textContent = custCityEl.value || "Select city";
    }
  });
}

// Submit Order Form → Save Order + Automatically Notify Owner via Meta WhatsApp Business Cloud API
orderForm.addEventListener("submit", async e => {
  e.preventDefault();
  if (!cart.length) {
    formError.textContent = "Your cart is empty.";
    formError.hidden = false;
    return;
  }

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const area = document.getElementById("custArea").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const note = document.getElementById("custNote").value.trim();

  if (!name || !phone || !email || !city || !area || !address) {
    formError.textContent = "Please fill in your name, mobile number, email, city, area/sector, and complete house address.";
    formError.hidden = false;
    return;
  }
  if (!SUPPORTED_CITIES.includes(city)) {
    formError.textContent = "Delivery is currently limited to Islamabad and Rawalpindi only.";
    formError.hidden = false;
    return;
  }
  formError.hidden = true;

  const submitBtn = document.getElementById("submitOrderBtn");
  const prevBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Confirming order...";
  }

  const orderId = "MXK-" + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" });
  const { subtotal, delivery, finalTotal } = cartTotals();
  const itemsSnapshot = cart.map(x => ({ ...x }));
  const itemLines = itemsSnapshot.map(x => {
    const lines = [x.name];
    if (x.model) lines.push(`Model: ${x.model}`);
    lines.push(`Qty: ${x.qty}`);
    lines.push(`Price: ${money(x.price)} (Subtotal: ${money(x.price * x.qty)})`);
    return lines.join("\n");
  }).join("\n\n");

  const orderRecord = {
    orderId,
    orderDate,
    paymentMethod: "Cash on Delivery",
    createdAt: new Date().toISOString(),
    customer: { name, phone, email, city, area, address, note },
    items: itemsSnapshot,
    subtotal,
    deliveryCharge: delivery,
    total: finalTotal,
    notificationStatus: "pending"
  };

  let notificationResult = { ok: false, status: "offline", emailStatus: "offline", whatsappStatus: "offline", error: "Notification endpoint unavailable" };
  try {
    const res = await fetch("/api/order-notification", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderRecord)
    });
    const data = await res.json().catch(() => ({}));
    notificationResult = {
      ok: res.ok && Boolean(data.ok),
      status: data.status || (res.ok ? "sent" : "failed"),
      emailStatus: data.emailStatus || "failed",
      whatsappStatus: data.whatsappStatus || (data.status === "sent" ? "sent" : "failed"),
      error: data.error || data.emailError || ""
    };
  } catch (err) {
    notificationResult = { ok: false, status: "offline", emailStatus: "offline", whatsappStatus: "offline", error: err?.message || "Network error" };
  }

  orderRecord.notificationStatus = notificationResult.status;
  orderRecord.emailStatus = notificationResult.emailStatus;

  const savedOrders = JSON.parse(localStorage.getItem("mobilex-orders") || "[]");
  savedOrders.push(orderRecord);
  localStorage.setItem("mobilex-orders", JSON.stringify(savedOrders));

  lastOrderMessage =
    `NEW ORDER - MOBILEX K&K

Order ID: ${orderId}
Customer: ${name}
Phone: ${phone}
City: ${city}
Area / Sector: ${area}
Address: ${address}${note ? `\nInstructions: ${note}` : ""}

Products:
${itemLines}

Subtotal: ${money(subtotal)}
Delivery Charges (${city}): ${money(delivery)}
Final Payable Amount: ${money(finalTotal)}
Payment Method: Cash on Delivery

NEW ORDER RECEIVED.`;

  document.getElementById("confirmOrderId").textContent = orderId;
  document.getElementById("confirmSummary").textContent = lastOrderMessage;

  const confirmTitleEl = document.getElementById("confirmTitle");
  const confirmSubEl = document.getElementById("confirmSub");
  const emailSent = notificationResult.emailStatus === "sent" || notificationResult.emailStatus === "duplicate_skipped";
  const waSent = notificationResult.whatsappStatus === "sent" || notificationResult.whatsappStatus === "duplicate_skipped";

  if (emailSent || waSent) {
    if (confirmTitleEl) confirmTitleEl.textContent = "Order Confirmed!";
    const channels = [];
    if (emailSent) channels.push("order email sent to MobileX K&K");
    if (waSent) channels.push(`WhatsApp sent to +${OWNER_WA}`);
    if (confirmSubEl) {
      confirmSubEl.textContent = `Your order has been saved (${channels.join(" & ")}).${!waSent ? ` You can also tap Send via WhatsApp (+${OWNER_WA}) below.` : ""}`;
    }
    toast(`Order ${orderId} confirmed!`);
  } else {
    if (confirmTitleEl) confirmTitleEl.textContent = "Order Saved";
    if (confirmSubEl) {
      confirmSubEl.textContent = `Your order is saved, but automatic email/WhatsApp delivery could not be confirmed (${notificationResult.error || "API not configured"}). Please tap Send via WhatsApp (+${OWNER_WA}) or Send Order SMS below.`;
    }
    toast(`Order ${orderId} saved (notification pending)`);
  }

  const encMsg = encodeURIComponent(lastOrderMessage);
  document.getElementById("sendSmsBtn").href = `sms:${OWNER_PHONE}?body=${encMsg}`;
  document.getElementById("sendWaBtn").href = `https://wa.me/${OWNER_WA}?text=${encMsg}`;
  document.getElementById("sendEmailBtn").href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`MobileX K&K Order ${orderId}`)}&body=${encMsg}`;

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = prevBtnText || "Confirm Order ✓";
  }

  cart = [];
  saveCart();
  orderForm.reset();
  showCartView("confirm");
});

document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  if (!lastOrderMessage) return;
  try {
    await navigator.clipboard.writeText(lastOrderMessage);
    toast("Order message copied! Paste and send to 0317 0501579");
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
initQuickModelSelect();
renderBrandCollections();
renderBrandChips();
renderModelChips();
renderCoversGallery();
renderAudioProducts();

/** Sync admin-managed products, categories, and homepage content from /api/store-config. */
async function syncStoreConfig() {
  try {
    const res = await fetch("/api/store-config", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json().catch(() => null);
    if (!data || !data.ok) return;

    const deletedIds = new Set((data.products?.deleted || []).map(Number));
    const updatedMap = data.products?.updated || {};
    const addedList = Array.isArray(data.products?.added) ? data.products.added : [];

    // Apply updates & deletions to coverProducts and audioProducts
    const applyOverrides = arr => {
      const next = [];
      for (const item of arr) {
        if (deletedIds.has(item.id)) continue;
        const ov = updatedMap[item.id] ? { ...item, ...updatedMap[item.id] } : item;
        if (ov.available === false) continue;
        next.push(ov);
      }
      return next;
    };

    const nextCovers = applyOverrides(coverProducts);
    const nextAudio = applyOverrides(audioProducts);

    for (const item of addedList) {
      if (item.available === false || item.status === "inactive") continue;
      if (item.category === "Phone Covers" || item.category === "Mobile Covers") nextCovers.unshift(item);
      else nextAudio.unshift(item);
    }

    coverProducts.length = 0;
    coverProducts.push(...nextCovers);
    audioProducts.length = 0;
    audioProducts.push(...nextAudio);
    products.length = 0;
    products.push(...coverProducts, ...audioProducts);

    // Sync custom categories into #categories & #filters
    const addedCats = Array.isArray(data.categories?.added) ? data.categories.added : [];
    const deletedCats = new Set(data.categories?.deleted || []);
    const updatedCats = data.categories?.updated || {};

    const catGrid = document.querySelector(".category-cards");
    const filterWrap = document.getElementById("filters");
    if (catGrid) {
      catGrid.querySelectorAll("[data-jump-category]").forEach(btn => {
        const key = btn.dataset.jumpCategory;
        if (deletedCats.has(key)) {
          btn.remove();
          return;
        }
        const ov = updatedCats[key];
        if (ov) {
          const img = btn.querySelector("img");
          const strong = btn.querySelector("strong");
          const small = btn.querySelector("small");
          if (ov.img && img) img.src = ov.img;
          if (ov.name && strong) strong.textContent = ov.name;
          if (ov.desc && small) small.textContent = ov.desc;
        }
      });

      for (const c of addedCats) {
        if (deletedCats.has(c.name) || deletedCats.has(c.id)) continue;
        if (!catGrid.querySelector(`[data-jump-category="${c.name}"]`)) {
          const btn = document.createElement("button");
          btn.className = "cat-card";
          btn.type = "button";
          btn.dataset.jumpCategory = c.name;
          btn.innerHTML = `<img src="${c.img || "earbuds-anc.jpg"}" alt="${c.name}"><div><strong>${c.name}</strong><small>${c.desc || "Explore collection"}</small></div>`;
          btn.addEventListener("click", () => {
            setAudioCategory(c.name);
            document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
          });
          catGrid.appendChild(btn);
        }
        if (filterWrap && !filterWrap.querySelector(`[data-category="${c.name}"]`)) {
          const fbtn = document.createElement("button");
          fbtn.className = "filter";
          fbtn.dataset.category = c.name;
          fbtn.textContent = c.name;
          filterWrap.insertBefore(fbtn, filterWrap.lastElementChild);
        }
      }
    }

    // Apply homepage text/banner overrides if set in Admin
    const hp = data.homepage || {};
    if (hp.heroTitle) {
      const h1 = document.querySelector(".hero-copy h1");
      if (h1) h1.textContent = hp.heroTitle;
    }
    if (hp.heroDescription) {
      const desc = document.querySelector(".hero-description");
      if (desc) desc.textContent = hp.heroDescription;
    }
    if (hp.heroImage) {
      const heroImg = document.querySelector(".hero-photo-frame img");
      if (heroImg) heroImg.src = hp.heroImage;
    }
    if (hp.bannerTitle) {
      const bh2 = document.querySelector(".feature-banner h2");
      if (bh2) bh2.textContent = hp.bannerTitle;
    }
    if (hp.bannerDescription) {
      const bp = document.querySelector(".feature-banner .banner-copy p:not(.eyebrow)");
      if (bp) bp.textContent = hp.bannerDescription;
    }
    if (hp.bannerImage) {
      const bImg = document.querySelector(".banner-photo img");
      if (bImg) bImg.src = hp.bannerImage;
    }

    renderBrandCollections();
    renderBrandChips();
    renderModelChips();
    renderCoversGallery();
    renderAudioProducts();
  } catch {
    // Storefront works normally with built-in catalog if config API is unreachable
  }
}

syncStoreConfig();

// =======================================
// 3D Butterfly iPhone Cases Collection
// (Frontend-only addition — uses existing cart & Quick View modal)
// =======================================
(function initButterflyCollection() {
  const BUTTERFLY_MODELS = [
    "iPhone 11",
    "iPhone 12",
    "iPhone 13",
    "iPhone 13 Pro Max",
    "iPhone 14",
    "iPhone 14 Pro Max",
    "iPhone 15",
    "iPhone 15 Pro Max"
  ];

  const BUTTERFLY_CASES = [
    {
      id: 9101,
      name: "3D Butterfly iPhone Case — Hot Pink",
      colorName: "Hot Pink",
      hex: "#e93c74",
      category: "Phone Covers",
      brand: "Apple iPhone",
      model: BUTTERFLY_MODELS.join(", "),
      style: "3D Printed",
      price: 599,
      img: "butterfly-3d-hot-pink.jpg",
      fit: "cover",
      desc: "Bright hot pink matte silicone case with raised 3D floral butterfly accent, white outline frame, and protective raised camera ring. Compatible with iPhone 11, 12, 13, 13 Pro Max, 14, 14 Pro Max, 15, and 15 Pro Max."
    },
    {
      id: 9102,
      name: "3D Butterfly iPhone Case — Black",
      colorName: "Black",
      hex: "#1c1c1e",
      category: "Phone Covers",
      brand: "Apple iPhone",
      model: BUTTERFLY_MODELS.join(", "),
      style: "3D Printed",
      price: 599,
      img: "butterfly-3d-black.jpg",
      fit: "cover",
      desc: "Classic black matte silicone case with raised 3D floral butterfly accent, white outline frame, and protective raised camera ring. Compatible with iPhone 11, 12, 13, 13 Pro Max, 14, 14 Pro Max, 15, and 15 Pro Max."
    },
    {
      id: 9103,
      name: "3D Butterfly iPhone Case — Burgundy",
      colorName: "Burgundy",
      hex: "#6d2538",
      category: "Phone Covers",
      brand: "Apple iPhone",
      model: BUTTERFLY_MODELS.join(", "),
      style: "3D Printed",
      price: 599,
      img: "butterfly-3d-burgundy.jpg",
      fit: "cover",
      desc: "Deep burgundy wine matte silicone case with raised 3D floral butterfly accent, pink outline frame, and protective raised camera ring. Compatible with iPhone 11, 12, 13, 13 Pro Max, 14, 14 Pro Max, 15, and 15 Pro Max."
    },
    {
      id: 9104,
      name: "3D Butterfly iPhone Case — Dark Brown / Coffee",
      colorName: "Dark Brown / Coffee",
      hex: "#5a4d42",
      category: "Phone Covers",
      brand: "Apple iPhone",
      model: BUTTERFLY_MODELS.join(", "),
      style: "3D Printed",
      price: 599,
      img: "butterfly-3d-coffee.jpg",
      fit: "cover",
      desc: "Dark brown coffee matte silicone case with raised 3D floral butterfly accent, white outline frame, and protective raised camera ring. Compatible with iPhone 11, 12, 13, 13 Pro Max, 14, 14 Pro Max, 15, and 15 Pro Max."
    }
  ];

  // Register in existing products array so cart thumbnails & Quick View modal work seamlessly
  BUTTERFLY_CASES.forEach(item => {
    if (!products.some(p => p.id === item.id)) {
      products.push(item);
    }
  });

  const mainImage = document.getElementById("butterflyMainImage");
  const selectedTitle = document.getElementById("butterflySelectedTitle");
  const selectedColorName = document.getElementById("butterflySelectedColorName");
  const selectedModelName = document.getElementById("butterflySelectedModelName");
  const swatchesWrap = document.getElementById("butterflySwatches");
  const thumbsWrap = document.getElementById("butterflyThumbs");
  const modelsWrap = document.getElementById("butterflyModelPills");
  const addBtn = document.getElementById("butterflyAddToCartBtn");
  const bfGrid = document.getElementById("butterflyGrid");
  if (!bfGrid || !mainImage) return;

  let activeCaseId = 9101;
  let activeModel = "iPhone 13 Pro Max";

  function selectButterflyColor(id, showImage = true) {
    const item = BUTTERFLY_CASES.find(c => c.id === Number(id));
    if (!item) return;
    activeCaseId = item.id;
    if (showImage) {
      mainImage.src = item.img;
      mainImage.alt = item.name;
    }
    if (selectedTitle) selectedTitle.textContent = `3D Butterfly iPhone Case — ${item.colorName}`;
    if (selectedColorName) selectedColorName.textContent = item.colorName;
    if (swatchesWrap) {
      swatchesWrap.querySelectorAll(".bf-swatch").forEach(btn => {
        const isActive = Number(btn.dataset.bfColor) === item.id;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }
    if (thumbsWrap) {
      thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(btn => {
        btn.classList.toggle("active", showImage && Number(btn.dataset.bfView) === item.id);
      });
    }
  }

  function selectButterflyModel(model) {
    activeModel = model;
    if (selectedModelName) selectedModelName.textContent = model;
    if (modelsWrap) {
      modelsWrap.querySelectorAll(".bf-model").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.bfModel === model);
      });
    }
  }

  if (swatchesWrap) {
    swatchesWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-bf-color]");
      if (!btn) return;
      selectButterflyColor(btn.dataset.bfColor, true);
    });
  }

  if (thumbsWrap) {
    thumbsWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-bf-view]");
      if (!btn) return;
      const view = btn.dataset.bfView;
      if (view === "group") {
        mainImage.src = "butterfly-3d-group.jpg";
        mainImage.alt = "3D Butterfly iPhone Cases in Hot Pink, Black, Burgundy, and Dark Brown / Coffee";
        thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(t => {
          t.classList.toggle("active", t.dataset.bfView === "group");
        });
        return;
      }
      selectButterflyColor(view, true);
    });
  }

  if (modelsWrap) {
    modelsWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-bf-model]");
      if (!btn) return;
      selectButterflyModel(btn.dataset.bfModel);
    });
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const item = BUTTERFLY_CASES.find(c => c.id === activeCaseId);
      if (!item) return;
      addToCart(item, `Apple iPhone — ${activeModel} (${item.colorName})`);
    });
  }

  const modelOptionsHtml = BUTTERFLY_MODELS.map(
    m => `<option value="${m}"${m === activeModel ? " selected" : ""}>${m}</option>`
  ).join("");

  bfGrid.innerHTML = BUTTERFLY_CASES.map(item => `
    <article class="bf-card" data-bf-card="${item.id}">
      <div class="bf-card-media" data-bf-preview="${item.id}" role="button" tabindex="0" aria-label="Quick view ${item.name}">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="bf-card-badge">
          <span class="bf-dot" style="background:${item.hex};width:10px;height:10px;border-color:rgba(255,255,255,0.6)"></span>
          ${item.colorName}
        </span>
      </div>
      <div class="bf-card-body">
        <h4>3D Butterfly iPhone Case</h4>
        <div class="bf-card-color-row">
          <span class="butterfly-label"><strong>${item.colorName}</strong></span>
          <span class="bf-card-price">${money(item.price)}</span>
        </div>
        <select class="bf-card-select" data-bf-select="${item.id}" aria-label="Select iPhone model for ${item.colorName} case">
          ${modelOptionsHtml}
        </select>
        <div class="bf-card-actions">
          <button type="button" class="bf-card-quick" data-bf-preview="${item.id}">Quick View</button>
          <button type="button" class="bf-card-add" data-bf-add="${item.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  bfGrid.addEventListener("click", e => {
    const addCardBtn = e.target.closest("[data-bf-add]");
    if (addCardBtn) {
      const id = Number(addCardBtn.dataset.bfAdd);
      const item = BUTTERFLY_CASES.find(c => c.id === id);
      if (!item) return;
      const selectEl = bfGrid.querySelector(`[data-bf-select="${id}"]`);
      const model = selectEl ? selectEl.value : activeModel;
      addToCart(item, `Apple iPhone — ${model} (${item.colorName})`);
      return;
    }
    const previewEl = e.target.closest("[data-bf-preview]");
    if (previewEl) {
      const id = Number(previewEl.dataset.bfPreview);
      selectButterflyColor(id, true);
      openModal(id);
    }
  });

  bfGrid.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const previewEl = e.target.closest("[data-bf-preview]");
    if (previewEl && previewEl.tagName !== "BUTTON") {
      e.preventDefault();
      openModal(Number(previewEl.dataset.bfPreview));
    }
  });
})();

// =======================================
// Infinix Hot 60i Interactive Colour Selector
// (Frontend-only addition — uses existing cart & catalog IDs 9106–9108)
// =======================================
(function initInfinixHot60iShowcase() {
  const HOT60I_COLORS = [
    { id: 9106, colorName: "Black", img: "infinix-hot-60i-black.jpg" },
    { id: 9107, colorName: "Pink", img: "infinix-hot-60i-pink.jpg" },
    { id: 9108, colorName: "Maroon", img: "infinix-hot-60i-maroon.jpg" }
  ];

  const mainImage = document.getElementById("hot60iMainImage");
  const selectedTitle = document.getElementById("hot60iSelectedTitle");
  const selectedColorName = document.getElementById("hot60iSelectedColorName");
  const swatchesWrap = document.getElementById("hot60iSwatches");
  const thumbsWrap = document.getElementById("hot60iThumbs");
  const addBtn = document.getElementById("hot60iAddToCartBtn");
  if (!mainImage || !addBtn) return;

  let activeColorId = 9106;

  function selectHot60iColor(id, showImage = true) {
    const color = HOT60I_COLORS.find(c => c.id === Number(id));
    if (!color) return;
    activeColorId = color.id;
    if (showImage) {
      mainImage.src = color.img;
      mainImage.alt = `Infinix Hot 60i — ${color.colorName}`;
    }
    if (selectedTitle) selectedTitle.textContent = `Infinix Hot 60i — ${color.colorName}`;
    if (selectedColorName) selectedColorName.textContent = color.colorName;
    if (swatchesWrap) {
      swatchesWrap.querySelectorAll(".bf-swatch").forEach(btn => {
        const isActive = Number(btn.dataset.hot60iColor) === color.id;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }
    if (thumbsWrap) {
      thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(btn => {
        btn.classList.toggle("active", showImage && Number(btn.dataset.hot60iView) === color.id);
      });
    }
  }

  if (swatchesWrap) {
    swatchesWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-hot60i-color]");
      if (!btn) return;
      selectHot60iColor(btn.dataset.hot60iColor, true);
    });
  }

  if (thumbsWrap) {
    thumbsWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-hot60i-view]");
      if (!btn) return;
      const view = btn.dataset.hot60iView;
      if (view === "group") {
        mainImage.src = "infinix-hot-60i-cartoon-group.jpg";
        mainImage.alt = "Infinix Hot 60i cartoon phone cases in Black, Pink, and Maroon";
        thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(t => {
          t.classList.toggle("active", t.dataset.hot60iView === "group");
        });
        return;
      }
      selectHot60iColor(view, true);
    });
  }

  addBtn.addEventListener("click", () => {
    const color = HOT60I_COLORS.find(c => c.id === activeColorId);
    const product = products.find(p => p.id === activeColorId);
    if (!color || !product) return;
    addToCart(product, `Infinix — Infinix Hot 60i (${color.colorName})`);
  });
})();

// =======================================
// Tecno Spark 40 4G Tom & Jerry 3D Case Showcase
// (Frontend-only addition — uses existing cart, Quick View & catalog IDs 9109–9111)
// =======================================
(function initTecnoSpark40Showcase() {
  const SPARK40_CASES = [
    {
      id: 9109,
      name: "Tecno Spark 40 4G – Tom & Jerry 3D Case (Black)",
      colorName: "Black",
      category: "Phone Covers",
      brand: "Tecno",
      model: "Tecno Spark 40 4G",
      style: "Cute Cartoon",
      price: 599,
      img: "tecno-spark-40-4g-black.jpg",
      fit: "cover",
      badge: "Black",
      desc: "Premium soft silicone protective phone cover featuring raised 3D Tom & Jerry cartoon characters, stylish detailing and protective camera cutouts, specially designed for Tecno Spark 40 4G."
    },
    {
      id: 9110,
      name: "Tecno Spark 40 4G – Tom & Jerry 3D Case (Pink)",
      colorName: "Pink",
      category: "Phone Covers",
      brand: "Tecno",
      model: "Tecno Spark 40 4G",
      style: "Cute Cartoon",
      price: 599,
      img: "tecno-spark-40-4g-pink.jpg",
      fit: "cover",
      badge: "Pink",
      desc: "Premium soft silicone protective phone cover featuring raised 3D Tom & Jerry cartoon characters, stylish detailing and protective camera cutouts, specially designed for Tecno Spark 40 4G."
    },
    {
      id: 9111,
      name: "Tecno Spark 40 4G – Tom & Jerry 3D Case (Brown / Coffee)",
      colorName: "Brown / Coffee",
      category: "Phone Covers",
      brand: "Tecno",
      model: "Tecno Spark 40 4G",
      style: "Cute Cartoon",
      price: 599,
      img: "tecno-spark-40-4g-coffee.jpg",
      fit: "cover",
      badge: "Brown / Coffee",
      desc: "Premium soft silicone protective phone cover featuring raised 3D Tom & Jerry cartoon characters, stylish detailing and protective camera cutouts, specially designed for Tecno Spark 40 4G."
    }
  ];

  SPARK40_CASES.forEach(item => {
    if (!products.some(p => p.id === item.id)) {
      products.push(item);
    }
  });

  const mainImage = document.getElementById("spark40MainImage");
  const selectedTitle = document.getElementById("spark40SelectedTitle");
  const selectedColorName = document.getElementById("spark40SelectedColorName");
  const swatchesWrap = document.getElementById("spark40Swatches");
  const thumbsWrap = document.getElementById("spark40Thumbs");
  const quickViewBtn = document.getElementById("spark40QuickViewBtn");
  const addBtn = document.getElementById("spark40AddToCartBtn");
  if (!mainImage || !addBtn) return;

  let activeColorId = 9109;

  function selectSpark40Color(id, showImage = true) {
    const color = SPARK40_CASES.find(c => c.id === Number(id));
    if (!color) return;
    activeColorId = color.id;
    if (showImage) {
      mainImage.src = color.img;
      mainImage.alt = color.name;
    }
    if (selectedTitle) selectedTitle.textContent = color.name;
    if (selectedColorName) selectedColorName.textContent = color.colorName;
    if (swatchesWrap) {
      swatchesWrap.querySelectorAll(".bf-swatch").forEach(btn => {
        const isActive = Number(btn.dataset.spark40Color) === color.id;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }
    if (thumbsWrap) {
      thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(btn => {
        btn.classList.toggle("active", showImage && Number(btn.dataset.spark40View) === color.id);
      });
    }
  }

  if (swatchesWrap) {
    swatchesWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-spark40-color]");
      if (!btn) return;
      selectSpark40Color(btn.dataset.spark40Color, true);
    });
  }

  if (thumbsWrap) {
    thumbsWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-spark40-view]");
      if (!btn) return;
      const view = btn.dataset.spark40View;
      if (view === "group") {
        mainImage.src = "tecno-spark-40-4g-group.jpg";
        mainImage.alt = "Tecno Spark 40 4G Tom and Jerry 3D cases in Black, Pink, and Brown / Coffee";
        thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(t => {
          t.classList.toggle("active", t.dataset.spark40View === "group");
        });
        return;
      }
      selectSpark40Color(view, true);
    });
  }

  if (quickViewBtn) {
    quickViewBtn.addEventListener("click", () => {
      openModal(activeColorId);
    });
  }

  addBtn.addEventListener("click", () => {
    const color = SPARK40_CASES.find(c => c.id === activeColorId);
    if (!color) return;
    addToCart(color, `Tecno — Tecno Spark 40 4G (${color.colorName})`);
  });
})();

// =======================================
// Samsung Galaxy A18 Showcase
// (Frontend-only addition — uses existing cart, Quick View & catalog IDs 9112–9114)
// =======================================
(function initSamsungA18Showcase() {
  const A18_CASES = [
    {
      id: 9112,
      name: "Samsung Galaxy A18 3D Cartoon Cover (Black)",
      colorName: "Black",
      category: "Phone Covers",
      brand: "Samsung Galaxy",
      model: "Samsung Galaxy A18",
      style: "Butterfly & Floral",
      price: 599,
      img: "samsung-a18-black.jpg",
      fit: "cover",
      badge: "Black",
      desc: "Stylish black protective phone cover tailored for Samsung Galaxy A18 with detailed raised 3D accent design, rhinestone-framed camera cutout, and soft matte grip."
    },
    {
      id: 9113,
      name: "Samsung Galaxy A18 3D Cartoon Cover (Purple / Lavender)",
      colorName: "Purple / Lavender",
      category: "Phone Covers",
      brand: "Samsung Galaxy",
      model: "Samsung Galaxy A18",
      style: "Butterfly & Floral",
      price: 599,
      img: "samsung-a18-purple.jpg",
      fit: "cover",
      badge: "Purple / Lavender",
      desc: "Stylish purple lavender protective phone cover tailored for Samsung Galaxy A18 with detailed raised 3D accent design, rhinestone-framed camera cutout, and soft matte grip."
    },
    {
      id: 9114,
      name: "Samsung Galaxy A18 3D Cartoon Cover (Maroon / Burgundy)",
      colorName: "Maroon / Burgundy",
      category: "Phone Covers",
      brand: "Samsung Galaxy",
      model: "Samsung Galaxy A18",
      style: "Butterfly & Floral",
      price: 599,
      img: "samsung-a18-maroon.jpg",
      fit: "cover",
      badge: "Maroon / Burgundy",
      desc: "Stylish maroon burgundy protective phone cover tailored for Samsung Galaxy A18 with detailed raised 3D accent design, rhinestone-framed camera cutout, and soft matte grip."
    }
  ];

  A18_CASES.forEach(item => {
    if (!products.some(p => p.id === item.id)) {
      products.push(item);
    }
  });

  const mainImage = document.getElementById("a18MainImage");
  const selectedTitle = document.getElementById("a18SelectedTitle");
  const selectedColorName = document.getElementById("a18SelectedColorName");
  const swatchesWrap = document.getElementById("a18Swatches");
  const thumbsWrap = document.getElementById("a18Thumbs");
  const quickViewBtn = document.getElementById("a18QuickViewBtn");
  const addBtn = document.getElementById("a18AddToCartBtn");
  if (!mainImage || !addBtn) return;

  let activeColorId = 9112;

  function selectA18Color(id, showImage = true) {
    const color = A18_CASES.find(c => c.id === Number(id));
    if (!color) return;
    activeColorId = color.id;
    if (showImage) {
      mainImage.src = color.img;
      mainImage.alt = color.name;
    }
    if (selectedTitle) selectedTitle.textContent = color.name;
    if (selectedColorName) selectedColorName.textContent = color.colorName;
    if (swatchesWrap) {
      swatchesWrap.querySelectorAll(".bf-swatch").forEach(btn => {
        const isActive = Number(btn.dataset.a18Color) === color.id;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }
    if (thumbsWrap) {
      thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(btn => {
        btn.classList.toggle("active", showImage && Number(btn.dataset.a18View) === color.id);
      });
    }
  }

  if (swatchesWrap) {
    swatchesWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-a18-color]");
      if (!btn) return;
      selectA18Color(btn.dataset.a18Color, true);
    });
  }

  if (thumbsWrap) {
    thumbsWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-a18-view]");
      if (!btn) return;
      const view = btn.dataset.a18View;
      if (view === "group") {
        mainImage.src = "samsung-a18-group.jpg";
        mainImage.alt = "Samsung Galaxy A18 3D Cartoon Cover in Purple / Lavender, Black, and Maroon / Burgundy";
        thumbsWrap.querySelectorAll(".butterfly-thumb").forEach(t => {
          t.classList.toggle("active", t.dataset.a18View === "group");
        });
        return;
      }
      selectA18Color(view, true);
    });
  }

  if (quickViewBtn) {
    quickViewBtn.addEventListener("click", () => {
      openModal(activeColorId);
    });
  }

  addBtn.addEventListener("click", () => {
    const color = A18_CASES.find(c => c.id === activeColorId);
    if (!color) return;
    addToCart(color, `Samsung Galaxy — Samsung Galaxy A18 (${color.colorName})`);
  });
})();
