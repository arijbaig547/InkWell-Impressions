// Filter Sidebar Toggle
const filterBtn = document.getElementById('filterToggleBtn');
const sidebarMobile = document.getElementById('sidebarMobile');
const overlay = document.getElementById('sidebarOverlay');
const closeBtn = document.getElementById('closeSidebarBtn');

function openSidebar() {
  sidebarMobile.classList.add('active');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebarMobile.classList.remove('active');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (filterBtn) {
  filterBtn.addEventListener('click', openSidebar);
}

closeBtn.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

// Close on escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeSidebar();
});

// Copy sidebar content to mobile sidebar


// Also copy when sidebar content changes (if using JS injection)


const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const hamburgerIcon = document.getElementById('hamburgerIcon');

hamburgerBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  // Toggle icon between bars and X
  hamburgerIcon.classList.toggle('fa-bars');
  hamburgerIcon.classList.toggle('fa-xmark');
});

// Close menu when clicking a link (optional but better UX)
document.querySelectorAll('#mobileMenu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    hamburgerIcon.classList.add('fa-bars');
    hamburgerIcon.classList.remove('fa-xmark');
  });
});


(function () {
  // Browser ki purani scroll position restore na kare
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  let hasScrolled = false;

  function scrollToProducts() {
    if (hasScrolled) return;

    // Agar user khud scroll kar chuka hai to hijack na karein
    if (window.scrollY > 10) { hasScrolled = true; return; }

    // Products JS se inject hote hain — jab tak grid khali hai wait karein
    const grid = document.getElementById('product-grid');
    if (grid && grid.children.length === 0) return;

    const offset = window.innerHeight * 0.15; // viewport ka 25%
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (maxScroll <= 0) return;

    window.scrollTo(0, Math.min(offset, maxScroll));
    hasScrolled = true;
  }

  window.addEventListener('load', function () {
    scrollToProducts();

    // Agar products async render ho rahe hain to thori der poll karein
    let tries = 0;
    const iv = setInterval(function () {
      scrollToProducts();
      if (hasScrolled || ++tries > 20) clearInterval(iv);
    }, 100);
  });
})();
// ----------------------------------------------
// 1. PRODUCTS DATA (embedded)
// ----------------------------------------------
const products = [{
  id: "ib29",
  name: "11X9 Canvas Tote Bag",
  code: "IB29",
  slug: "11x9-canvas-tote-bag",
  category: "Tote Bags",
  material: "Canvas",
  size: '9"W x 15"H x 15"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB29/IB29_main.webp",
  description: "7oz cotton canvas bag with self-fabric handles. Reinforced stitching.",
  popular: true
}, {
  id: "mqib6000",
  name: "Cotton Tote Bag Natural Body with Color Handles",
  code: "MQIB6000",
  slug: "cotton-tote-natural-color-handles",
  category: "Tote Bags",
  material: "Cotton",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/MQIB6000/MQIB6000_main.webp",
  description: "6oz. 100% cotton tote bag with natural body and color handles.",
  popular: false
},
{
  id: "is100",
  name: "Mesh Pocket Drawstring Backpack",
  code: "IS100",
  slug: "mesh-pocket-drawstring-backpack",
  category: "Drawstring Bags",
  material: "210D Polyester",
  size: '14"W x 16.5"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/drawstring-bags/IS100/IS100-lime.webp",
  description: "Lightweight 210D polyester drawstring backpack with zippered front pocket and mesh side panels.",
  popular: false
},
{
  id: "is128",
  name: "Showstopping Sparkle Glitter Bag - Large",
  code: "IS128",
  slug: "showstopping-sparkle-glitter-bag-large",
  category: "Non-Woven Bags",
  material: "Non-Woven, Laminated",
  size: '17"W x 13"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS128/IS128-Silver.webp",
  description: "Laminated 120 GSM glitter bag with full side and bottom gussets.",
  popular: false
},
{
  id: "is132",
  name: "Mesh Beach Bag",
  code: "IS132",
  slug: "mesh-beach-bag",
  category: "Tote Bags",
  material: "Cotton Canvas",
  size: '20"W x 15"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS132/IS132-Natural.webp",
  description: "7 oz cotton canvas beach tote with mesh top and bottom gusset.",
  popular: false
},
{
  id: "is134",
  name: "Laminated Gift Tote",
  code: "IS134",
  slug: "laminated-gift-tote",
  category: "Non-Woven Bags",
  material: "Non-Woven, Laminated",
  size: '9"W x 12"H x 4.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS134/IS134-Black.webp",
  description: "Matte finish 105 GSM laminated non-woven tote with contrasting gussets and X-reinforced handles.",
  popular: false
},
{
  id: "is135",
  name: "Laminated Gift Tote",
  code: "IS135",
  slug: "laminated-gift-tote-large",
  category: "Non-Woven Bags",
  material: "Non-Woven, Laminated",
  size: '16"W x 14"H x 6"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS135/IS135_White-White.webp",
  description: "Matte finish 105 GSM laminated non-woven tote with contrasting gussets and X-reinforced handles.",
  popular: true
},
{
  id: "is121",
  name: "18 oz. Nautical Cotton Canvas Boat Bag",
  code: "IS121",
  slug: "nautical-cotton-canvas-boat-bag",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '19.75"W x 13.25"H x 7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS121/IS121-Natural-Black.webp",
  description: "Heavyweight 18 oz cotton canvas boat bag with front pocket and reinforced handles.",
  popular: false
},
{
  id: "is124",
  name: "Lightweight Daytrip Boat Bag",
  code: "IS124",
  slug: "lightweight-daytrip-boat-bag",
  category: "Tote Bags",
  material: "10 oz Cotton Canvas",
  size: '12.25"W x 14.75"H x 5"G',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS124/IS124-Natural-Black.webp",
  description: "10 oz cotton canvas boat bag with contrasting color handles and front pocket.",
  popular: false
},
{
  id: "is125",
  name: "Wrap-It-Up Croc Cinch Bag",
  code: "IS125",
  slug: "wrap-it-up-croc-cinch-bag",
  category: "Non-Woven Bags",
  material: "Non-Woven, Laminated",
  size: '15.5"W x 10"H x 5.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS125/IS125-Gold.webp",
  description: "Laminated 105 GSM non-woven gift bag with removable bottom insert.",
  popular: false
},
{
  id: "is126",
  name: "Glam Metallic Croc Shopper Bag",
  code: "IS126",
  slug: "glam-metallic-croc-shopper-bag",
  category: "Non-Woven Bags",
  material: "Non-Woven, Laminated",
  size: '14"W x 14"H x 5.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS126/IS126-Rose Gold.webp",
  description: "105 GSM laminated non-woven shopper tote with metallic croc texture.",
  popular: false
},
{
  id: "is127",
  name: "Showstopping Sparkle Glitter Bag - Small",
  code: "IS127",
  slug: "showstopping-sparkle-glitter-bag-small",
  category: "Non-Woven Bags",
  material: "Non-Woven, Laminated",
  size: '13"W x 11"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS127/IS127-Silver.webp",
  description: "Laminated 120 GSM glitter bag with full side and bottom gussets.",
  popular: false
},
{
  id: "is16",
  name: "Light Weight Grocery Tote",
  code: "IS16",
  slug: "light-weight-grocery-tote",
  category: "Tote Bags",
  material: "6 oz Cotton Canvas",
  size: '12"W x 13"H x 8"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS16/IS16-Natural.webp",
  description: "6 oz cotton canvas grocery tote with full side and bottom gussets.",
  popular: false
}, {
  id: "is17",
  name: '17" x 9" Contractor Waist Apron (10 oz)',
  code: "IS17",
  slug: "17x9-contractor-waist-apron",
  category: "Aprons",
  material: "Cotton Canvas",
  size: '17"W x 9"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/aprons/IS17/IS17-Natural.webp",
  description: "10 oz cotton canvas contractor waist apron with two front pockets.",
  popular: false
},
{
  id: "is18",
  name: "Canvas Big Tote Bag",
  code: "IS18",
  slug: "canvas-big-tote-bag-is18",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '17"W x 13"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS18/IS18-Natural-Black.webp",
  description: "18 oz cotton canvas two-tone boat bag with front pocket and top snap closure.",
  popular: false
},
{
  id: "is101",
  name: "Two Tone Poly Drawstring Backpack With Zipper",
  code: "IS101",
  slug: "two-tone-poly-drawstring-backpack-with-zipper",
  category: "Drawstring Bags",
  material: "210D Polyester",
  size: '13"W x 16.75"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/drawstring-bags/IS101/IS101-Orange-Black.webp",
  description: "210D polyester two-tone drawstring backpack with angled front zipper pocket and headphone port.",
  popular: false
},
{
  id: "is102",
  name: "Two Tone Drawstring Cinch Bag",
  code: "IS102",
  slug: "two-tone-drawstring-cinch-bag",
  category: "Drawstring Bags",
  material: "Polyester, Non Woven",
  size: '13"W x 16.5"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/drawstring-bags/IS102/IS102-Red-Grey.webp",
  description: "Two-tone polyester drawstring cinch bag with angled front zipper and headphone port.",
  popular: false
},
{
  id: "is104",
  name: "Modern Affordable Contrasting Sports Pack",
  code: "IS104",
  slug: "modern-affordable-contrasting-sports-pack",
  category: "Drawstring Bags",
  material: "210D Polyester",
  size: '14"W x 17.75"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/drawstring-bags/IS104/IS104-Red-Black.webp",
  description: "210D polyester drawstring sports pack with headphone port and front zipper pocket.",
  popular: false
},
{
  id: "is105",
  name: "Nylon Backpack",
  code: "IS105",
  slug: "nylon-backpack",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '12"W x 16.5"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS105/IS105-Royal Blue.webp",
  description: "210D polyester backpack with adjustable web straps, front zipper pocket, and side mesh pocket.",
  popular: false
},
{
  id: "is106",
  name: "Value Duffle Bag",
  code: "IS106",
  slug: "value-duffle-bag",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '18"W x 10"H x 10"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS106/IS106-Black.webp",
  description: "210D polyester duffle bag with adjustable shoulder strap and web handles.",
  popular: false
},
{
  id: "is107",
  name: "Large Insulated Cooler Bag",
  code: "IS107",
  slug: "large-insulated-cooler-bag",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '8"W x 10.75"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS107/IS107-Red.webp",
  description: "210D polyester insulated cooler bag with PEVA lining. Holds 12 cans.",
  popular: false
},
{
  id: "is108",
  name: "Round Insulated Cooler Bag",
  code: "IS108",
  slug: "round-insulated-cooler-bag",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '8"W x 6"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS108/IS108-Green.webp",
  description: "Round 210D polyester cooler bag with foil lining. Holds 6 cans.",
  popular: false
},
{
  id: "is123",
  name: "The Overnight Duffle Bag",
  code: "IS123",
  slug: "the-overnight-duffle-bag",
  category: "Tote Bags",
  material: "5 oz Cotton Canvas",
  size: '17.75"W x 9.75"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS123/IS123-Black.webp",
  description: "5 oz cotton canvas duffle with detachable/adjustable shoulder strap and cotton web handles.",
  popular: false
},
{
  id: "ib611",
  name: "Jumbo Canvas Zipper Tote with bottom Gusset",
  code: "IB611",
  slug: "jumbo-canvas-zipper-tote",
  category: "Tote Bags",
  material: "Canvas",
  size: '20"W x 15"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB611/IB611_main.webp",
  description: "12oz. canvas, 100% cotton, jumbo tote with full length zipper.",
  popular: false
}, {
  id: "iwb201",
  name: "Single Bottle Canvas Wine Tote",
  code: "IWB201",
  slug: "single-bottle-canvas-wine-tote",
  category: "Bottle Bags",
  material: "Canvas",
  size: '3"W x 10.5"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/bottle-bags/IWB201/IWB201_natural.webp",
  description: "12 oz. 100% cotton canvas. Single bottle wine tote with reinforced bottom.",
  popular: false
},

{
  id: "is67",
  name: "Jumbo Heavy Duty Grocery Bag",
  code: "IS67",
  slug: "jumbo-heavy-duty-grocery-bag-is67",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '13"W x 15"H x 10"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS67/IS67-hunter green.webp",
  description: "100 gsm non-woven heavy duty grocery bag with 22-inch reinforced handles and full gussets.",
  popular: false
},
{
  id: "is70",
  name: "6 Bottle Wine Non Woven Tote Bag",
  code: "IS70",
  slug: "6-bottle-wine-non-woven-tote-bag",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '11"W x 10"H x 7"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS70/IS70-Khaki.webp",
  description: "100 GSM non-woven 6-bottle wine tote with dividers and poly board bottom insert.",
  popular: false
},
{
  id: "is71",
  name: "Single Bottle Non Woven Wine Tote",
  code: "IS71",
  slug: "single-bottle-non-woven-wine-tote",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '5"W x 13"H x 4"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS71/IS71-Burgundy.webp",
  description: "90 gsm recycled non-woven single bottle wine tote with matching rope handles.",
  popular: false
},
{
  id: "is68",
  name: "Foldable Tote",
  code: "IS68",
  slug: "foldable-tote-is68",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '14.75"W x 14.75"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS68/IS68-hunter green.webp",
  description: "80 GSM non-woven foldable tote with snap closure and front document pocket.",
  popular: false
},

{
  id: "iwb203",
  name: "Drawstring Wine Bag",
  code: "IWB203",
  slug: "drawstring-wine-bag",
  category: "Bottle Bags",
  material: "100% Cotton Canvas",
  size: '6.25"W x 13"H',
  price: 30.00,
  originalPrice: 45.00,
  image: 'assets/assets/images/products/drawstring-bags/IWB203/IWB203_natural.webp',
  description: "Drawstring wine bag made from 7 oz 100% cotton canvas."
},
{
  id: "sbw1611",
  name: "Cotton Shoe Bag",
  code: "SBW1611",
  slug: "cotton-shoe-bag",
  category: "Shoe Bags",
  material: "100% Cotton",
  size: '11.5"W x 15.5"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/shoe-bags/SBW1611/SBW1611_main.webp",
  description: "Cotton shoe bag made from 7oz 100% cotton with no bottom or side gusset."
}, {
  id: "mqib",
  name: "Cotton Tote Bag",
  code: "MQIB",
  slug: "cotton-tote-bag",
  category: "Tote Bags",
  material: "Cotton",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/MQIB/MQIB_main.webp",
  description: "Premium cotton tote, ideal for everyday use.",
  popular: true
}, {
  id: "ib800",
  name: "Canvas Promotional Tote Bag",
  code: "IB800",
  slug: "canvas-promotional-tote",
  category: "Tote Bags",
  material: "Canvas",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB800/IB800_main.webp",
  description: "Durable canvas tote with promotional appeal.",
  popular: true
},
{
  id: "is56",
  name: "Non-Woven Convention Bag",
  code: "IS56",
  slug: "non-woven-convention-bag-is56",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '15"W x 16"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS56/IS56-main.webp",
  description: "80 gsm non-woven convention swag bag with 26-inch shoulder strap. Available in 12 colors.",
  popular: false
},
{
  id: "is57",
  name: "Non-Woven Grocery Bag",
  code: "IS57",
  slug: "non-woven-grocery-bag-is57",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '12.5"W x 13.5"H x 8.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS57/IS57-royal.webp",
  description: "80 gsm non-woven grocery bag with 22-inch reinforced handles and full gussets.",
  popular: false
},
{
  id: "ids9103",
  name: "Economical Sports Nylon Backpack",
  code: "IDS9103",
  slug: "economical-sports-nylon-backpack",
  category: "Non-Woven Bags",
  material: "Polyester",
  size: '14"W x 18"H',
  imprint: '8"W x 9"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IDS9103/IDS9103_main.webp",
  description: "Economical sports nylon backpack made from 210D polyester."
},
{
  id: "ids135200",
  name: "Polyester Drawstring Backpack",
  code: "IDS135200",
  slug: "polyester-drawstring-backpack",
  category: "Non-Woven Bags",
  material: "Polyester",
  size: '15"W x 18.75"H',
  imprint: '6.5"W x 8.5"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IDS135200/IDS135200_main.webp",
  description: "Polyester drawstring backpack made from 210D polyester."
},
{
  id: "is77",
  name: "Insulated Grocery Bag",
  code: "IS77",
  slug: "insulated-grocery-bag-is77",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '13"W x 15"H x 9"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS77/IS77-main.webp",
  description: "235 GSM non-woven insulated grocery bag with thermal foil lining and front pocket.",
  popular: false
},


{
  id: "is73",
  name: "Laminated Tote",
  code: "IS73",
  slug: "laminated-tote-is73",
  category: "Non-Woven Bags",
  material: "Non-Woven, Laminated",
  size: '15.75"W x 12.5"H x 6.25"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS73/IS73-main.webp",
  description: "110 GSM recycled laminated non-woven tote with patent finish and full gussets.",
  popular: false
},
{
  id: "is74",
  name: "Laminated Tote",
  code: "IS74",
  slug: "laminated-tote-is74",
  category: "Non-Woven Bags",
  material: "Non-Woven Polypropylene, Laminated",
  size: '12.75"W x 15.75"H x 4.75"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS74/IS74-main.webp",
  description: "110 GSM recycled laminated non-woven tote with patent finish and full gussets.",
  popular: false
},


{
  id: "is66",
  name: "Non Woven Laundry Bag",
  code: "IS66",
  slug: "non-woven-laundry-bag-is66",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '18"W x 24"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS66/IS66-main.webp",
  description: "80 GSM non-woven laundry bag with drawstring closure and front pocket.",
  popular: false
},
{
  id: "is62",
  name: "Non Woven Shopper",
  code: "IS62",
  slug: "non-woven-shopper-is62",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '16"W x 12"H x 6"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS62/IS62-main.webp",
  description: "80 gsm reusable non-woven shopping bag with side and bottom gussets.",
  popular: false
},
{
  id: "is64",
  name: "Small Shopper Bag",
  code: "IS64",
  slug: "small-shopper-bag-is64",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '10"W x 12"H x 3"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS64/IS64-Black.webp",
  description: "80 gsm non-woven shopper bag with full side and bottom gussets.",
  popular: false
},
{
  id: "is65",
  name: "Mini Tote Bag",
  code: "IS65",
  slug: "mini-tote-bag-is65",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '6"W x 6"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS65/IS65-Yellow.webp",
  description: "80 gsm non-woven mini tote bag with 10.5-inch handles.",
  popular: false
},
{
  id: "is83",
  name: "Newspaper Bag",
  code: "IS83",
  slug: "newspaper-bag-is83",
  category: "Non-Woven Bags",
  material: "80 GSM Non-Woven Fabric",
  size: '12"W x 14.5"H x 2.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS83/IS83-black.webp",
  description: "80 GSM non-woven newspaper bag with grommeted rope handles and bottom loops.",
  popular: false
},
{
  id: "is83b",
  name: "Solid Bottom Newspaper Bag",
  code: "IS83B",
  slug: "solid-bottom-newspaper-bag",
  category: "Non-Woven Bags",
  material: "80 GSM Non-Woven Fabric",
  size: '12"W x 14.5"H x 2.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS83B/IS83B-Burgundy.webp",
  description: "80 GSM non-woven newspaper bag with solid bottom and grommeted rope handles.",
  popular: false
},
{
  id: "is85",
  name: "Zippered Non Woven Tote Bag",
  code: "IS85",
  slug: "zippered-non-woven-tote-bag",
  category: "Non-Woven Bags",
  material: "100 GSM Non-Woven Fabric",
  size: '20"W x 15"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS85/IS85-Red.webp",
  description: "100 GSM non-woven zippered tote bag with 19.5-inch self handles and top zipper closure.",
  popular: false
},
{
  id: "is88",
  name: "Shopper Tote",
  code: "IS88",
  slug: "shopper-tote",
  category: "Non-Woven Bags",
  material: "80 GSM Non-Woven Fabric",
  size: '20"W x 13"H x 8"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS88/IS88-Heather Green.webp",
  description: "80 GSM non-woven shopper tote with bottom gusset and interior sidewall pockets.",
  popular: false
},
{
  id: "is90",
  name: "Non Woven 6 Can Cooler",
  code: "IS90",
  slug: "non-woven-6-can-cooler",
  category: "Non-Woven Bags",
  material: "80 GSM Non-Woven Fabric",
  size: '8"W x 6"H x 5.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS90/IS90-Lime Green.webp",
  description: "80 GSM non-woven 6 can cooler with thermal foil lining, zippered closure, and front pocket.",
  popular: false
},
{
  id: "is91",
  name: "Non Woven Lunch Pack",
  code: "IS91",
  slug: "non-woven-lunch-pack",
  category: "Non-Woven Bags",
  material: "80 GSM Non-Woven Fabric",
  size: '7"W x 10"H x 4.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS91/IS91-Orange.webp",
  description: "80 GSM non-woven lunch pack with thermal foil lining, Velcro closure, and front pocket.",
  popular: false
},
{
  id: "is99",
  name: "Tote Cooler Bag",
  code: "IS99",
  slug: "tote-cooler-bag",
  category: "Non-Woven Bags",
  material: "80 GSM Non-Woven Fabric",
  size: '13"W x 11"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS99/IS99-Black-Heather Grey-Grey.webp",
  description: "80 GSM non-woven tote cooler bag with foil-laminated PE foam insulation and zippered main compartment.",
  popular: false
},
{
  id: "is69",
  name: "Water Repellent Drawstring Backpack",
  code: "IS69",
  slug: "water-repellent-drawstring-backpack",
  category: "Non-Woven Bags",
  material: "80 GSM Non-Woven Fabric",
  size: '16"W x 18"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS69/IS69-Yellow.webp",
  description: "80 GSM water repellent non-woven drawstring backpack with cinch closure and rope cord.",
  popular: false
},
{
  id: "is103",
  name: "Economical Polyester Sports Pack",
  code: "IS103",
  slug: "economical-polyester-sports-pack",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '14"W x 18"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS103/IS103-Teal.webp",
  description: "210D polyester drawstring sports pack with faux-leather reinforced corners.",
  popular: false
},
{
  id: "is61",
  name: "Jumbo Shopper Bag",
  code: "IS61",
  slug: "jumbo-shopper-bag",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '20"W x 16"H x 6"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS61/IS61-Red.webp",
  description: "80 gsm jumbo non-woven shopper bag with full side and bottom gussets.",
  popular: false
},
{
  id: "is109",
  name: "Drawstring Bag",
  code: "IS109",
  slug: "drawstring-bag-is109",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '13"W x 16.3"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS109/IS109-Heather Grey-Black.webp",
  description: "80 GSM non-woven drawstring bag with reinforced corners and metal grommets.",
  popular: false
},
{
  id: "is110",
  name: "RPET Drawstring Bag",
  code: "IS110",
  slug: "rpet-drawstring-bag",
  category: "Non-Woven Bags",
  material: "RPET",
  size: '13"W x 16.5"H',
  price: 35.00, // ← Blank price confirm kar
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS110/IS110-Grey.webp",
  description: "600D RPET drawstring bag with PU coating and rope cord closure.",
  popular: false
},
{
  id: "is76",
  name: "Econo Convention Tote",
  code: "IS76",
  slug: "econo-convention-tote-is76",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '15"W x 16"H x 1.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS76/IS76-main.webp",
  description: "80 gsm non-woven convention tote with heat-sealed diecut handles.",
  popular: false
},
{
  id: "is11",
  name: "Book/Tote Bag",
  code: "IS11",
  slug: "book-tote-bag-is11",
  category: "Tote Bags",
  material: "12 oz Cotton Canvas",
  size: '11"W x 14"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS11/IS11-Natural.webp",
  description: "12 oz cotton canvas book tote bag with full side and bottom gusset and shoulder strap.",
  popular: false
},
{
  id: "is12",
  name: "Trendy Rope Handle Tote Bag",
  code: "IS12",
  slug: "trendy-rope-handle-tote-bag",
  category: "Tote Bags",
  material: "14 oz Cotton Canvas",
  size: '16.5"W x 13.5"H x 4.75"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS12/IS12-Natural.webp",
  description: "14 oz cotton canvas tote with heavy cotton rope handles, top zipper, and inside pocket.",
  popular: false
},
{
  id: "is122",
  name: "Cotton Canvas Grocery Bag With Colored Handles",
  code: "IS122",
  slug: "cotton-canvas-grocery-bag-colored-handles",
  category: "Tote Bags",
  material: "7 oz Cotton Canvas",
  size: '10"W x 14"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS122/IS122-Natural-Black.webp",
  description: "7 oz cotton canvas grocery bag with colored cotton web handles and full gussets.",
  popular: false
},
{
  id: "is130",
  name: "Cosmetic Pouch",
  code: "IS130",
  slug: "cosmetic-pouch",
  category: "Tote Bags",
  material: "10 oz Cotton Canvas",
  size: '9"W x 5.5"H x 0.75"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS130/IS130-Natural.webp",
  description: "10 oz cotton canvas cosmetic pouch with matching top zipper closure.",
  popular: false
},
{
  id: "is131",
  name: "Lightweight Convention Tote Bag",
  code: "IS131",
  slug: "lightweight-convention-tote-bag",
  category: "Tote Bags",
  material: "4 oz Cotton Canvas",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS131/IS131-Lime Green.webp",
  description: "Lightweight 4 oz cotton canvas convention tote with 24-inch self handles.",
  popular: false
},
{
  id: "is133",
  name: "Stylish Two Tone Tote Bag",
  code: "IS133",
  slug: "stylish-two-tone-tote-bag",
  category: "Tote Bags",
  material: "12 oz Cotton Canvas",
  size: '16"W x 14.5"H x 4"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS133/IS133-Natural-Green.webp",
  description: "12 oz cotton canvas striped boat bag with self colored handles and bottom gusset.",
  popular: false
},
{
  id: "is136",
  name: "Crossbody Pouch",
  code: "IS136",
  slug: "crossbody-pouch",
  category: "Non-Woven Bags",
  material: "230D Polyester",
  size: '7.75"W x 5.5"H x 2"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS136/IS136-Pink.webp",
  description: "230D polyester crossbody pouch with adjustable web belt and zippered pockets.",
  popular: false
},
{
  id: "is137",
  name: "Budget Backpack",
  code: "IS137",
  slug: "budget-backpack",
  category: "Non-Woven Bags",
  material: "600D/210D Polyester",
  size: '9.45"W x 15.75"H x 6.3"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS137/IS137-Turquoise.webp",
  description: "600D/210D polyester budget backpack with padded shoulder straps and front zipper pocket.",
  popular: false
},
{
  id: "is138",
  name: "Grande Canvas Tote",
  code: "IS138",
  slug: "grande-canvas-tote",
  category: "Tote Bags",
  material: "10 oz Cotton Canvas",
  size: '27"W x 16"H x 8"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS138/IS138-Grey.webp",
  description: "Oversized 10 oz cotton canvas tote with bottom gusset and cotton web handles.",
  popular: false
},
{
  id: "is139",
  name: "Yacht Club Tote (SM)",
  code: "IS139",
  slug: "yacht-club-tote-sm",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '15"W x 12"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS139/IS139-Natural-Black.webp",
  description: "24 oz cotton canvas yacht club tote with contrasting handles and front pocket.",
  popular: false
},
{
  id: "is140",
  name: "Yacht Club Tote (Md)",
  code: "IS140",
  slug: "yacht-club-tote-md",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '20.5"W x 13"H x 6.7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS140/IS140-Natural-Black.webp",
  description: "24 oz cotton canvas yacht club tote with contrasting handles and front pocket.",
  popular: false
},
{
  id: "is141",
  name: "Yacht Club Tote (Lg)",
  code: "IS141",
  slug: "yacht-club-tote-lg",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '24"W x 14.17"H x 6.7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS141/IS141-Natural-Red.webp",
  description: "24 oz cotton canvas yacht club tote with contrasting handles, front pocket, and top zipper.",
  popular: false
},
{
  id: "is142",
  name: "Commander Tote",
  code: "IS142",
  slug: "commander-tote",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '24"W x 14.17"H x 6.7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS142/IS142-Navy Blue-Red-White.webp",
  description: "24 oz cotton canvas commander tote with contrasting bottom, striped handles, and top zipper.",
  popular: false
},
{
  id: "is143",
  name: "Admiral Tote (Md)",
  code: "IS143",
  slug: "admiral-tote-md",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '20.5"W x 13"H x 6.7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS143/IS143-Natural.webp",
  description: "24 oz cotton canvas admiral tote with front pocket and bottom gusset.",
  popular: false
},
{
  id: "is144",
  name: "Admiral Tote (Lg)",
  code: "IS144",
  slug: "admiral-tote-lg",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '24"W x 14"H x 6.7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS144/IS144-Natural.webp",
  description: "24 oz cotton canvas admiral tote with front pocket and top zippered closure.",
  popular: false
},
{
  id: "is145",
  name: "Anchor Tote",
  code: "IS145",
  slug: "anchor-tote",
  category: "Tote Bags",
  material: "18 oz Cotton Canvas",
  size: '24"W x 14"H x 6.7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS145/IS145-Natural-Black.webp",
  description: "18 oz cotton canvas anchor tote with front pocket and top zippered closure.",
  popular: false
},
{
  id: "is146",
  name: "Sailing Tote",
  code: "IS146",
  slug: "sailing-tote",
  category: "Tote Bags",
  material: "16 oz Cotton Canvas",
  size: '18"W x 13"H x 6.6"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS146/IS146-Natural-Black.webp",
  description: "16 oz cotton canvas sailing tote with rope handles and rust-free metal rings.",
  popular: false
},
{
  id: "is147",
  name: "Classic Leather Handle Tote",
  code: "IS147",
  slug: "classic-leather-handle-tote",
  category: "Tote Bags",
  material: "18 oz Cotton Canvas",
  size: '15.75"W x 12"H x 4.5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS147/IS147-Natural-Grey.webp",
  description: "18 oz cotton canvas classic tote with vegan leather handles and metal rivets.",
  popular: false
},
{
  id: "is148",
  name: "Large Classic Leather Handle Tote",
  code: "IS148",
  slug: "large-classic-leather-handle-tote",
  category: "Tote Bags",
  material: "18 oz Cotton Canvas",
  size: '20.5"W x 13"H x 6.7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS148/IS148-Natural-Black.webp",
  description: "18 oz cotton canvas large tote with vegan leather handles and metal rivets.",
  popular: false
},
{
  id: "is149",
  name: "Premium Canvas Tote",
  code: "IS149",
  slug: "premium-canvas-tote",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '28"W x 15"H x 9.5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS149/IS149-Natural-Navy Blue.webp",
  description: "24 oz cotton canvas premium tote with top zipper and inside snap pocket.",
  popular: false
},

{
  id: "is14",
  name: "Tote Bag With Contrasting Web Handles",
  code: "IS14",
  slug: "tote-bag-contrasting-web-handles",
  category: "Tote Bags",
  material: "10 oz Cotton Canvas",
  size: '14"W x 14"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS14/IS14-Natural-Hunter Green.webp",
  description: "10 oz natural cotton canvas tote with contrasting colored poly web handles.",
  popular: false
},
{
  id: "is15",
  name: "Tote Bag With Contrasting Web Handles",
  code: "IS15",
  slug: "tote-bag-contrasting-web-handles-is15",
  category: "Tote Bags",
  material: "12 oz Cotton Canvas",
  size: '15"W x 16"H x 4"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS15/IS15-Natural-Black.webp",
  description: "12 oz natural cotton canvas tote with contrasting colored poly web handles.",
  popular: false
},
{
  id: "is150",
  name: "Island Tote",
  code: "IS150",
  slug: "island-tote",
  category: "Tote Bags",
  material: "14 oz Cotton Canvas",
  size: '21"W x 13"H x 6"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS150/IS150-Natural-Black.webp",
  description: "14 oz cotton canvas island tote with inside snap pocket and bottom gusset.",
  popular: false
},
{
  id: "is151",
  name: "Cosmetic Pouch",
  code: "IS151",
  slug: "cosmetic-pouch-is151",
  category: "Tote Bags",
  material: "12 oz Cotton Canvas",
  size: '11"W x 7"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS151/IS151-Natural-Red.webp",
  description: "12 oz cotton canvas cosmetic pouch with top zip closure and accent color bottom.",
  popular: false
},
{
  id: "is152",
  name: "Admiral Tote (Sm)",
  code: "IS152",
  slug: "admiral-tote-sm",
  category: "Tote Bags",
  material: "24 oz Cotton Canvas",
  size: '15"W x 12"H x 4.75"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS152/IS152-Navy Blue.webp",
  description: "24 oz cotton canvas admiral tote with front pocket and bottom gusset.",
  popular: false
},
{
  id: "is153",
  name: "Greenwich Tote",
  code: "IS153",
  slug: "greenwich-tote",
  category: "Tote Bags",
  material: "16 oz Cotton Canvas",
  size: '19"W x 12"H x 8"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS153/IS153-Natural-Navy Blue.webp",
  description: "16 oz cotton canvas Greenwich tote with accent color straps, trim, and interior pocket.",
  popular: false
},
{
  id: "is154",
  name: "Fringe Tote",
  code: "IS154",
  slug: "fringe-tote",
  category: "Tote Bags",
  material: "16 oz Cotton Canvas",
  size: '14"W x 12"H x 7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS154/IS154-Natural.webp",
  description: "16 oz cotton canvas fringe tote with stylish fringe detailing.",
  popular: false
},
{
  id: "is160",
  name: "Canvas Shopper Bag",
  code: "IS160",
  slug: "canvas-shopper-bag",
  category: "Tote Bags",
  material: "5 oz Cotton Canvas",
  size: '16"W x 15"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS160/IS160-Natural.webp",
  description: "5 oz cotton canvas foldable shopper bag with 20-inch self handles.",
  popular: false
},

{
  id: "is111",
  name: "Non Woven Boat Tote",
  code: "IS111",
  slug: "non-woven-boat-tote",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '18"W x 15"H x 6"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS111/IS111-Teal.webp",
  description: "80 GSM non-woven boat tote with accent color bottom and straps, front pocket.",
  popular: false
},
{
  id: "is162",
  name: "Tote Bag",
  code: "IS162",
  slug: "tote-bag-is162",
  category: "Tote Bags",
  material: "Non-Woven Fabric",
  size: '15"W x 13"H x 4"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS162/IS162-Black-Heather Blue.webp",
  description: "80 GSM non-woven tote bag with outside front pocket and side mesh pocket.",
  popular: false
},
{
  id: "is164",
  name: "Tote Bag",
  code: "IS164",
  slug: "tote-bag-is164",
  category: "Tote Bags",
  material: "Non-Woven Fabric",
  size: '10"W x 12"H x 4.25"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS164/IS164-Black-Heather Blue.webp",
  description: "80 GSM non-woven tote bag with full side and bottom gussets and 18-inch self handles.",
  popular: false
},
{
  id: "is167",
  name: "Shopping Bag",
  code: "IS167",
  slug: "shopping-bag-is167",
  category: "Tote Bags",
  material: "Non-Woven Fabric",
  size: '13"W x 15"H x 10"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS167/IS167-Black-Heather Green.webp",
  description: "80 GSM non-woven shopping bag with reinforced handles and covered cardboard bottom insert.",
  popular: false
},
{
  id: "is181",
  name: "Pouch",
  code: "IS181",
  slug: "pouch-is181",
  category: "Non-Woven Bags",
  material: "Polyester / Non-Woven",
  size: '9.75"W x 7"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS181/IS181-Black-Heather Blue.webp",
  description: "300D/80 GSM polyester non-woven pouch with 2 zippered compartments and pen loop.",
  popular: false
},
{
  id: "is182",
  name: "Coin Pouch",
  code: "IS182",
  slug: "coin-pouch",
  category: "Non-Woven Bags",
  material: "300D Polyester",
  size: '3.75"W x 4"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS182/IS182-Heather Grey-Black.webp",
  description: "300D polyester coin pouch with colored zipper, finger loop, and metal split ring.",
  popular: false
},
{
  id: "is183",
  name: "Tech Travel Pouch",
  code: "IS183",
  slug: "tech-travel-pouch",
  category: "Non-Woven Bags",
  material: "600D RPET",
  size: '9"W x 5"H x 2"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS183/IS183-Black.webp",
  description: "600D RPET zippered tech travel pouch for charging cords and accessories.",
  popular: false
},
{
  id: "is214",
  name: "Hard Top Cooler",
  code: "IS214",
  slug: "hard-top-cooler",
  category: "Non-Woven Bags",
  material: "600D Ripstop Polyester",
  size: '16"W x 11"H x 11.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS214/IS214-Black.webp",
  description: "600D ripstop polyester hard top cooler with PEVA lining. Holds 48 cans.",
  popular: false
},
{
  id: "is221",
  name: "Jumbo Cooler Tote Bag",
  code: "IS221",
  slug: "jumbo-cooler-tote-bag",
  category: "Tote Bags",
  material: "600D Polyester",
  size: '22"W x 16"H x 7.5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS221/IS221-Grey-Black.webp",
  description: "600D polyester jumbo cooler tote with PEVA heat-sealed lining. Holds 38 cans.",
  popular: false
},

{
  id: "is112",
  name: "Non Woven Apron",
  code: "IS112",
  slug: "non-woven-apron",
  category: "Aprons",
  material: "Non-Woven Polypropylene",
  size: '30"W x 24"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS112/IS112-Hunter Green.webp",
  description: "80 GSM non-woven apron with neck strap, adjustable waist ties, and two front pockets.",
  popular: false
},
{
  id: "is115",
  name: "Economy Backpack",
  code: "IS115",
  slug: "economy-backpack",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '11.8"W x 16.75"H x 4.13"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS115/IS115-Black.webp",
  description: "600D polyester economy backpack with padded shoulder straps and front zipper pocket.",
  popular: false
},

{
  id: "is116",
  name: "Sling Bag",
  code: "IS116",
  slug: "sling-bag",
  category: "Non-Woven Bags",
  material: "900D Skin Film Polyester",
  size: '7"W x 12"H x 2"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS116/IS116-Beige.webp",
  description: "900D skin film polyester sling bag with adjustable 20-37 inch strap.",
  popular: false
},
{
  id: "is117",
  name: "Laptop Backpack",
  code: "IS117",
  slug: "laptop-backpack",
  category: "Non-Woven Bags",
  material: "600D Polyester / 300D Nylon",
  size: '11.25"W x 17"H x 4.25"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS117/IS117-Burgundy.webp",
  description: "600D polyester and 300D nylon laptop backpack with 15-inch sleeve and mesh side pockets.",
  popular: false
},
{
  id: "is118",
  name: "Roll Top Backpack",
  code: "IS118",
  slug: "roll-top-backpack",
  category: "Non-Woven Bags",
  material: "PU Vegan Leather",
  size: 'Rolled: 11"W x 20"H x 5"D / Unrolled: 17"W x 24"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS118/IS118-Black.webp",
  description: "PU vegan leather roll top backpack with adjustable rolled or unrolled capacity.",
  popular: false
},
{
  id: "is119",
  name: "Document Bag",
  code: "IS119",
  slug: "document-bag",
  category: "Tote Bags",
  material: "12 oz Cotton Canvas",
  size: '17"W x 11"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS119/IS119-Natural-Black.webp",
  description: "12 oz cotton canvas document bag with black cotton web handles.",
  popular: false
},
{
  id: "ib600",
  name: "Canvas Jumbo Tote w/ Bottom Gusset",
  code: "IB600",
  slug: "canvas-jumbo-tote-w-bottom-gusset",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '20"W x 15"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,

  image: "assets/assets/images/products/tote-bags/IB600/IB600_main.webp",
  description: "Canvas jumbo tote bag with a bottom gusset, made from 100% cotton canvas.",
  popular: true
},
{
  id: "ids969",
  name: "Non Woven Drawstring Backpack",
  code: "IDS969",
  slug: "non-woven-drawstring-backpack",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '16"W x 18"H',
  price: 35.00,
  originalPrice: 50.00,

  image: "assets/assets/images/products/non-woven/IDS969/IDS969_kelly.webp",
  description: "Water repellent drawstring backpack made from 80 GSM non-woven polypropylene. Features a cinch closure with rope cord handles.",
  popular: false
},
{
  id: "ib1000",
  name: "Canvas Gusset Shopping Tote Bag",
  code: "IB1000",
  slug: "canvas-gusset-shopping-tote-bag",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '10.5"W x 14"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB1000/IB1000_main.webp",
  description: "Canvas shopping tote bag with bottom and side gussets, made from 100% cotton canvas."
}, {
  id: "mibl",
  name: "Light Canvas Tote",
  code: "MIBL",
  slug: "light-canvas-tote",
  category: "Tote Bags",
  material: "Canvas",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/MIBL/MIBL_natural.webp",
  description: "Light canvas tote with a simple, lightweight design. Ideal for promotional use, events, and giveaways."
},
{
  id: "mib",
  name: "Cotton Canvas Tote",
  code: "MIB",
  slug: "cotton-canvas-tote",
  category: "Tote Bags",
  material: "100% Cotton",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/MIB/MIB_natural.webp",
  description: "Cotton canvas tote with a lightweight 7oz construction and 22\" handles."
},
{
  id: "mqibg",
  name: "Cotton Tote Bag with Bottom Gusset",
  code: "MQIBG",
  slug: "cotton-tote-bag-with-bottom-gusset",
  category: "Tote Bags",
  material: "100% Cotton",
  size: '15"W x 16"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/MQIBG/MQIBG_main.webp",
  description: "Cotton tote bag with a 3-inch bottom gusset, made from 100% cotton."
},
{
  id: "ids125700",
  name: "Canvas Sports Backpack",
  code: "IDS125700",
  slug: "canvas-sports-backpack",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '14"W x 18"H x 2"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IDS125700/IDS125700_natural.webp",
  description: "Canvas sports backpack made from 12 oz 100% cotton canvas with a bottom gusset."
},
{
  id: "ids4500",
  name: "Cotton Sports Pack",
  code: "IDS4500",
  slug: "cotton-sports-pack",
  category: "Tote Bags",
  material: "100% Cotton",
  size: '14"W x 18"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IDS4500/IDS4500_natural.webp",
  description: "Cotton sports pack made from 6 oz 100% cotton with no bottom or side gusset."
},
{
  id: "ib1113",
  name: "11 X 13 Canvas Tote Bag",
  code: "IB1113",
  slug: "11-x-13-canvas-tote-bag",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '11.5"W x 13"H x 1.5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB1113/IB1113_main.webp",
  description: "11 X 13 canvas tote bag made from 100% cotton canvas with a bottom gusset."
},
{
  id: "ib4400",
  name: "Cotton Canvas Tote with Color Handles",
  code: "IB4400",
  slug: "cotton-canvas-tote-with-color-handles",
  category: "Tote Bags",
  material: "100% Cotton",
  size: '15"W x 15"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB4400/IB4400_main.webp",
  description: "Cotton canvas tote with color handles and a bottom gusset."
},

{
  id: "ib125200",
  name: "Canvas Book Bag Gusset",
  code: "IB125200",
  slug: "canvas-book-bag-gusset",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '10"W x 12"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB125200/IB125200_main.webp",
  description: "Canvas book bag with a 3-inch bottom gusset, made from 100% cotton canvas."
},
{
  id: "ib750",
  name: "Canvas Gusset Tote Bag",
  code: "IB750",
  slug: "canvas-gusset-tote-bag",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '15"W x 12"H x 4"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB750/IB750_main.webp",
  description: "Canvas gusset tote bag made from 12oz 100% cotton canvas with bottom and side gussets."
},
{
  id: "ib1200",
  name: "Canvas Big Tote Bag with Velcro Closure",
  code: "IB1200",
  slug: "canvas-big-tote-bag-with-velcro-closure",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '23"W x 17"H x 6"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB1200/IB1200_main.webp",
  description: "Large canvas tote bag with a Velcro closure, made from 12oz 100% cotton canvas with a bottom gusset."
},

{
  id: "ib125300",
  name: "Cotton Canvas Gusset Tote",
  code: "IB125300",
  slug: "cotton-canvas-gusset-tote",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '14"W x 15"H x 4"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB125300/IB125300_main.webp",
  description: "Cotton canvas gusset tote made from 12oz 100% cotton canvas with bottom and side gussets."
},
{
  id: "ib125400",
  name: "Canvas Jumbo Shopper Gusset Bag",
  code: "IB125400",
  slug: "canvas-jumbo-shopper-gusset-bag",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '14"W x 17"H x 7"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB125400/IB125400_main.webp",
  description: "Canvas jumbo shopper gusset bag made from 12oz 100% cotton canvas with bottom and side gussets."
},
{
  id: "ib1300",
  name: "Canvas Zipper Tote Bag (with Color Handles)",
  code: "IB1300",
  slug: "canvas-zipper-tote-bag-with-color-handles",
  category: "Tote Bags",
  material: "100% Cotton",
  size: '18"W x 14"H x 4.5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB1300/IB1300_main.webp",
  description: "Canvas zipper tote bag with color handles, made from 12oz 100% cotton with a bottom gusset."
},

{
  id: "ABW8820",
  name: "Elastic Carry Strap with Black Webbing Handle",
  code: "ABW8820",
  slug: "elastic-carry-strap-black-webbing-handle",
  category: "Blankets",
  material: "100% Polyester / Elastic",
  size: '16" x 12" x 14"',
  price: 1.20,
  originalPrice: 1.20,
  image: "assets/assets/images/products/blankets/IW8820/AB8820-29-Side.webp",
  description: "100% Polyester / Elastic carry strap with black webbing handle. Elastic strap, webbing handle, one size fits most. 16\" x 12\" x 14\". Do not wash or dry."
},
{
  id: "is200",
  name: "Cooler Lunch Box",
  code: "IS200",
  slug: "cooler-lunch-box",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '8.5"W x 10.5"H x 4"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS200/IS200-Royal.webp",
  description: "600D polyester insulated lunch box with aluminum foil lining. Holds 12 cans.",
  popular: false
},
{
  id: "is201",
  name: "Picnic Cooler Bag",
  code: "IS201",
  slug: "picnic-cooler-bag",
  category: "Non-Woven Bags",
  material: "300D Polyester",
  size: '10"W x 8"H x 6"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS201/IS201-Lime Green Heather-Black.webp",
  description: "300D polyestper insulated picnic cooler bag with PEVA lining. Holds 12 cans.",
  popular: false
},
{
  id: "is202",
  name: "Break Time Cooler Lunch Bag",
  code: "IS202",
  slug: "break-time-cooler-lunch-bag",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '9.5"W x 7.5"H x 6.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS202/IS202-Black Royal.webp",
  description: "600D polyester insulated lunch bag with PEVA lining. Holds 8 cans.",
  popular: false
},
{
  id: "is210",
  name: "Roosevelt Cooler Bag",
  code: "IS210",
  slug: "roosevelt-cooler-bag",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '10"W x 8"H x 7.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS210/IS210-Grey Black.webp",
  description: "600D polyester insulated cooler bag with PEVA lining. Holds 18 cans.",
  popular: false
},
{
  id: "is211",
  name: "Jefferson Cooler Bag",
  code: "IS211",
  slug: "jefferson-cooler-bag",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '9"W x 11.5"H x 7"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS211/IS211-Red Black.webp",
  description: "600D polyester insulated cooler bag with PEVA lining. Holds 20 cans.",
  popular: false
},
{
  id: "is212",
  name: "Washington Cooler Bag",
  code: "IS212",
  slug: "washington-cooler-bag",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '12.75"W x 9.5"H x 8.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS212/IS212-Red Black.webp",
  description: "600D polyester insulated cooler bag with PEVA lining. Holds 30 cans.",
  popular: false
},
{
  id: "is213",
  name: "Lincoln Cooler Bag",
  code: "IS213",
  slug: "lincoln-cooler-bag",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '11"W x 13"H x 7.25"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS213/IS213-Grey Black.webp",
  description: "600D polyester insulated cooler bag with PEVA lining. Holds 30 cans.",
  popular: false
},
{
  id: "is22",
  name: "Roll Duffel Bag",
  code: "IS22",
  slug: "roll-duffel-bag",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '18"W x 10"H x 10"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS22/IS22-Black.webp",
  description: "600D polyester duffel bag with front pocket, main zipper, and detachable shoulder strap.",
  popular: false
},
{
  id: "is220",
  name: "Cooler Lunch Tote",
  code: "IS220",
  slug: "cooler-lunch-tote",
  category: "Non-Woven Bags",
  material: "300D/600D Polyester",
  size: '15"W x 9.5"H x 5.75"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS220/IS220-Grey Black.webp",
  description: "Polyester insulated cooler tote bag with PEVA lining. Holds 12 cans.",
  popular: false
},
{
  id: "is230",
  name: "Everest Backpack Cooler",
  code: "IS230",
  slug: "everest-backpack-cooler",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '10.5"W x 14"H x 7.3"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS230/IS230-Black Grey.webp",
  description: "600D polyester backpack cooler with PEVA lining. Holds 24 cans.",
  popular: false
},
{
  id: "is231",
  name: "Essex Backpack Cooler",
  code: "IS231",
  slug: "essex-backpack-cooler",
  category: "Non-Woven Bags",
  material: "600D Poly Canvas",
  size: '10"W x 15"H x 7"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS231/IS231-Charcoal.webp",
  description: "600D poly canvas backpack cooler with PEVA lining. Holds 24 cans.",
  popular: false
},
{
  id: "is232",
  name: "Executive Work/Play Backpack",
  code: "IS232",
  slug: "executive-work-play-backpack",
  category: "Non-Woven Bags",
  material: "600D Poly Canvas",
  size: '12"W x 17.75"H x 5.25"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS232/IS232-Charcoal.webp",
  description: "600D poly canvas 2-in-1 backpack with laptop compartment and insulated cooler base.",
  popular: false
},
{
  id: "is233",
  name: "Hampton Backpack Cooler",
  code: "IS233",
  slug: "hampton-backpack-cooler",
  category: "Non-Woven Bags",
  material: "600D Poly Canvas",
  size: '8.25"W x 12.5"H x 6.25"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS233/IS233-Charcoal.webp",
  description: "600D poly canvas backpack cooler with PEVA lining. Holds 16 cans.",
  popular: false
},
{
  id: "is234",
  name: "Adventure Backpack Cooler",
  code: "IS234",
  slug: "adventure-backpack-cooler",
  category: "Non-Woven Bags",
  material: "600D Polyester",
  size: '9.75"W x 14.75"H x 4.75"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS234/IS234-Charcoal.webp",
  description: "600D polyester backpack cooler with PEVA lining. Holds 16 cans.",
  popular: false
},
{
  id: "is290",
  name: "Polyester 6 Can Cooler",
  code: "IS290",
  slug: "polyester-6-can-cooler",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '8"W x 6"H x 5.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS290/IS290-purple.webp",
  description: "210D polyester 6-can cooler bag with thermal foil lining and front pocket.",
  popular: false
},
{
  id: "is291",
  name: "Polyester Lunch Pack",
  code: "IS291",
  slug: "polyester-lunch-pack",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '7"W x 10"H x 4.5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS291/IS291-Navy Blue.webp",
  description: "210D polyester lunch pack bag with thermal foil lining and front pocket.",
  popular: false
},
{
  id: "is30",
  name: "Convenient Waterproof Backpack",
  code: "IS30",
  slug: "convenient-waterproof-backpack",
  category: "Non-Woven Bags",
  material: "230D Polyester",
  size: '15"W x 18"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/polyester-bags/IS30/IS30-Burgundy.webp",
  description: "Heavyweight 230D coated waterproof backpack with drawstring closure.",
  popular: false
},
{
  id: "is398",
  name: "Reversible Laptop Sleeve",
  code: "IS398",
  slug: "reversible-laptop-sleeve",
  category: "Non-Woven Bags",
  material: "Neoprene",
  size: '15"W x 11"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS398/IS398-Red.webp",
  description: "Reversible neoprene laptop sleeve that stretches to fit most laptop sizes.",
  popular: false
},
{
  id: "is60",
  name: "Foldable Canvas Sling Bag",
  code: "IS60",
  slug: "foldable-canvas-sling-bag",
  category: "Tote Bags",
  material: "Cotton Canvas",
  size: '19"W x 13"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS60/IS60-Natural.webp",
  description: "9 oz cotton canvas foldable sling bag with snap button closure.",
  popular: false
},
{
  id: "is52",
  name: "Colored Convention Tote Bag",
  code: "IS52",
  slug: "colored-convention-tote-bag",
  category: "Tote Bags",
  material: "7 oz Cotton Canvas",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS52/IS52-White.webp",
  description: "7 oz cotton canvas colored convention tote with 26-inch self handles.",
  popular: false
},
{
  id: "is52-rc",
  name: "Recycled Convention Tote Bag",
  code: "IS52-RC",
  slug: "recycled-convention-tote-bag",
  category: "Tote Bags",
  material: "Recycled Cotton Canvas",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS52-RC/IS52-RC-Natural.webp",
  description: "Recycled cotton canvas convention tote with 26-inch self handles and 7 oz weight.",
  popular: false
},
{
  id: "is52d",
  name: "Denim Convention Tote Bag",
  code: "IS52D",
  slug: "denim-convention-tote-bag",
  category: "Tote Bags",
  material: "Blue Denim",
  size: '15"W x 16"H',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS52D/IS52D-Denim.webp",
  description: "Blue denim convention tote bag with long 26-inch handles and 12 oz weight.",
  popular: false
},
{
  id: "is59",
  name: "Cotton Drawstring Backpack",
  code: "IS59",
  slug: "cotton-drawstring-backpack",
  category: "Non-Woven Bags",
  material: "8 oz Cotton Canvas",
  size: '15"W x 18"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS59/IS59-Natural.webp",
  description: "8 oz natural cotton canvas drawstring backpack with cinch closure and rope cord.",
  popular: false
},
{
  id: "is78",
  name: "Small Shopper Bag",
  code: "IS78",
  slug: "small-shopper-bag-is78",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '8"W x 10"H x 4"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS78/IS78-Navy Blue.webp",
  description: "80 GSM non-woven small shopper bag with full side and bottom gussets.",
  popular: false
},
{
  id: "is53",
  name: "Polyester Backpack",
  code: "IS53",
  slug: "polyester-backpack-is53",
  category: "Non-Woven Bags",
  material: "210D Polyester",
  size: '14"W x 19"H',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS53/IS53-Yellow.webp",
  description: "210D polyester backpack with zippered front pocket and drawstring closure.",
  popular: false
},
{
  id: "is55",
  name: "Large Grocery Bag",
  code: "IS55",
  slug: "large-grocery-bag-is55",
  category: "Tote Bags",
  material: "12 oz Cotton Canvas",
  size: '15"W x 18"H x 6"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS55/IS55-Natural.webp",
  description: "12 oz cotton canvas large grocery bag with full side and bottom gussets.",
  popular: false
},
{
  id: "ib1100",
  name: "Canvas Gusset Tote Bag w/ Color Handles",
  code: "IB1100",
  slug: "canvas-gusset-tote-bag-w-color-handles",
  category: "Tote Bags",
  material: "100% Cotton",
  size: '14"W x 12"H x 5.25"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB1100/IB1100_main.webp",
  description: "Canvas gusset tote bag with color handles, made from 12oz 100% cotton."
},
{
  id: "ib1400",
  name: "Canvas Standard Tote Bag",
  code: "IB1400",
  slug: "canvas-standard-tote-bag",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '17"W x 13"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB1400/IB1400_main.webp",
  description: "Canvas standard tote bag made from 12oz 100% cotton canvas with bottom and side gussets."
},
{
  id: "ib125800",
  name: "Small Canvas Deluxe Tote",
  code: "IB125800",
  slug: "small-canvas-deluxe-tote",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '18.5"W x 12"H x 5.5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB125800/IB125800_main.webp",
  description: "Small canvas deluxe tote made from 12oz 100% cotton canvas with a bottom gusset."
},
{
  id: "ib1500",
  name: "Large Canvas Deluxe Tote",
  code: "IB1500",
  slug: "large-canvas-deluxe-tote",
  category: "Tote Bags",
  material: "100% Cotton Canvas",
  size: '22"W x 16"H x 6"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB1500/IB1500_navy.webp",
  description: "Large canvas deluxe tote made from 12oz 100% cotton canvas with a bottom gusset."
},
{
  id: "iwb202",
  name: "Double Bottle Canvas Wine Tote",
  code: "IWB202",
  slug: "double-bottle-canvas-wine-tote",
  category: "Bottle Bags",
  material: "100% Cotton",
  size: '5.5"W x 10.5"H x 3"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/bottle-bags/IWB202/IWB202_main.webp",
  description: "Double bottle canvas wine tote made from 12 oz 100% cotton with a 13-inch handle."
},
{
  id: "ib125600",
  name: "Fancy Shopper with Color Stripe Bag",
  code: "IB125600",
  slug: "fancy-shopper-with-color-stripe-bag",
  category: "Tote Bags",
  material: "100% Cotton",
  size: '15"W x 16"H x 6"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IB125600/IB125600_main.webp",
  description: "Fancy shopper with color stripe design made from 100% cotton.",
},
{
  id: "is58",
  name: "Non Woven Two Tone Tote/Book Bag",
  code: "IS58",
  slug: "non-woven-two-tone-tote-book-bag-is58",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '11"W x 14"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS58/IS58-navy.webp",
  description: "90 GSM non-woven two-tone tote/book bag with shoulder strap and full gussets.",
  popular: false
},

{
  id: "is75",
  name: "Econo Tote Bag",
  code: "IS75",
  slug: "econo-tote-bag-is75",
  category: "Non-Woven Bags",
  material: "Non-Woven Fabric",
  size: '14.25"W x 15"H x 5"D',
  price: 35.00,
  originalPrice: 50.00,
  image: "assets/assets/images/products/non-woven/IS75/IS75-main.webp",
  description: "80 gsm non-woven tote bag with bottom gusset and 20-inch self handles.",
  popular: false
},
{
  id: "is13",
  name: "Faux Leather Handle Tote Bag",
  code: "IS13",
  slug: "faux-leather-handle-tote-bag",
  category: "Tote Bags",
  material: "12 oz Cotton Canvas",
  size: '16"W x 13"H x 5"D',
  price: 30.00,
  originalPrice: 45.00,
  image: "assets/assets/images/products/tote-bags/IS13/IS13-Natural.webp",
  description: "12 oz natural cotton canvas tote with stylish brown faux leather handles.",
  popular: false
},

{
  id: "ABW8700",
  name: "Fleece Throw Blanket",
  code: "ABW8700",
  slug: "fleece-throw-blanket",
  category: "Blankets",
  material: "100% Polyester Fleece",
  size: '50" x 60"',
  price: 10.52,

  image: "assets/assets/images/products/blankets/IW8700/8700-Red.webp",
  description: "Premium anti-pill fleece throw blanket. Perfect for corporate gifting and promotional events.",
  popular: false
},
{
  id: "ABW8701",
  name: "Fleece/Nylon Picnic Blanket",
  code: "ABW8701",
  slug: "fleece-nylon-picnic-blanket",
  category: "Blankets",
  material: "Polyester Fleece / Polyester Oxford with Polyurethane coating",
  size: '50" x 60"',
  price: 8.42,
  image: "assets/assets/images/products/blankets/IW8701/8701-Navy.webp",
  description: "Fleece/Nylon Picnic Blanket with easy-carry design that unfolds into a full-size picnic blanket. Features attached carry handles, quick close pockets, tubular binding, anti-pill fleece, and water repellent nylon.",
  popular: false
},
{
  id: "ABW8702",
  name: "Fleece/Nylon Print Picnic Blanket",
  code: "ABW8702",
  slug: "fleece-nylon-print-picnic-blanket",
  category: "Blankets",
  material: "Polyester Fleece / Polyester Oxford with Polyurethane coating",
  size: '50" x 60"',
  price: 16.84,
  image: "assets/assets/images/products/blankets/IW8702/8702-Blackwatch.webp",
  description: "Fleece/Nylon Print Picnic Blanket with easy-carry design that unfolds into a full-size picnic blanket. Features attached carry handles, quick close pockets, tubular binding, anti-pill fleece, and water repellent nylon.",
  popular: false
},
{
  id: "ABW8707",
  name: "Micro Coral Fleece Blanket",
  code: "ABW8707",
  slug: "micro-coral-fleece-blanket",
  category: "Blankets",
  material: "100% Polyester Micro Coral Fleece",
  size: '50" x 60"',
  price: 14.22,
  image: "assets/assets/images/products/blankets/IW8707/8707-Navy.webp",
  description: "Lightweight and velvety soft micro coral fleece blanket. 8.5-ounce, 100% polyester, 280 G/SM. Fully hemmed with matching polyester tricot binding. Clear vinyl zipper bag included.",
  popular: false
},
{
  id: "ABW8710",
  name: "Sweatshirt Blanket Throw",
  code: "ABW8710",
  slug: "sweatshirt-blanket-throw",
  category: "Blankets",
  material: "52/48 Poly/Cotton",
  size: '50" x 60"',
  price: 16.22,
  image: "assets/assets/images/products/blankets/IW8710/8710-Black.webp",
  description: "Sweatshirt blanket throw made from 52/48 Poly/Cotton. 50\" x 60\", 280 G/SM. Able to be screen printed or embroidered.",
  popular: false
},
{
  id: "ABW8711",
  name: "Value Fleece Blanket",
  code: "ABW8711",
  slug: "value-fleece-blanket",
  category: "Blankets",
  material: "100% Polar Fleece Fabric",
  size: '50" x 60"',
  price: 8.22,
  image: "assets/assets/images/products/blankets/IW8711/8711-Black.webp",
  description: "6.5-ounce, 100% Polar Fleece Fabric. 200 G/SM. 50\" x 60\". Matching whipstitch trim. Non-branded label/tag.",
  popular: false
},
{
  id: "ABW8712",
  name: "Micro Mink Sherpa Blankets",
  code: "ABW8712",
  slug: "micro-mink-sherpa-blankets",
  category: "Blankets",
  material: "100% Polyester (Faux Micro Mink / Faux Lambswool Sherpa)",
  size: '50" x 60"',
  price: 23.12,
  image: "assets/assets/images/products/blankets/IW8712/8712-Cream.webp",
  description: "Cozy fleece face that reverses to soft luxurious sherpa. Hidden 15\" zip pocket for easy embroidery access. 50\" x 60\". Machine wash & dry.",
  popular: false
},
{
  id: "ABW8718",
  name: "Fleece Roll Up Blanket",
  code: "ABW8718",
  slug: "fleece-roll-up-blanket",
  category: "Blankets",
  material: "100% Polyester Anti-Pill Fleece",
  size: '47" x 53"',
  price: 8.42,
  image: "assets/assets/images/products/blankets/IW8718/8718-Black.webp",
  description: "100% Polyester easy roll up blanket. 47\" x 53\". Anti-pill fleece, 180 G/SM. Trim has matching flap with pocket, handle, VELCRO® and whipstitch.",
  popular: false
},
{
  id: "ABW8721",
  name: "Mink Touch Luxury Blanket",
  code: "ABW8721",
  slug: "mink-touch-luxury-blanket",
  category: "Blankets",
  material: "100% Polyester Faux Mink",
  size: '50" x 60"',
  price: 16.84,
  image: "assets/assets/images/products/blankets/IW8721/8721-Black.webp",
  description: "100% Polyester Faux Mink. Weight: 300 g/sqm. Self hem decorative top stitch finish. 50\" x 60\". Vinyl zippered bag with mink touch card in pocket included.",
  popular: false
},
{
  id: "ABW8722",
  name: "Mink Touch Luxury Baby Blanket",
  code: "ABW8722",
  slug: "mink-touch-luxury-baby-blanket",
  category: "Blankets",
  material: "100% Polyester Faux Mink",
  size: '30" x 40"',
  price: 8.64,
  image: "assets/assets/images/products/blankets/IW8722/8722-Baby Blue.webp",
  description: "100% Polyester Faux Mink. Weight: 300 g/sqm. Self hem decorative top stitch finish. 30\" x 40\". Vinyl zippered bag with mink touch card in pocket included.",
  popular: false
},
{
  id: "ABW8723",
  name: "Mink Touch Luxury Robe",
  code: "ABW8723",
  slug: "mink-touch-luxury-robe",
  category: "Blankets",
  material: "100% Polyester Faux Mink",
  size: '60" x 72"',
  price: 33.68,
  image: "assets/assets/images/products/blankets/IW8723/8723-White.webp",
  description: "100% Polyester Faux Mink. Weight: 270 g/sqm. 48\" length. Full length shawl collar, belt loops, collar loop, 2 front pockets and matching belt. One Size Fits All.",
  popular: false
},
{
  id: "ABW8726",
  name: "Oversized Micro Mink Sherpa Blanket",
  code: "ABW8726",
  slug: "oversized-micro-mink-sherpa-blanket",
  category: "Blankets",
  material: "100% Polyester (Faux Micro Mink / Faux Lambswool Sherpa)",
  size: '60" x 72"',
  price: 33.68,
  image: "assets/assets/images/products/blankets/IW8726/8726-Gray.webp",
  description: "Cozy fleece face that reverses to soft luxurious sherpa. 220 g/sqm. Fully hemmed. Hidden zip pocket for easy embroidery access. 60\" x 72\". Machine wash & dry.",
  popular: false
},
{
  id: "ABW8727",
  name: "Oversized Mink Touch Blanket",
  code: "ABW8727",
  slug: "oversized-mink-touch-blanket",
  category: "Blankets",
  material: "100% Polyester Faux Mink",
  size: '60" x 72"',
  price: 23.68,
  image: "assets/assets/images/products/blankets/IW8727/8727-Black.webp",
  description: "Size: 60\" x 72\". Weight: 300 g/sm. Content: 100% Polyester Faux Mink. Trim: Finish self hem decorative top stitch finish. Machine wash & dry. Vinyl zippered bag with mink touch card in pocket included.",
  popular: false
},
{
  id: "ABW8729",
  name: "Frosted Sherpa Blanket",
  code: "ABW8729",
  slug: "frosted-sherpa-blanket",
  category: "Blankets",
  material: "100% Polyester Soft Printed",
  size: '50" x 60"',
  price: 21.58,
  image: "assets/assets/images/products/blankets/IW8729/8729-Grey.webp",
  description: "Frosted fleece sherpa with luxurious feel. 100% polyester soft printed blanket. Folded hem. 50\" x 60\". Machine wash & dry.",
  popular: false
},
{
  id: "ABW8730",
  name: "Faux Fur Sherpa Blanket",
  code: "ABW8730",
  slug: "faux-fur-sherpa-blanket",
  category: "Blankets",
  material: "100% Polyester (Faux Chinchilla / Faux Lambswool Sherpa)",
  size: '50" x 60"',
  price: 26.32,
  image: "assets/assets/images/products/blankets/IW8730/8730-Heather Gray.webp",
  description: "Snug faux chinchilla fur front that reverses to faux sherpa back. 100% polyester, one side faux chinchilla, other side faux lambswool sherpa. Concealed zipper hem in corner. 50\" x 60\". Machine wash & dry.",
  popular: false
},
{
  id: "ABWS99",
  name: "Small Clear Zippered Blanket Bag",
  code: "ABWS99",
  slug: "small-clear-zippered-blanket-bag",
  category: "Blankets",
  material: "Clear",
  size: '10.43" x 10.24" x 2.17"',
  price: 1.68,
  originalPrice: 1.68,
  image: "assets/assets/images/products/blankets/IWS99/CBBS-99Clear.webp",
  description: "Clear zip bag for blankets with rope handle. Fits style 8722. 10.43\" x 10.24\" x 2.17\". California Prop 65 Compliant. Do not wash or dry."
},
{
  id: "ABWM99",
  name: "Medium Clear Zippered Blanket Bag",
  code: "ABWM99",
  slug: "medium-clear-zippered-blanket-bag",
  category: "Blankets",
  material: "Clear",
  size: '14.96" x 12.99" x 2.36"',
  price: 2.00,
  originalPrice: 2.00,
  image: "assets/assets/images/products/blankets/IWM99/CBBM-99_Clear.webp",
  description: "Clear zip bag for blankets with rope handle. Fits styles 8700, 8707, 8710, 8711 and 8721. 14.96\" x 12.99\" x 2.36\". California Prop 65 Compliant. Do not wash or dry."
},
{
  id: "ABWL99",
  name: "Large Clear Zippered Blanket Bag",
  code: "ABWL99",
  slug: "large-clear-zippered-blanket-bag",
  category: "Blankets",
  material: "Clear",
  size: '14.96" x 12.99" x 3.54"',
  price: 2.10,
  originalPrice: 2.10,
  image: "assets/assets/images/products/blankets/IWL99/CBBL-99Clear.webp",
  description: "Clear zip bag for blankets with rope handle. Fits styles 8712, 8723 and 8727. 14.96\" x 12.99\" x 3.54\". California Prop 65 Compliant. Do not wash or dry."
},
{
  id: "ABWXL99",
  name: "Extra-Large Clear Zippered Blanket Bag",
  code: "ABWXL99",
  slug: "extra-large-clear-zippered-blanket-bag",
  category: "Blankets",
  material: "Clear",
  size: '15.35" x 15.35" x 4.72"',
  price: 2.42,
  originalPrice: 2.42,
  image: "assets/assets/images/products/blankets/IWXL99/CBBXL-99_Clear.webp",
  description: "Clear zip bag for blankets with rope handle. Fits styles 8726, 8729 and 8730. 15.35\" x 15.35\" x 4.72\". California Prop 65 Compliant. Do not wash or dry."
},

{
  id: "IT1003",
  name: "Premium Combed Cotton T-Shirt",
  code: "IT1003",
  slug: "premium-combed-cotton-tshirt",
  category: "T-Shirts",
  material: "100% Combed Cotton (30/s Yarn)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 6.00,
  image: "assets/assets/images/products/T-shirts/IT1003/1003-texas-orange-01.webp",
  description: "Ultra-soft 100% combed cotton tee crafted from fine 30/s yarn for a light, breathable feel. Side-stitched construction delivers lasting durability and shape retention — perfect for everyday wear or custom printing.",
  popular: false
},
{
  id: "IT1005",
  name: "Heavyweight Ringspun Cotton T-Shirt",
  code: "IT1005",
  slug: "heavyweight-ringspun-cotton-tshirt",
  category: "T-Shirts",
  material: "100% Ringspun Cotton (6.0 oz / 203 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 8.22,
  image: "assets/assets/images/products/T-shirts/IT1005/1005-black-01.webp",
  description: "Heavyweight 6.0 oz ringspun cotton blank tee built for high-volume screen printing and embroidery. The dense, durable fabric holds ink crisp and resists stretching on platens, while side-seam construction keeps prints aligned wash after wash.",
  popular: false
},
{
  id: "IT3130",
  name: "French Terry Sleeveless Hoodie",
  code: "IT3130",
  slug: "french-terry-sleeveless-hoodie",
  category: "Hoodies",
  material: "80% Cotton / 20% Polyester French Terry (8.0 oz / 271 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 19.4,
  image: "assets/assets/images/products/hoodies/IT3130/3130-royal-01.webp",
  description: "Lightweight 8.0 oz french terry sleeveless hoodie in an 80/20 cotton-poly blend. Athletic cut built for gyms, events, and streetwear, with a smooth print face and breathable flat terry interior.",
  popular: false
},
{
  id: "IT5001",
  name: "Heavyweight Pullover Fleece Hoodie",
  code: "IT5001",
  slug: "heavyweight-pullover-fleece-hoodie",
  category: "Hoodies",
  material: "Heavyweight Fleece",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 37.2,
  image: "assets/assets/images/products/hoodies/IT5001/5001-red-01.webp",
  description: "Generously cut heavyweight pullover fleece hoodie with an amazing feel. Features a lined hood, heavy drawstring cord, spandex ribbing at cuffs and hem, double-needle stitching throughout, and a generous pouch pocket.",
  popular: false
},
{
  id: "IT5108",
  name: "Premium Pullover Hoodie",
  code: "IT5108",
  slug: "premium-pullover-hoodie",
  category: "Hoodies",
  material: "80% Cotton / 20% Polyester Fleece (7.8 oz / 264 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 19.4,
  image: "assets/assets/images/products/hoodies/IT5108/5108-white-01.webp",
  description: "Premium 7.8 oz pullover hoodie with a 100% ringspun cotton face for a smooth print surface. Regular fit, self-fabric lined hood, heavy drawstring cord, spandex ribbing, and double-needle stitching throughout for lasting durability.",
  popular: false
},
{
  id: "IT5109",
  name: "Premium Full Zip Hoodie",
  code: "IT5109",
  slug: "premium-full-zip-hoodie",
  category: "Hoodies",
  material: "80% Cotton / 20% Polyester Fleece (7.8 oz / 264 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 22.2,
  image: "assets/assets/images/products/hoodies/IT5109/5109-new-navy-01.webp",
  description: "Premium 7.8 oz full zip hoodie in 80/20 cotton-poly fleece with a 100% ringspun cotton face for sharp prints. YKK metal zipper, fully lined hood with heavy drawstring, spandex ribbing, and double-needle stitching throughout.",
  popular: false
},
{
  id: "IT15001",
  name: "Ultra-Heavyweight 12oz Oversized Pullover Hoodie",
  code: "IT15001",
  slug: "ultra-heavyweight-12oz-oversized-pullover-hoodie",
  category: "Hoodies",
  material: "80% Cotton / 20% Polyester Fleece (12.0 oz / 407 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 38.7,
  image: "assets/assets/images/products/hoodies/IT15001/15001-natural-01.webp",
  description: "Ultra-heavyweight 12 oz oversized pullover hoodie in 80/20 cotton-poly fleece. The heaviest hoodie in the lineup, with a brushed interior for warmth, fully lined self-fabric hood, and street-ready urban silhouette built for custom decoration.",
  popular: false
},
{
  id: "ITP280",
  name: "Midweight Pullover Hoodie",
  code: "ITP280",
  slug: "midweight-pullover-hoodie",
  category: "Hoodies",
  material: "70% Cotton / 30% Polyester Fleece (8.8 oz / 298 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 21.6,
  image: "assets/assets/images/products/hoodies/ITP280/P280-gold-yellow-01.webp",
  description: "Midweight 8.8 oz blank pullover hoodie in 70/30 cotton-poly fleece. A versatile year-round weight with a smooth print-ready cotton face, self-fabric lined hood, spandex ribbing, and double-needle stitching for lasting durability.",
  popular: false
},
{
  id: "ITY300",
  name: "Youth Pullover Hoodie",
  code: "ITY300",
  slug: "youth-pullover-hoodie",
  category: "Hoodies",
  material: "70% Cotton / 30% Polyester Fleece (8.8 oz / 298 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 18.3,
  image: "assets/assets/images/products/hoodies/ITY300/Y300-maroon-burgundy-01.webp",
  description: "Youth-sized 8.8 oz blank pullover hoodie in 70/30 cotton-poly fleece. Built for school, team, and youth organization programs with a smooth print face, two-ply hood, and spandex-reinforced ribbing for lasting shape.",
  popular: false
},
{
  id: "ITCR280",
  name: "Midweight Crewneck Sweatshirt",
  code: "ITCR280",
  slug: "midweight-crewneck-sweatshirt",
  category: "Crewneck Sweatshirts",
  material: "70% Cotton / 30% Polyester Fleece (8.8 oz / 298 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 18.3,
  image: "assets/assets/images/products/sweatshirts/ITCR280/CR280-chocolate-01.webp",
  description: "Midweight 8.8 oz blank crewneck sweatshirt in 70/30 cotton-poly fleece. Seamless body for uninterrupted printing, set-in sleeves with two-needle coverstitching, and spandex ribbing for shape retention. Classic silhouette ready for screen printing and embroidery.",
  popular: false
},
{
  id: "ITSCNSS",
  name: "Crewneck Sweatshirt",
  code: "ITSCNSS",
  slug: "crewneck-sweatshirt",
  category: "Crewneck Sweatshirts",
  material: "50/50 Cotton/Poly (7.7 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 11.1,
  image: "assets/assets/images/products/sweatshirts/ITSCNSS/ITSCNSS-navyblue-01.webp",
  description: "Crewneck sweatshirt in a 50/50 cotton-poly blend. A classic silhouette with a smooth print surface, ready for screen printing, embroidery, and everyday wear.",
  popular: false
},
{
  id: "IT7770",
  name: "Fleece Short",
  code: "IT7770",
  slug: "fleece-short",
  category: "Fleece Shorts",
  material: "70% Cotton / 30% Polyester Fleece (8.8 oz / 280 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 18.3,
  image: "assets/assets/images/products/shorts/IT7770/7770-black-01.webp",
  description: "Midweight 8.8 oz fleece short in a 70/30 cotton-poly blend. Relaxed fit with an elasticated waistband, extended waist sizing, and a durable cotton face ideal for screen printing and embroidery.",
  popular: false
},
{
  id: "IT600MR",
  name: "Russel Athletic Ringspun Cotton T-Shirt 6.0 Oz",
  code: "IT600MR",
  slug: "russel-athletic-ringspun-cotton-tshirt",
  category: "T-Shirts",
  material: "100% Ringspun Cotton (6.0 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 4.4,
  image: "assets/assets/images/products/T-shirts/IT600MR/600MR-black-01.webp",
  description: "Russel Athletic 6.0 oz ringspun cotton t-shirt. A heavier-weight blank with a smooth print surface, built for screen printing, DTG, and embroidery.",
  popular: false
},
{
  id: "IT1001",
  name: "100% Cotton Ringspun T-Shirt 4.5 oz",
  code: "IT1001",
  slug: "cotton-ringspun-tshirt",
  category: "T-Shirts",
  material: "100% Cotton (4.5 oz, 30-Singles Ringspun)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 4.44,
  image: "assets/assets/images/products/T-shirts/IT1001/1001-red-01.webp",
  description: "100% cotton 4.5 oz t-shirt using only 30-single ringspun cotton for a great feel and superior print face. Ideal for screen printing and DTG.",
  popular: false
},
{
  id: "IT3903R",
  name: "Fruit of the Loom HD Cotton T-Shirt",
  code: "IT3903R",
  slug: "fruit-of-the-loom-hd-cotton-tshirt",
  category: "T-Shirts",
  material: "100% Cotton (HD Cotton)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 4.4,
  image: "assets/assets/images/products/T-shirts/IT3930R/3930R-burgundy-01.webp",
  description: "Fruit of the Loom HD Cotton t-shirt (style 3930R). A durable, high-density cotton blank with a smooth print surface built for screen printing, DTG, and embroidery.",
  popular: false
},
{
  id: "IT8801",
  name: "Fleece Jogger Pant",
  code: "IT8801",
  slug: "fleece-jogger-pant",
  category: "Joggers/Sweatpants",
  material: "70% Cotton / 30% Polyester Fleece (8.8 oz / 290 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 19.4,
  image: "assets/assets/images/products/pants/IT8801/8801-orange-01.webp",
  description: "Midweight 8.8 oz fleece jogger pant in a 70/30 cotton-poly blend. Unisex sizing with a tapered leg, cuffed rib bottoms, and an elasticated waistband with drawstring for adjustable fit.",
  popular: false
},
{
  id: "ITY5501",
  name: "Youth Fleece Jogger Pant",
  code: "ITY5501",
  slug: "youth-fleece-jogger-pant",
  category: "Joggers/Sweatpants",
  material: "70% Cotton / 30% Polyester Fleece (8.8 oz / 298 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 17.2,
  image: "assets/assets/images/products/pants/ITY5501/Y5501-black-01.webp",
  description: "Youth-sized 8.8 oz blank fleece jogger pants in 70/30 cotton-poly. Tapered fit with cuffed rib bottoms, elasticated waist, and off-seam pockets for flat decoration panels. Sizes XS-M ship without drawstring to meet children's safety standards.",
  popular: false
},
{
  id: "ITPNTS",
  name: "Sweatpants 7.7 oz 50/50",
  code: "ITPNTS",
  slug: "sweatpants-50-50",
  category: "Joggers/Sweatpants",
  material: "50% Cotton / 50% Polyester (7.7 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 11.0,
  image: "assets/assets/images/products/pants/ITPNTS/zjswpnts-navy-01.webp",
  description: "Sweatpants in a 50/50 cotton-poly blend (7.7 oz). Without drawstrings and without side/back pockets. A clean, classic silhouette ready for screen printing and embroidery.",
  popular: false
},
{
  id: "ITCMFL",
  name: "Camouflage Fleece Jogger Pant",
  code: "ITCMFL",
  slug: "camouflage-fleece-jogger-pant",
  category: "Joggers/Sweatpants",
  material: "70% Cotton / 30% Polyester Fleece (8.8 oz / 290 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 19.9,
  image: "assets/assets/images/products/pants/ITCMFL/8801cmfl-camouflage-01.webp",
  description: "Camouflage fleece jogger pant in a 70/30 cotton-poly blend (8.8 oz). Tapered leg with cuffed rib bottoms and an elasticated waistband with drawstring for adjustable fit.",
  popular: false
},
{
  id: "ITT180",
  name: "Ringspun Cotton Tank Top 5.5 oz",
  code: "ITT180",
  slug: "ringspun-cotton-tank-top",
  category: "Tank Tops",
  material: "100% Ringspun Cotton (5.5 oz, 20 Singles)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 3.2,
  image: "assets/assets/images/products/tanktops/ITT180/tt180-black-01.webp",
  description: "The TT180 tank is updated with a modern fit, featuring a rounded neck and designed with superior ring-spun cotton that acts as a blank canvas for printing. 5.5 oz., 100% ringspun cotton, 20 singles. Side seams, retail fit, Unisex sizing.",
  popular: false
},
{
  id: "ITZJHSS",
  name: "Full Zip Hoodie 7.7 oz 50/50",
  code: "ITZJHSS",
  slug: "full-zip-hoodie-50-50",
  category: "Hoodies",
  material: "50% Cotton / 50% Polyester (7.7 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 11.0,
  image: "assets/assets/images/products/hoodies/ITZJHSS/zjhss-nay.webp",
  description: "Full zip hoodie in a 50/50 cotton-poly blend (7.7 oz) without drawstrings. Classic silhouette ready for screen printing and embroidery.",
  popular: false
},
{
  id: "IA1000",
  name: "Signature Blend Tee",
  code: "IA1000",
  slug: "signature-blend-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "60% Ring-spun Combed Cotton / 40% Polyester (4.3 oz / 145 GSM)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 5.73,
  image: "assets/assets/images/products/T-shirts/IA1000/IA1000-royal_01.webp",
  description: "Premium 4.3 oz blended unisex tee in 60/40 ring-spun combed cotton and polyester. Smooth, durable, and built for customization.",
  popular: false
},
{
  id: "IA1003",
  name: "Vantage V-Neck Tee",
  code: "IA1003",
  slug: "vantage-v-neck-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (4.3 oz) – Heathers: 60/40 Cotton/Poly",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 6.33,
  image: "assets/assets/images/products/T-shirts/IA1003/IA1003-pink-01.webp",
  description: "Elevated everyday essential — the Vantage V-Neck Tee delivers a clean, modern silhouette with a 4.3 oz combed cotton face that takes ink and thread beautifully. Built for customization, ready for daily wear.",
  popular: false
},
{
  id: "IA1004",
  name: "Vantage Long Sleeve Tee",
  code: "IA1004",
  slug: "vantage-long-sleeve-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (4.3 oz) – Heathers: 60/40 Cotton/Poly",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 8.36,
  image: "assets/assets/images/products/T-shirts/IA1004/IA1004-neon-yellow-01.webp",
  description: "Layer-ready staple — the Vantage Long Sleeve Tee brings a refined 4.3 oz combed cotton face to a classic long-sleeve silhouette. Built to print, built to last.",
  popular: false
},
{
  id: "IA1005",
  name: "Sculpt Fitted Tee",
  code: "IA1005",
  slug: "sculpt-fitted-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (4.3 oz) – Heathers: 60/40 Cotton/Poly",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 4.42,
  image: "assets/assets/images/products/T-shirts/IA1005/IA1005-burgundy-01.webp",
  description: "Tailored to move — the Sculpt Fitted Tee is cut for a flattering women's silhouette in a smooth 4.3 oz combed cotton blend. Made to print, made to fit.",
  popular: false
},
{
  id: "IA1007",
  name: "Sprout Youth Tee",
  code: "IA1007",
  slug: "sprout-youth-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (4.3 oz) – Heathers: 60/40 Cotton/Poly",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 4.67,
  image: "assets/assets/images/products/T-shirts/IA1007/IA1007-navy-01.webp",
  description: "Built for the next generation — the Sprout Youth Tee brings a soft 4.3 oz combed cotton face to a kid-sized silhouette. Ready for school prints, team graphics, and everyday play.",
  popular: false
},
{
  id: "IA1010",
  name: "Velocity Performance Tee",
  code: "IA1010",
  slug: "velocity-performance-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Polyester (4.3 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 6.56,
  image: "assets/assets/images/products/T-shirts/IA1010/IA1010-moss-green-01.webp",
  description: "Engineered for movement — the Velocity Performance Tee is spun from 100% polyester with a 4.3 oz hand feel that wicks, breathes, and holds vibrant color. Built for training, teamwear, and high-energy events.",
  popular: false
},
{
  id: "IA1133",
  name: "Rebel Crop Tee",
  code: "IA1133",
  slug: "rebel-crop-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (4.3 oz) – Heathers: 60/40 Cotton/Poly",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 5.56,
  image: "assets/assets/images/products/T-shirts/IA1133/IA1133-powder-blue-01.webp",
  description: "Streetwear energy in a cropped silhouette — the Rebel Crop Tee is cut from the same soft, breathable 4.3 oz jersey as our signature blanks. Relaxed fit, elevated attitude.",
  popular: false
},
{
  id: "IA1450",
  name: "Monolith Heavyweight Tee",
  code: "IA1450",
  slug: "monolith-heavyweight-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (6.5 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 8.89,
  image: "assets/assets/images/products/T-shirts/IA1450/IA1450-charcoal-01.webp",
  description: "Built like a cornerstone — the Monolith Heavyweight Tee uses premium 6.5 oz cotton for a substantial, luxury hand feel that holds its shape and never feels thin. Structured drape, reinforced seams, and a smooth print-ready face make it the perfect canvas for custom work or everyday wear.",
  popular: false
},
{
  id: "IA5000",
  name: "Vintage Dye Premium Tee",
  code: "IA5000",
  slug: "vintage-dye-premium-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (6.0 oz / 200 GSM, Side Seam)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 10.00,
  image: "assets/assets/images/products/T-shirts/IA5000/IA5000-black-01.webp",
  description: "Each piece tells its own story — the Vintage Dye Premium Tee is cut from 6 oz side-seam cotton and treated with a unique garment over-dye process that gives every shirt a one-of-a-kind character. Expect slight variations in color and shade; they're not flaws, they're the signature.",
  popular: false
},
{
  id: "IA5001",
  name: "Terra Mineral Wash Tee",
  code: "IA5001",
  slug: "terra-mineral-wash-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (6.0 oz / 200 GSM, Side Seam)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 10.67,
  image: "assets/assets/images/products/T-shirts/IA5001/IA5001-earth-01.webp",
  description: "Earthy, textured, and unmistakably yours — the Terra Mineral Wash Tee is built on a 6 oz side-seam cotton base and finished with a mineral wash that gives every piece a soft, lived-in character. Subtle shade variations from lot to lot are part of the process, not a defect.",
  popular: false
},
{
  id: "IA8001",
  name: "Tactical Elite Performance Polo",
  code: "IA8001",
  slug: "tactical-elite-performance-polo",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Polyester (5.2 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 13.33,
  image: "assets/assets/images/products/T-shirts/IA8001/IA8001-royal-01.webp",
  description: "Field-tested, boardroom-ready — the Tactical Elite Performance Polo is built from 5.2 oz performance polyester with advanced moisture-wicking, anti-odor technology, and UPF 40+ sun protection. Whether you're on the course or on the clock, it delivers breathable, uncompromised performance all day.",
  popular: false
},
{
  id: "IA1122",
  name: "Bloom Crop Hoodie",
  code: "IA1122",
  slug: "bloom-crop-hoodie",
  category: "Hoodies",
  group: "Apparel",
  material: "60% Cotton / 40% Polyester Fleece (7.8 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 13.33,
  image: "assets/assets/images/products/hoodies/IA1122/IA1122-red-01.webp",
  description: "Soft fleece, cropped cut, everyday cool — the Bloom Crop Hoodie pairs a cozy 7.8 oz cotton-poly blend with a relaxed silhouette made for layering. Designed for girls who move fast and dress smart.",
  popular: false
},
{
  id: "IA2011",
  name: "Meridian Fleece Hoodie",
  code: "IA2011",
  slug: "meridian-fleece-hoodie",
  category: "Hoodies",
  group: "Apparel",
  material: "60% Cotton / 40% Polyester Fleece (8.4 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 19.00,
  image: "assets/assets/images/products/hoodies/IA2011/IA2011-royal-01.webp",
  description: "Warmth, meet durability — the Meridian Fleece Hoodie is built from an 8.4 oz cotton-poly blend with a soft brushed interior and a relaxed unisex fit. Designed for layering, made to last through cold seasons and high-volume decoration.",
  popular: false
},
{
  id: "IA2013",
  name: "Meridian Fleece Crew",
  code: "IA2013",
  slug: "meridian-fleece-crew",
  category: "Crewneck Sweatshirts",
  group: "Apparel",
  material: "60% Cotton / 40% Polyester Fleece (8.4 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 22.22,
  image: "assets/assets/images/products/sweatshirts/IA2013/IA2013-irish-green-01.webp",
  description: "Warmth with a clean finish — the Meridian Fleece Crew is built on the same trusted 8.4 oz cotton-poly fleece as our hoodies, cut into a classic crewneck silhouette. Soft brushed interior, durable construction, and ready for layering or standalone wear.",
  popular: false
},
{
  id: "IA11001",
  name: "Ember Burnout Hoodie",
  code: "IA11001",
  slug: "ember-burnout-hoodie",
  category: "Hoodies",
  group: "Apparel",
  material: "60% Cotton / 40% Polyester Fleece (9.0 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 21.11,
  image: "assets/assets/images/products/hoodies/IA11001/IA11001-black-01.webp",
  description: "Made to fade — the Ember Burnout Hoodie pairs a warm 9 oz cotton-poly fleece with a unique burnout finish that gives every piece a soft, lived-in look. Durable construction, relaxed unisex fit, and ready for custom decoration.",
  popular: false
},
{
  id: "IA11005",
  name: "Nantucket Fleece Hoodie",
  code: "IA11005",
  slug: "nantucket-fleece-hoodie",
  category: "Hoodies",
  group: "Apparel",
  material: "60% Cotton / 40% Polyester Fleece (9.0 oz)",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 21.11,
  image: "assets/assets/images/products/hoodies/IA11005/IA11005-salt-and-pepper-01.webp",
  description: "Coastal-inspired and built for warmth — the Nantucket Fleece Hoodie is cut from a substantial 9 oz cotton-poly blend with a soft brushed interior. Relaxed unisex fit, durable construction, and a classic Salt & Pepper or Black finish that layers effortlessly.",
  popular: false
},
{
  id: "IA1001",
  name: "Signature Premium Tee",
  code: "IA1001",
  slug: "signature-premium-tee",
  category: "T-Shirts",
  group: "Apparel",
  material: "100% Cotton (4.3 oz) – Heathers: 60/40 Cotton/Poly",
  size: 'S - XL (2XL, 3XL, 4XL, 5XL available)',
  price: 5.73,
  image: "assets/assets/images/products/T-shirts/IA1001/IA1001-peach-01.webp",
  description: "Everyday luxury, refined — the Signature Premium Tee is spun from ring-spun combed cotton and finished with an enzyme wash for a smooth, lived-in softness that only gets better with every wash. A wardrobe staple built to last.",
  popular: false
},
{
  id: "ibcm1300",
  isBelpromo: true,
  name: "13 oz Ceramic Coffee Mug ",
  code: "IBCM1300",
  slug: "ceramic-campfire-coffee-mugs-13-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.4375"H x 4"R x 3"Base',
  price: 3.06,
  image: "assets/assets/images/products/ceramic mugs/IBCM1300/IBCM1300-White.webp",
  description: "Premium 13 oz stoneware campfire mug featuring UV DTF printing for vibrant, long-lasting designs.",
  popular: true
},
{
  id: "ibcms7102",
  isBelpromo: true,
  name: "11 oz Full Color Glossy Photo Mug", 
  code: "IBCMS7102",
  slug: "11-oz-full-color-glossy-photo-mug",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.5" W x 3.75" H x 3" R',
  price: 4.20,
  image: "assets/assets/images/products/ceramic mugs/IBCMS7102/IBCMS7102-White.webp",
  description: "Glossy white ceramic mug with a large imprint area and comfortable curved handle, perfect for vibrant full-color photo sublimation.",
  popular: false
},

{
  id: "ibcm7102",
  isBelpromo: true,
  name: "Traditional Ceramic Custom Mug - 11 oz",
  code: "IBCM7102",
  slug: "traditional-ceramic-custom-mug-11-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.10"W x 3.75"H x 3.15"B',
  price: 1.75,
  image: "assets/assets/images/products/ceramic mugs/IBCM7102/IBCM7102-Pink.webp",
  description: "Traditional 11 oz ceramic mug in seventeen vibrant colors, featuring a glossy exterior, matching interior, and a comfortable curved handle.",
  popular: true
},
{
  id: "ibcm7102m",
  isBelpromo: true,
  name: "Metallic Ceramic Custom Mug - 11 oz",
  code: "IBCM7102M",
  slug: "metallic-ceramic-custom-mug-11-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.10"W X 3.75"H X 3.15"B',
  price: 1.85,
  image: "assets/assets/images/products/ceramic mugs/IBCM7102M/IBCM7102M-Green.webp",
  description: "11 oz metallic ceramic custom mug with a glossy finish and a large imprint area, perfect for vibrant branding.",
  popular: false
},

{
  id: "ibcm5000",
  isBelpromo: true,
  name: "16 oz Bistro Glossy Personalized Coffee Mug",
  code: "IBCM5000",
  slug: "16-oz-bistro-glossy-personalized-coffee-mug",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '2.1"W x 4.1"H x 3.9"Rim',
  price: 3.10,
  image: "assets/assets/images/products/ceramic mugs/IBCM5000/IBCM5000-Maroon.webp",
  description: "Bistro-style 16 oz wide body ceramic mug with a glossy vibrant finish and high-curved grip, perfect for easy grab-n-go promotional branding.",
  popular: true
},
{
  id: "ibcm5003",
  isBelpromo: true,
  name: "Two-Tone Ceramic Custom Mug - 16 oz",
  code: "IBCM5003",
  slug: "two-tone-ceramic-custom-mug-16-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.1"H x 3.9"Rim x 2.1"W',
  price: 2.69,
  image: "assets/assets/images/products/ceramic mugs/IBCM5003/IBCM5003-White.webp",
  description: "Bistro-style 16 oz wide body mug featuring a sleek two-tone design with a black exterior and bright colored interior, perfect for a vibrant promotional look.",
  popular: true
},
{
  id: "ibcmst2900",
  isBelpromo: true,
  name: "Miami Two-Tone Personalized Bistro Mug - 16 oz",
  code: "IBCMST2900",
  slug: "miami-two-tone-personalized-bistro-mug-16-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.5" H x 3.75" W',
  price: 3.90,
  image: "assets/assets/images/products/ceramic mugs/IBCMST2900/IBCMST2900-Black.webp",
  description: "Miami 16 oz two-tone bistro mug with a vibrant color interior, clean white exterior, and color-matching grip.",
  popular: false
},
{
  id: "ibcmbm96",
  isBelpromo: true,
  name: "Tankard Beer Mug - 17 oz",
  code: "IBCMBM96",
  slug: "tankard-beer-mug-17-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.5" W x 5" H x 4" B',
  price: 5.64,
  image: "assets/assets/images/products/ceramic mugs/IBCM96/IBCM96-Natural.webp",
  description: "Personalized 17 oz tankard beer mug made of natural coated stoneware, perfect for corporate events or gifting.",
  popular: false
},
{
  id: "ibcm1039",
  isBelpromo: true,
  name: "Caldwell 15 oz Cork Base Ceramic Mug",
  code: "IBCM1039",
  slug: "caldwell-15-oz-cork-base-ceramic-mug",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.25"W x 4.5"H x 3.25"B',
  price: 4.57,
  image: "assets/assets/images/products/ceramic mugs/IBCM1039/IBCM1039-Red.webp",
  description: "15 oz ceramic mug featuring a unique cork base, matte exterior, glossy interior, and a modern square handle for a stylish grip.",
  popular: false
},
{
  id: "ibcm599",
  isBelpromo: true,
  name: "Curved Java Custom Coffee Mug - 12 oz",
  code: "IBCM599",
  slug: "curved-java-custom-coffee-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.125"H x 3.25"R x 4.75"W',
  price: 2.94,
  image: "assets/assets/images/products/ceramic mugs/IBCM599/IBCM599-Teal.webp",
  description: "Smooth molded 12 oz ceramic mug with a glossy vibrant exterior and high-curved grip, perfect for easy grab-n-go branding.",
  popular: false
},
{
  id: "ibcm1038",
  isBelpromo: true,
  name: "Rexburg 10 oz Stack-N-Sip Mug",
  code: "IBCM1038",
  slug: "rexburg-10-oz-stack-n-sip-mug",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.5" W x 3.25" H x 2.75" B',
  price: 2.47,
  image: "assets/assets/images/products/ceramic mugs/IBCM1038/IBCM1038-Blue.webp",
  description: "Compact and stylish 10 oz. mug designed for convenient stacking and everyday use, featuring a glossy colored exterior and white interior.",
  popular: false
},
{
  id: "ibcm1015",
  isBelpromo: true,
  name: "Personalized Ceramic Mug - 15 oz",
  code: "IBCM1015",
  slug: "personalized-ceramic-mug-15-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.9"W x 4.5"H x 3.3"Rim',
  price: 3.17,
  image: "assets/assets/images/products/ceramic mugs/IBCM1015/IBCM1015-Green.webp",
  description: "Large 15 oz ceramic mug with a glossy color exterior and matching interior, featuring a comfortable C-curved handle for easy gripping.",
  popular: false
},
{
  id: "ibcm1036",
  isBelpromo: true,
  name: "Matte 16 oz Stackable Ceramic Mug",
  code: "IBCM1036",
  slug: "matte-16-oz-stackable-ceramic-mug",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.75"W x 3.5"H x 3.5"B',
  price: 4.13,
  image: "assets/assets/images/products/ceramic mugs/IBCM1036/IBCM1036-White.webp",
  description: "Stylish 16 oz matte ceramic mug with a glossy color interior, designed with a stackable shape for easy storage and modern appeal.",
  popular: false
},
{
  id: "ibcm1301",
  isBelpromo: true,
  name: "Ceramic Campfire Coffee Mug - 7.5 oz",
  code: "IBCM1301",
  slug: "ceramic-campfire-coffee-mug-7-5-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.5"W x 2.5"H x 2.75"B',
  price: 3.28,
  image: "assets/assets/images/products/ceramic mugs/IBCM1301/IBCM1301-Black.webp",
  description: "Sturdy 7.5 oz tin cup style ceramic mug with a slightly flared top to prevent spills and a speckled finish for a rustic campfire look.",
  popular: false
},
{
  id: "ibcm1600",
  isBelpromo: true,
  name: "Ceramic Cappuccino Custom Mug - 18 oz",
  code: "IBCM1600",
  slug: "ceramic-cappuccino-custom-mug-18-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.5"H x 5.9"R x 2"B',
  price: 4.27,
  image: "assets/assets/images/products/ceramic mugs/IBCM1600/IBCM1600-Maroon.webp",
  description: "Bowl-shaped 18 oz ceramic soup mug with a thick curved grip and glossy vibrant exterior, perfect for cozy promotional gifting.",
  popular: false
},
{
  id: "ibcm1035",
  isBelpromo: true,
  name: "Speckle Glazed Two Tone Ceramic Mug 17 oz",
  code: "IBCM1035",
  slug: "speckle-glazed-two-tone-ceramic-mug-17-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.15"W x 5.25"H x 2.75"B',
  price: 4.42,
  image: "assets/assets/images/products/ceramic mugs/IBCM1035/IBCM1035-Black.webp",
  description: "Unique 17 oz ceramic mug featuring a speckled matte top finish with a neutral bottom and a glossy color interior.",
  popular: false
},
{
  id: "ibcm1009",
  isBelpromo: true,
  name: "Two Tone Glossy Pottery Custom Coffee Mug 12 oz",
  code: "IBCM1009",
  slug: "two-tone-glossy-pottery-custom-coffee-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.25"W x 3.5"H',
  price: 3.90,
  image: "assets/assets/images/products/ceramic mugs/IBCM1009/IBCM1009-Cobalt Blue.webp",
  description: "Classic 12 oz ceramic diner mug featuring a glazed two-tone design with a contrasting black rim, perfect for custom branding.",
  popular: false
},
{
  id: "ibcm1021",
  isBelpromo: true,
  name: "Admiral Ceramic Mug 16 oz",
  code: "IBCM1021",
  slug: "admiral-ceramic-mug-16-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.5"W X 4.5"H X 2.25"B',
  price: 4.10,
  image: "assets/assets/images/products/ceramic mugs/IBCM1021/IBCM1021-White.webp",
  description: "Admiral 16 oz ceramic mug featuring a pottery-like glaze finish with an artisan bottom and comfortable grip, perfect for cozy drinks.",
  popular: false
},
{
  id: "ibcm7105",
  isBelpromo: true,
  name: "Glossy Ceramic Custom Mug - 16 oz",
  code: "IBCM7105",
  slug: "glossy-ceramic-custom-mug-16-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.375"Brim x 4.75"H',
  price: 3.52,
  image: "assets/assets/images/products/ceramic mugs/IBCM7105/IBCM7105-Blue.webp",
  description: "Mocha 16 oz large coffee mug with a glossy vibrant exterior and high curved grip for easy grab-n-go handling.",
  popular: false
},
{
  id: "ibcm1255",
  isBelpromo: true,
  name: "Two-Tone Personalized Coffee Mug - 12 oz",
  code: "IBCM1255",
  slug: "two-tone-personalized-coffee-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.75"W x 4.25"H',
  price: 3.28,
  image: "assets/assets/images/products/ceramic mugs/IBCM1255/IBCM1255-Black.webp",
  description: "Two-tone 12 oz ceramic mug featuring a classic white exterior and a vibrant colored interior, offering a wide imprint area for branding.",
  popular: false
},
{
  id: "ibexp12set",
  isBelpromo: true,
  name: "Espresso Cups with Saucers Set - 3 oz",
  code: "IBEXP12SET",
  slug: "espresso-cups-with-saucers-set-3-oz",
  category: "Ceramic Mugs",
  material: "Porcelain",
  size: '2.4"H x 2.15"Rim x 2"Base',
  price: 4.92,
  image: "assets/assets/images/products/ceramic mugs/IBEXP12SET/IBEXP12SET-White.webp",
  description: "Elegant 3 oz white porcelain espresso cup and saucer set, perfect for adding a touch of class to your promotional coffee breaks.",
  popular: false
},
{
  id: "ibcm1025",
  isBelpromo: true,
  name: "Nebula Speckled Clay Coffee Mug - 16 oz",
  code: "IBCM1025",
  slug: "nebula-speckled-clay-coffee-mug-16-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.5"W x 5"H',
  price: 4.83,
  image: "assets/assets/images/products/ceramic mugs/IBCM1025/IBCM1025-Mint.webp",
  description: "Nebula 16 oz ceramic mug with a matte exterior, speckle accents, and a pottery-like glaze finish for a rustic, artisan feel.",
  popular: false
},
{
  id: "ibcm1031",
  isBelpromo: true,
  name: "Ocean Pines Speckled Clay Bistro Mug",
  code: "IBCM1031",
  slug: "ocean-pines-speckled-clay-bistro-mug",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.75”W x 4.6”H',
  price: 3.90,
  image: "assets/assets/images/products/ceramic mugs/IBCM1031/IBCM1031-Burnt Orange.webp",
  description: "17 oz speckled bistro-style ceramic mug with a clay bottom accent and an easy comfort grip for a cozy drinking experience.",
  popular: false
},
{
  id: "ibcm1029",
  isBelpromo: true,
  name: "Sesame Speckled Two Tone Coffee Mug - 10 oz",
  code: "IBCM1029",
  slug: "sesame-speckled-two-tone-coffee-mug-10-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.5"W x 4.25"H',
  price: 2.76,
  image: "assets/assets/images/products/ceramic mugs/IBCM1029/IBCM1029-Lime Green.webp",
  description: "10 oz ceramic mug featuring a unique sesame speckle outer finish and an easy comfort grip, perfect for cozy hot drinks.",
  popular: false
},

{
  id: "ibcm1200",
  isBelpromo: true,
  name: "Glossy Ceramic Latte Custom Coffee Mug 12 oz",
  code: "IBCM1200",
  slug: "glossy-ceramic-latte-custom-coffee-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4"H x 3.7"R x 2.56"B',
  price: 2.91,
  image: "assets/assets/images/products/ceramic mugs/IBCM1200/IBCM1200-Red.webp",
  description: "Latte 12 oz ceramic mug with a unique shape, glossy vibrant exterior, and high curved grip for easy grab-n-go handling.",
  popular: false
},
{
  id: "ibcm15tt",
  isBelpromo: true,
  name: "Glossy Two-Tone Personalized Ceramic Mug 15 oz",
  code: "IBCM15TT",
  slug: "glossy-two-tone-personalized-ceramic-mug-15-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.5"H x 3.3"Rim x 4.9"W',
  price: 3.99	,
  image: "assets/assets/images/products/ceramic mugs/IBCM15TT/IBCM15TT-Green.webp",
  description: "15 oz two-tone ceramic mug with a glossy white exterior and vibrant color interior, featuring an easy comfort grip C-curved handle.",
  popular: false
},
{
  id: "ibcm5018",
  isBelpromo: true,
  name: "Stackable Ceramic Mug - 12 oz",
  code: "IBCM5018",
  slug: "stackable-ceramic-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Ceramics",
  size: '3.25"W x 4"H x 3"B',
  price: 3.90,
  image: "assets/assets/images/products/ceramic mugs/IBCM5018/IBCM5018-White.webp",
  description: "12 oz stackable ceramic mug with a matte grey finish and a pop color interior, designed for convenient and stylish storage.",
  popular: false
},
{
  id: "ibcm5021",
  isBelpromo: true,
  name: "Marble Glaze Ceramic Mug - 10 oz",
  code: "IBCM5021",
  slug: "marble-glaze-ceramic-mug-10-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.25"W x 4.25"H x 2.25"B',
  price: 1.43,
  image: "assets/assets/images/products/ceramic mugs/IBCM5021/IBCM5021-Blue.webp",
  description: "10 oz ceramic mug featuring a unique marble glaze finish on the outside and a smooth glossy white interior.",
  popular: false
},
{
  id: "ibexp14set",
  isBelpromo: true,
  name: "Porcelain Espresso Cups with Saucer - 2.5 oz",
  code: "IBEXP14SET",
  slug: "porcelain-espresso-cups-with-saucer-2-5-oz",
  category: "Ceramic Mugs",
  material: "Porcelain",
  size: '2.25"H x 2.25"Rim x 1.25"Base',
  price: 4.92,
  image: "assets/assets/images/products/ceramic mugs/IBEXP14SET/IBEXP14SET-White.webp",
  description: "Elegant 2.5 oz white porcelain espresso cup and saucer set, perfect for a refined coffee experience.",
  popular: false
},
{
  id: "ibexp10set",
  isBelpromo: true,
  name: "Espresso Cups with Saucer Set - 2.75 oz",
  code: "IBEXP10SET",
  slug: "espresso-cups-with-saucer-set-2-75-oz",
  category: "Ceramic Mugs",
  material: "Porcelain",
  size: '2.25"H x 2.5"Rim x 1.6"Base',
  price: 4.92,
  image: "assets/assets/images/products/ceramic mugs/IBEXP10SET/IBEXP10SET-White.webp",
  description: "Classic 2.75 oz white porcelain espresso cup and saucer set, perfect for serving rich, concentrated coffee.",
  popular: false
},
{
  id: "ibcm1032",
  isBelpromo: true,
  name: "Stackable Ceramic Mug - 14 oz",
  code: "IBCM1032",
  slug: "stackable-ceramic-mug-14-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4"W x 3.5"H',
  price: 2.51	,
  image: "assets/assets/images/products/ceramic mugs/IBCM1032/IBCM1032-White.webp",
  description: "Modern 14 oz stackable ceramic mug designed for easy storage and everyday convenience, perfect for hot beverages.",
  popular: false
},
{
  id: "ibcm7101",
  isBelpromo: true,
  name: "Matte Two-Tone Coffee Mug - 11 oz",
  code: "IBCM7101",
  slug: "matte-two-tone-coffee-mug-11-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.5 "W x 3.75"H',
  price: 3.28,
  image: "assets/assets/images/products/ceramic mugs/IBCM7101/IBCM7101-Orange.webp",
  description: "Stylish 11 oz black matte coffee mug with a vibrant color interior and an easy comfort grip C-curved handle.",
  popular: false
},
{
  id: "ibcm6000",
  isBelpromo: true,
  name: "Two Tone Latte Personalized Mug - 13 oz",
  code: "IBCM6000",
  slug: "two-tone-latte-personalized-mug-13-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.75"W x 4.25"H',
  price: 3.99,
  image: "assets/assets/images/products/ceramic mugs/IBCM6000/IBCM6000-Cobalt Blue.webp",
  description: "13 oz two-tone latte mug with a smooth white exterior and a vibrant color interior, perfect for custom branding.",
  popular: false
},
{
  id: "ibcm1203",
  isBelpromo: true,
  name: "Two-Tone Latte Custom Mug - 12 oz",
  code: "IBCM1203",
  slug: "two-tone-latte-custom-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '2.4"W x 4"H x 3.7"Rim',
  price: 3.17,
  image: "assets/assets/images/products/ceramic mugs/IBCM1203/IBCM1203-Yellow.webp",
  description: "12 oz two-tone latte mug with a unique shape, black matte exterior, glossy colored interior, and high curved grip.",
  popular: false
},
{
  id: "ibcms15tt",
  isBelpromo: true,
  name: "Glossy Two-Tone Custom Photo Mug - 15 oz",
  code: "IBCMS15TT",
  slug: "glossy-two-tone-custom-photo-mug-15-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.5"H x 3.25"R x 4.9"B',
  price: 6.02,
  image: "assets/assets/images/products/ceramic mugs/IBCMS15TT/IBCMS15TT-Green.webp",
  description: "15 oz two-tone photo sublimation ceramic mug with a glossy white exterior and vibrant colored interior, perfect for full-color branding.",
  popular: false
},
{
  id: "ibcmcp01",
  isBelpromo: true,
  name: "Bistro Vitrified Porcelain Mug - 11 oz",
  code: "IBCMCP01",
  slug: "bistro-vitrified-porcelain-mug-11-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4"H x 3.35"Rim x 2"Base',
  price: 6.15,
  image: "assets/assets/images/products/ceramic mugs/IBCMP01/IBCMP01-White.webp",
  description: "Classic 11 oz bistro-style vitrified porcelain mug, featuring fully customizable imprint areas for your branding.",
  popular: false
},
{
  id: "ibcm99268",
  isBelpromo: true,
  name: "El Grande Two Tone Glossy Coffee Mug - 15 oz",
  code: "IBCM99268",
  slug: "el-grande-two-tone-glossy-coffee-mug-15-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.9"W x 4.5"H x 3.3"Rim',
  price: 1.79,
  image: "assets/assets/images/products/ceramic mugs/IBCM99268/IBCM99268-Black.webp",
  description: "Grande 15 oz wide body ceramic mug with a two-toned glossy vibrant exterior and bright white interior, perfect for promotional branding.",
  popular: false
},
{
  id: "ibcm1016",
  isBelpromo: true,
  name: "El Grande Matte Ceramic Personalized Mug - 20 oz",
  code: "IBCM1016",
  slug: "el-grande-matte-ceramic-personalized-mug-20-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.5"W X 5"H X 2.75"B',
  price: 4.10,
  image: "assets/assets/images/products/ceramic mugs/IBCM1016/IBCM1016-Beige.webp",
  description: "20 oz Grande wide body ceramic mug with a smooth matte exterior, matching interior, and easy comfort grip.",
  popular: false
},
{
  id: "ibcm1019",
  isBelpromo: true,
  name: "Drip Ceramic Personalized Mug - 17 oz",
  code: "IBCM1019",
  slug: "drip-ceramic-personalized-mug-17-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.80"W X 4.5"H X 2.25"B',
  price: 4.18,
  image: "assets/assets/images/products/ceramic mugs/IBCM1019/IBCM1019-Black.webp",
  description: "Unique 17 oz ceramic mug featuring a drip glaze rim and interior finish, adding a creative touch to your morning coffee.",
  popular: false
},
{
  id: "ibcm1003",
  isBelpromo: true,
  name: "Ceramic Custom Mug - 23 oz",
  code: "IBCM1003",
  slug: "ceramic-custom-mug-23-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.1"B x 5.1"H',
  price: 5.64,
  image: "assets/assets/images/products/ceramic mugs/IBCM1003/IBCM1003-White.webp",
  description: "Large 23 oz ceramic mug with a matching interior and exterior, perfect for large coffees, teas, or hot chocolate.",
  popular: false
},
{
  id: "ibcmcp02",
  isBelpromo: true,
  name: "Porcelain Latte Mug - 10 oz",
  code: "IBCMCP02",
  slug: "porcelain-latte-mug-10-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.1"H x 3.25"R x 2.25"B',
  price: 2.11,
  image: "assets/assets/images/products/ceramic mugs/IBCMCP02/IBCMCP02-White.webp",
  description: "10 oz vitrified porcelain latte mug with fully customizable imprint areas, perfect for a sleek and professional look.",
  popular: false
},
{
  id: "ibexp06",
  isBelpromo: true,
  name: "White Coffee Mug - 6 oz",
  code: "IBEXP06",
  slug: "white-coffee-mug-6-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3"H x 3 1/4"R x 1 7/8"B',
  price: 2.76,
  image: "assets/assets/images/products/ceramic mugs/IBEXP06/IBEXP06-White.webp",
  description: "Classic 6 oz white ceramic coffee mug, perfect for espresso or small promotional giveaways.",
  popular: false
},
{
  id: "ibcms1015",
  isBelpromo: true,
  name: "Full Color Wrap Around Ceramic Custom Mug - 15 oz",
  code: "IBCMS1015",
  slug: "full-color-wrap-around-ceramic-custom-mug-15-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.9"W x 4.5"H x 3.3"Rim',
  price: 4.96,
  image: "assets/assets/images/products/ceramic mugs/IBCMS1015/IBCMS1015-White.webp",
  description: "15 oz photo sublimation white ceramic mug with a glossy exterior, perfect for vibrant full-color wrap-around designs.",
  popular: false
},
{
  id: "ibcm55169",
  isBelpromo: true,
  name: "Diner Mug - 11 oz",
  code: "IBCM55169",
  slug: "diner-mug-11-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '5"W x 3.8"H',
  price: 3.07,
  image: "assets/assets/images/products/ceramic mugs/IBCM55169/IBCM55169-Milky White.webp",
  description: "Classic 11 oz diner-style ceramic mug in milky white, featuring a glossy finish and thick curved grip for easy handling.",
  popular: false
},
{
  id: "ibcm8000",
  isBelpromo: true,
  name: "Thick Grip Glossy Ceramic Diner Mug - 12 oz",
  code: "IBCM8000",
  slug: "thick-grip-glossy-ceramic-diner-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.8"H x 3.4"Rim',
  price: 3.07,
  image: "assets/assets/images/products/ceramic mugs/IBCM8000/IBCM8000-Ivory.webp",
  description: "Classic 12 oz diner mug with a glossy exterior and thick curved grip, perfect for comfortable everyday use.",
  popular: false
},
{
  id: "ibcm1026",
  isBelpromo: true,
  name: "Speckled Clay Coffee Mug - 11 oz",
  code: "IBCM1026",
  slug: "speckled-clay-coffee-mug-11-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.25"W x 3.5"H',
  price: 2.54,
  image: "assets/assets/images/products/ceramic mugs/IBCM1026/IBCM1026-White.webp",
  description: "11 oz ceramic mug featuring a matte exterior with speckle accents and an artisan bottom, adding a rustic touch to your coffee.",
  popular: false
},
{
  id: "ibcm1022",
  isBelpromo: true,
  name: "Barista Ceramic Custom Mug with Cork Bottom - 13 oz",
  code: "IBCM1022",
  slug: "barista-ceramic-custom-mug-cork-bottom-13-oz",
  category: "Ceramic Mugs",
  material: "Stoneware with Faux Cork Bottom",
  size: '3.25"W X 4.75"H X 2.75"B',
  price: 6.83,
  image: "assets/assets/images/products/ceramic mugs/IBCM1022/IBCM1022-White.webp",
  description: "Stylish 13 oz stoneware mug with a faux cork bottom, matching matte exterior and glossy interior, plus a removable push-on lid.",
  popular: false
},
{
  id: "ibcm1034",
  isBelpromo: true,
  name: "Matte Cork Bottom Ceramic Mug - 15 oz",
  code: "IBCM1034",
  slug: "matte-cork-bottom-ceramic-mug-15-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.75"W x 4.75"H x 3"B',
  price: 4.04,
  image: "assets/assets/images/products/ceramic mugs/IBCM1034/IBCM1034-White.webp",
  description: "Stylish 15 oz matte ceramic mug with a natural cork bottom to protect surfaces and provide a modern, comfortable hold.",
  popular: false
},
{
  id: "ibcm1033",
  isBelpromo: true,
  name: "Easton Matte Latte Mug - 13 oz",
  code: "IBCM1033",
  slug: "easton-matte-latte-mug-13-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.6"W x 3.7"H',
  price: 2.70,
  image: "assets/assets/images/products/ceramic mugs/IBCM1033/IBCM1033-Grey.webp",
  description: "Stylish 13 oz latte mug with a matte finish, clay bottom accent, and comfortable grip for cozy hot drinks.",
  popular: false
},
{
  id: "ibcm1024",
  isBelpromo: true,
  name: "Aurora Speckled Clay Coffee Mug - 13.5 oz",
  code: "IBCM1024",
  slug: "aurora-speckled-clay-coffee-mug-13-5-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3"W x 4.75"H',
  price: 2.91,
  image: "assets/assets/images/products/ceramic mugs/IBCM1024/IBCM1024-White.webp",
  description: "13.5 oz ceramic mug with a matte speckled exterior, artisan bottom, and comfortable grip for a rustic feel.",
  popular: false
},
{
  id: "ibexp09",
  isBelpromo: true,
  name: "Mini Ceramic Mug - 4 oz",
  code: "IBEXP09",
  slug: "mini-ceramic-mug-4-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '2.6"H x 2.25"Base x 2.25"Rim',
  price: 2.22,
  image: "assets/assets/images/products/ceramic mugs/IBEXP09/IBEXP09-White.webp",
  description: "Small and durable 4 oz mini ceramic mug with a C-shaped handle, perfect for espresso shots or promotional samplers.",
  popular: false
},
{
  id: "ibexp01",
  isBelpromo: true,
  name: "Espresso Mug - 2 oz",
  code: "IBEXP01",
  slug: "espresso-mug-2-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '2.25"H x 2.5"R x 3.4"Base',
  price: 2.66,
  image: "assets/assets/images/products/ceramic mugs/IBEXP01/IBEXP01-White.webp",
  description: "Traditional style 2 oz ceramic espresso mug with a glossy white exterior and easy comfort grip C-curved handle.",
  popular: false
},
{
  id: "ibcms7102bk",
  isBelpromo: true,
  name: "Magic Personalized Photo Mug - 11 oz",
  code: "IBCMS7102BK",
  slug: "magic-personalized-photo-mug-11-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '4.75" width x 4.5" Height x 3.25" Rim',
  price: 6.15	,
  image: "assets/assets/images/products/ceramic mugs/IBCM7102BK/IBCM7102BK-Black.webp",
  description: "Magic 11 oz photo sublimation ceramic mug that reveals your custom design when filled with hot drinks.",
  popular: true
},
{
  id: "ibcm1037",
  isBelpromo: true,
  name: "Sandpoint Latte Ceramic Mug - 14 oz",
  code: "IBCM1037",
  slug: "sandpoint-latte-ceramic-mug-14-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.75" W x 3.5" H x 3" B',
  price: 3.18,
  image: "assets/assets/images/products/ceramic mugs/IBCM1037/IBCM1037-Blue.webp",
  description: "14 oz latte ceramic mug with a matte exterior, glossy interior, white rim, and modern square handle design.",
  popular: false
},
{
  id: "ibexp11set",
  isBelpromo: true,
  name: "Espresso Cups with Saucer - 2.5 oz",
  code: "IBEXP11SET",
  slug: "espresso-cups-with-saucer-2-5-oz",
  category: "Ceramic Mugs",
  material: "Porcelain",
  size: '2.25" H x 2.25" Rim x 1.4" Base',
  price: 4.92,
  image: "assets/assets/images/products/ceramic mugs/IBEXP11SET/IBEXP11SET-White.webp",
  description: "Elegant 2.5 oz white porcelain espresso cup and saucer set, perfect for serving rich espresso.",
  popular: false
},
{
  id: "ibcmbm95",
  isBelpromo: true,
  name: "Inverted Ceramic Personalized Mug - 18 oz",
  code: "IBCMBM95",
  slug: "inverted-ceramic-personalized-mug-18-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '4.72" H x 3.1" R x 3.9" B',
  price: 3.08,
  image: "assets/assets/images/products/ceramic mugs/IBCM95/IBCM95-White.webp",
  description: "Unique 18 oz inverted ceramic mug with a smooth shiny finish, perfect for coffee or beer.",
  popular: false
},
{
  id: "ibcm31",
  isBelpromo: true,
  name: "Ceramic Beer Stein - 24 oz",
  code: "IBCM31",
  slug: "ceramic-beer-stein-24-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.5" W x 5.75" H x 4" B',
  price: 6.15,
  image: "assets/assets/images/products/ceramic mugs/IBCM31/IBCM31-Natural.webp",
  description: "Heavy-duty 24 oz ceramic beer stein with a square handle for a secure grip, perfect for beer or large coffees.",
  popular: false
},
{
  id: "ibcm32",
  isBelpromo: true,
  name: "Bullet Ceramic Beer Stein - 10 oz",
  code: "IBCM32",
  slug: "bullet-ceramic-beer-stein-10-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '2.75" W x 4.75" H x 3.5" B',
  price: 5.21,
  image: "assets/assets/images/products/ceramic mugs/IBCM32/IBCM32-Natural.webp",
  description: "Personalized 10 oz bullet-style ceramic beer mug, a great promotional item for corporate events and giveaways.",
  popular: false
},
{
  id: "ibcmbm09",
  isBelpromo: true,
  name: "Ceramic Beer Mug - 18.5 oz",
  code: "IBCMBM09",
  slug: "ceramic-beer-mug-18-5-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '5.75" H x 3" R x 3.95" B',
  price: 14.39,
  image: "assets/assets/images/products/ceramic mugs/IBCM09/IBCM09-Blue.webp",
  description: "Custom printed 18.5 oz beige stoneware beer stein with cobalt blue accents, perfect for Oktoberfest or events.",
  popular: false
},

{
  id: "ibexp07",
  isBelpromo: true,
  name: "Espresso Personalized Cup - 2 oz",
  code: "IBEXP07",
  slug: "espresso-personalized-cup-2-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '2.5" W x 2" H x 1.625" B',
  price: 2.41,
  image: "assets/assets/images/products/ceramic mugs/IBEXP07/IBEXP07-White.webp",
  description: "Durable 2 oz stoneware espresso cup with a glossy finish, perfect for serving rich espresso shots. (Saucers sold separately)",
  popular: false
},
{
  id: "ibcmh1018",
  isBelpromo: true,
  name: "Bombay Ceramic Mug - 7.5 oz",
  code: "IBCMH1018",
  slug: "bombay-ceramic-mug-7-5-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3.25" W x 3.15" H x 1.85" B',
  price: 1.25	,
  image: "assets/assets/images/products/ceramic mugs/IBCMH1018/IBCMH1018-White.webp",
  description: "7.5 oz Bombay ceramic mug made of stoneware, perfect for coffee or tea.",
  popular: false
},
{
  id: "ibcm5019",
  isBelpromo: true,
  name: "Norman Ceramic Container - 17 oz",
  code: "IBCM5019",
  slug: "norman-ceramic-container-17-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.5" W x 4" H x 4.15" B',
  price: 4.76,
  image: "assets/assets/images/products/ceramic mugs/IBCM5019/IBCM5019-White.webp",
  description: "17 oz Norman ceramic container, perfect for coffee, tea, or storing small items.",
  popular: true
},
{
  id: "ibcm2050",
  isBelpromo: true,
  name: "Ceramic Shot Glass - 2 oz",
  code: "IBCM2050",
  slug: "ceramic-shot-glass-2-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '2.3" H x 2" Rim x 1.4" W',
  price: 1.94,
  image: "assets/assets/images/products/ceramic mugs/IBCM2050/IBCM2050-Black.webp",
  description: "2 oz stoneware ceramic shot glass, perfect for serving your favorite spirits.",
  popular: false
},
{
  id: "ibcma1506d",
  isBelpromo: true,
  name: "Savannah Ceramic Personalized Mason Jar - 16 oz",
  code: "IBCMA1506D",
  slug: "savannah-ceramic-personalized-mason-jar-16-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '5" H x 3" W x 2.50" D',
  price: 4.47,
  image: "assets/assets/images/products/ceramic mugs/IBCMA1506D/IBCMA1506D-Red.webp",
  description: "16 oz stoneware ceramic mason jar, perfect for a rustic, personalized touch.",
  popular: false
},
{
  id: "ibcmtmc20",
  isBelpromo: true,
  name: "Double Wall Ceramic Custom Tumbler - 11 oz",
  code: "IBCMTMC20",
  slug: "double-wall-ceramic-custom-tumbler-11-oz",
  category: "Ceramic Mugs",
  material: "Porcelain Mug | Silicone Lid",
  size: '5.8" H x 3.8" W',
  price: 7.18,
  image: "assets/assets/images/products/ceramic mugs/IBCMTMC20/IBCMTMC20-Red.webp",
  description: "11 oz double wall porcelain tumbler with a silicone lid, perfect for keeping your coffee hot.",
  popular: false
},
{
  id: "ibcmbm97",
  isBelpromo: true,
  name: "Bremen Ceramic Pilsner Glass - 15 oz",
  code: "IBCMBM97",
  slug: "bremen-ceramic-pilsner-glass-15-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '8.25" H x 2.75" W',
  price: 9.75,
  image: "assets/assets/images/products/ceramic mugs/IBCMBM97/IBCMBM97-Blue.webp",
  description: "15 oz stoneware ceramic pilsner glass, perfect for a unique beer-drinking experience.",
  popular: false
},
{
  id: "ibcmbm10",
  isBelpromo: true,
  name: "Ceramic Beer Stein - 18.5 oz",
  code: "IBCMBM10",
  slug: "ceramic-beer-stein-18-5-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '5.75" H x 3" R x 3.95" B',
  price: 14.39,
  image: "assets/assets/images/products/ceramic mugs/IBCM10/IBCM10-Brown.webp",
  description: "Custom printed 18.5 oz beige stoneware beer stein with brown accents, perfect for Oktoberfest or events.",
  popular: false
},
{
  id: "ibcmbm20",
  isBelpromo: true,
  name: "Ceramic Tankard - 17 oz",
  code: "IBCMBM20",
  slug: "ceramic-tankard-17-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '6.45" H x 2.75" R x 3.75" B',
  price: 14.68,
  image: "assets/assets/images/products/ceramic mugs/IBCM20/IBCM20-Blue.webp",
  description: "Personalized 17 oz tankard beer mug made of natural coated stoneware with blue decorations on top, bottom, and handle.",
  popular: false
},
{
  id: "ibcmb1255",
  isBelpromo: true,
  name: "Java Two Tone Coffee Mug - 12 oz",
  code: "IBCMB1255",
  slug: "java-two-tone-coffee-mug-12-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '4.75" W x 4.25" H',
  price: 3.58,
  image: "assets/assets/images/products/ceramic mugs/IBCMB1255/IBCMB1255-Blue.webp",
  description: "Java 12 oz ceramic mug featuring a sleek black exterior with a vibrant colored interior, perfect for custom branding.",
  popular: false
},
{
  id: "ibcmbm94",
  isBelpromo: true,
  name: "Beige Ceramic Beer Mug - 24 oz",
  code: "IBCMBM94",
  slug: "beige-ceramic-beer-mug-24-oz",
  category: "Ceramic Mugs",
  material: "Ceramic",
  size: '3.25" W x 5.25" H x 4" B',
  price: 6.15,
  image: "assets/assets/images/products/ceramic mugs/IBCM94/IBCM94-Beige.webp",
  description: "Personalized 24 oz beige ceramic beer mug with a straight body and footed base, ideal for restaurants or Oktoberfest.",
  popular: false
},

{
  id: "ibcmbm977",
  isBelpromo: true,
  name: "Bremen Mini Ceramic Beer Mug Shooter - 2 oz",
  code: "IBCMBM977",
  slug: "bremen-mini-ceramic-beer-mug-shooter-2-oz",
  category: "Ceramic Mugs",
  material: "Stoneware",
  size: '3" H x 2.5" W x 1.75" B',
  price: 3.83,
  image: "assets/assets/images/products/ceramic mugs/IBCM977/IBCM977-Natural.webp",
  description: "Miniature 2 oz ceramic beer mug with handle, perfect for shots or beer samplers.",
  popular: false
},
{
  id: "ibtm255",
  isBelpromo: true,
  name: "Lincoln Plastic Tumbler with Handle - 40 oz",
  code: "IBTM255",
  slug: "lincoln-plastic-tumbler-with-handle-40-oz",
  category: "Travel Mugs",
  material: "AS & PP",
  size: '4" W x 9.5" H x 3" B',
  price: 7.68,
  image: "assets/assets/images/products/travel mugs/IBTM255/IBTM255-Black.webp",
  description: "40 oz single-wall plastic tumbler with handle, screw-on lid, and straw. Keeps your drinks cold on the go.",
  popular: false
},
{
  id: "ibtm248",
  isBelpromo: true,
  name: "Color Grip Double Wall Tumbler - 16 oz",
  code: "IBTM248",
  slug: "color-grip-double-wall-tumbler-16-oz",
  category: "Travel Mugs",
  material: "201 Stainless Steel | Plastic",
  size: '3.25" W x 7.9" H',
  price: 2.57,
  image: "assets/assets/images/products/travel mugs/IBTM248/IBTM248-Green.webp",
  description: "16 oz double-wall tumbler with a color grip design, perfect for keeping drinks hot or cold.",
  popular: false
},
{
  id: "ibtm387",
  isBelpromo: true,
  name: "Alps Stainless Steel Travel Mug with Handle - 40 oz",
  code: "IBTM387",
  slug: "alps-stainless-steel-travel-mug-with-handle-40-oz",
  category: "Travel Mugs",
  material: "Inner: 304 Stainless Steel; Outer: 201 Stainless Steel",
  size: '4" W x 9.5" H x 3" B',
  price: 13.32,
  image: "assets/assets/images/products/travel mugs/IBTM387/IBTM387-Red.webp",
  description: "40 oz double-wall vacuum-insulated stainless steel travel mug with handle, slider lid, and straw. Keeps drinks hot for 6 hours and cold for 10.",
  popular: false
},
{
  id: "ibtm393",
  isBelpromo: true,
  name: "Seneca Stainless Steel Tumbler - 28 oz",
  code: "IBTM393",
  slug: "seneca-stainless-steel-tumbler-28-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '8.5" H x 3.5" W x 2.8" D',
  price: 13.96,
  image: "assets/assets/images/products/travel mugs/IBTM393/IBTM393-White.webp",
  description: "28 oz stainless steel tumbler, perfect for keeping your drinks hot or cold on the go.",
  popular: false
},
{
  id: "ibtm48",
  isBelpromo: true,
  name: "Stemless Flute Wine Glass with Lid - 9 oz",
  code: "IBTM48",
  slug: "stemless-flute-wine-glass-with-lid-9-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '2.35"W X 5.25"H X 2"B',
  price: 4.35,
  image: "assets/assets/images/products/travel mugs/IBTM48/IBTM48-Blue.webp",
  description: "9 oz double-wall stemless flute wine glass with a matte finish throughout, clear plastic press-on lid, and bottom black EVA pad. Hand wash only.",
  popular: false
},
{
  id: "ibtm47i",
  isBelpromo: true,
  name: "Iridescent Stemless Wine Glass with Lid - 12 oz",
  code: "IBTM47I",
  slug: "iridescent-stemless-wine-glass-with-lid-12-oz",
  category: "Travel Mugs",
  material: "Stainless Steel, Plastic",
  size: '3"W X 4.75"H X 2.25"B',
  price: 3.20,
  image: "assets/assets/images/products/travel mugs/IBTM47I/IBTM47I-Pink.webp",
  description: "12 oz iridescent stemless wine glass with a clear plastic lid. Features a stainless steel exterior and plastic interior.",
  popular: true
},
{
  id: "ibtm360",
  isBelpromo: true,
  name: "Hops Stainless Steel Travel Tumbler - 12 oz",
  code: "IBTM360",
  slug: "hops-stainless-steel-travel-tumbler-12-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3”W x 5.25”H',
  price: 6.45,
  image: "assets/assets/images/products/travel mugs/IBTM360/IBTM360-Black.webp",
  description: "12 oz stainless steel travel tumbler with a full color imprint option, perfect for custom branding on the go.",
  popular: false
},
{
  id: "ibtm250",
  isBelpromo: true,
  name: "Verano Plastic Coffee Tumbler - 16 oz",
  code: "IBTM250",
  slug: "verano-plastic-coffee-tumbler-16-oz",
  category: "Travel Mugs",
  material: "Tritan Material",
  size: '3.35"W X 6.75"H X 2.5"B',
  price: 5.30,
  image: "assets/assets/images/products/travel mugs/IBTM250/IBTM250-White.webp",
  description: "16 oz Tritan plastic coffee tumbler, perfect for your daily commute or office use.",
  popular: false
},
{
  id: "ibtm375",
  isBelpromo: true,
  name: "Stainless Steel Coffee Mug with Lid - 11 oz",
  code: "IBTM375",
  slug: "stainless-steel-coffee-mug-with-lid-11-oz",
  category: "Travel Mugs",
  material: "Stainless Steel, Plastic Lid",
  size: '3.25"W X 4"H X 3.25"B',
  price: 14.92,
  image: "assets/assets/images/products/travel mugs/IBTM375/IBTM375-White.webp",
  description: "11 oz stainless steel coffee mug with a plastic lid, designed to keep your drinks hot or cold while on the go.",
  popular: false
},
{
  id: "ibtm291",
  isBelpromo: true,
  name: "Stainless Steel Double Wall Mug with Handle - 14 oz",
  code: "IBTM291",
  slug: "stainless-steel-double-wall-mug-with-handle-14-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3.1" W x 4.52" H',
  price: 8.82,
  image: "assets/assets/images/products/travel mugs/IBTM291/IBTM291-Silver.webp",
  description: "14 oz double wall stainless steel mug with a comfortable handle, perfect for keeping your drinks hot or cold.",
  popular: false
},
{
  id: "ibtm58",
  isBelpromo: true,
  name: "Insulated Stainless Steel Travel Mug - 16 oz",
  code: "IBTM58",
  slug: "insulated-stainless-steel-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "Plastic/ Steel",
  size: '3.25" W x 7 " H',
  price: 3.91,
  image: "assets/assets/images/products/travel mugs/IBTM58/IBTM58-Purple.webp",
  description: "16 oz insulated travel mug with a stainless steel outer wall, color accent, and spill-prevention slide lock lid. BPA-free.",
  popular: false
},
{
  id: "ibtm299",
  isBelpromo: true,
  name: "Stainless Steel Tumbler Travel Mug - 16 oz",
  code: "IBTM299",
  slug: "stainless-steel-tumbler-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "Stainless Interior / Exterior",
  size: '3.25" W x 7" H',
  price: 8.82,
  image: "assets/assets/images/products/travel mugs/IBTM299/IBTM299-Silver.webp",
  description: "16 oz double-wall stainless steel travel tumbler with spill-prevention slide lock lid and a ribbed outer ring base design.",
  popular: false
},
{
  id: "ibtm47",
  isBelpromo: true,
  name: "Shelby Stemless Wine Glass with Lid - 12 oz",
  code: "IBTM47",
  slug: "shelby-stemless-wine-glass-with-lid-12-oz",
  category: "Travel Mugs",
  material: "Stainless Steel, Plastic",
  size: '3"W X 4.75"H X 2.25"B',
  price: 4.70,
  image: "assets/assets/images/products/travel mugs/IBTM47/IBTM47-Lime Green.webp",
  description: "12 oz stemless wine glass with a stainless steel exterior and clear plastic lid, perfect for on-the-go sipping. BPA free.",
  popular: false
},
{
  id: "ibtm378",
  isBelpromo: true,
  name: "Itsy Vacuum Insulated Travel Mug - 12 oz",
  code: "IBTM378",
  slug: "itsy-vacuum-insulated-travel-mug-12-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3.25"W X 4.25"H X 2.50"B',
  price: 8.31,
  image: "assets/assets/images/products/travel mugs/IBTM378/IBTM378-White.webp",
  description: "12 oz vacuum insulated double-wall stainless steel travel mug with a press-in black transparent lid and black EVA pad.",
  popular: false
},
{
  id: "ibtm256",
  isBelpromo: true,
  name: "Tilden Plastic Tumbler with Handle - 24 oz",
  code: "IBTM256",
  slug: "tilden-plastic-tumbler-with-handle-24-oz",
  category: "Travel Mugs",
  material: "AS Plastic",
  size: '3.75" W x 8" H x 2.5" B',
  price: 7.88,
  image: "assets/assets/images/products/travel mugs/IBTM256/IBTM256-White.webp",
  description: "24 oz double-wall plastic tumbler with handle, screw-on lid, and color silicone spout. Straw included.",
  popular: false
},
{
  id: "ibtm402",
  isBelpromo: true,
  name: "Bayview Stainless Steel Travel Mug - 30 oz",
  code: "IBTM402",
  slug: "bayview-stainless-steel-travel-mug-30-oz",
  category: "Travel Mugs",
  material: "Stainless Steel / Plastic",
  size: '3.5" W x 9.65" H x 2.95" B',
  price: 9.17,
  image: "assets/assets/images/products/travel mugs/IBTM402/IBTM402-Cream.webp",
  description: "30 oz stainless steel travel mug with plastic liner, carrying handle, and wide mouth for easy cleaning. BPA-free.",
  popular: false
},
{
  id: "ibtm388",
  isBelpromo: true,
  name: "Hugo Stainless Steel Travel Mug - 40 oz",
  code: "IBTM388",
  slug: "hugo-stainless-steel-travel-mug-40-oz",
  category: "Travel Mugs",
  material: "Stainless Steel, Plastic Interior",
  size: '4" W x 8.74" H x 3" B',
  price: 7.72,
  image: "assets/assets/images/products/travel mugs/IBTM388/IBTM388-Teal.webp",
  description: "40 oz travel mug with stainless steel exterior and plastic interior, slider transparent lid, straw included, and EVA bottom pad.",
  popular: false
},

{
  id: "ibtm389",
  isBelpromo: true,
  name: "Bronx Stainless Travel Mug - 30 oz",
  code: "IBTM389",
  slug: "bronx-stainless-travel-mug-30-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3.5" W x 9.65" H x 2.95" B',
  price: 12.36,
  image: "assets/assets/images/products/travel mugs/IBTM389/IBTM389-Cream.webp",
  description: "30 oz stainless steel travel mug with carrying handle, double-wall vacuum insulation, and wide mouth for easy cleaning.",
  popular: true
},
{
  id: "ibtm398",
  isBelpromo: true,
  name: "Lotus Travel Mug - 23 oz",
  code: "IBTM398",
  slug: "lotus-travel-mug-23-oz",
  category: "Travel Mugs",
  material: "Stainless Steel / Plastic",
  size: '7.5” H x 3.5” W',
  price: 5.42,
  image: "assets/assets/images/products/travel mugs/IBTM398/IBTM398-Army Green.webp",
  description: "23 oz travel mug with plastic outer wall and stainless steel interior, matte finish, closure lid with straw opening, and included straw.",
  popular: false
},
{
  id: "ibtm350",
  isBelpromo: true,
  name: "Pipette Stainless Steel Coffee Tumbler - 20 oz",
  code: "IBTM350",
  slug: "pipette-stainless-steel-coffee-tumbler-20-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3”W x 7.75”H',
  price: 11.84,
  image: "assets/assets/images/products/travel mugs/IBTM350/IBTM350-Charcoal.webp",
  description: "20 oz double-wall vacuum insulated stainless steel tumbler with clear plastic sip lid. Keeps drinks hot for 4 hours and cold for 6.",
  popular: false
},
{
  id: "ibtm390",
  isBelpromo: true,
  name: "Kenai Plastic Tumbler with Straw - 24 oz",
  code: "IBTM390",
  slug: "kenai-plastic-tumbler-with-straw-24-oz",
  category: "Travel Mugs",
  material: "AS Plastic",
  size: '9" H x 3.75" W x 2.5" D',
  price: 6.82,
  image: "assets/assets/images/products/travel mugs/IBTM390/IBTM390-Lilac.webp",
  description: "24 oz double-wall plastic tumbler with a screw-on lid and straw included. Wide mouth for easy cleaning and pouring.",
  popular: false
},


{
  id: "ibtm396",
  isBelpromo: true,
  name: "Madison Tumbler with Handle and Straw Lid - 40 oz",
  code: "IBTM396",
  slug: "madison-tumbler-with-handle-and-straw-lid-40-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3.95" W x 9.75" H x 2.9" B',
  price: 15.01,
  image: "assets/assets/images/products/travel mugs/IBTM396/IBTM396-Powder Blue.webp",
  description: "40 oz double-wall stainless steel travel mug with handle and straw lid. Keeps drinks hot for 4 hours and cold for 8 hours.",
  popular: false
},
{
  id: "ibtm400",
  isBelpromo: true,
  name: "Hayden Dome Plastic Tumbler - 25 oz",
  code: "IBTM400",
  slug: "hayden-dome-plastic-tumbler-25-oz",
  category: "Travel Mugs",
  material: "AS Plastic",
  size: '3.75" W x 8" H x 2.75" B',
  price: 7.65,
  image: "assets/assets/images/products/travel mugs/IBTM400/IBTM400-Black.webp",
  description: "25 oz double-wall plastic tumbler with a rubberized finish, dome screw-on lid, and included straw.",
  popular: false
},
{
  id: "ibtm386",
  isBelpromo: true,
  name: "Day Off Travel Mug with Straw - 20 oz",
  code: "IBTM386",
  slug: "day-off-travel-mug-with-straw-20-oz",
  category: "Travel Mugs",
  material: "Stainless Steel / Plastic",
  size: '3" W x 7" H',
  price: 5.76,
  image: "assets/assets/images/products/travel mugs/IBTM386/IBTM386-White.webp",
  description: "20 oz travel mug with a stainless steel outer wall, plastic interior, and transparent black slider lid. Includes a matching color silicone straw.",
  popular: false
},
{
  id: "ibtm405",
  isBelpromo: true,
  name: "Denali Plastic Double Wall Tumbler - 22 oz",
  code: "IBTM405",
  slug: "denali-plastic-double-wall-tumbler-22-oz",
  category: "Travel Mugs",
  material: "Polypropylene",
  size: '3.25" W x 6.75" H x 2.75" B',
  price: 4.24,
  image: "assets/assets/images/products/travel mugs/IBTM405/IBTM405-White.webp",
  description: "22 oz double-wall plastic tumbler good for hot and cold liquids. BPA & BSA free, made in the USA.",
  popular: false
},
{
  id: "ibtm399",
  isBelpromo: true,
  name: "Sydney Can Shaped Tumbler with Silicone Lid and Straw - 22 oz",
  code: "IBTM399",
  slug: "sydney-can-shaped-tumbler-with-silicone-lid-and-straw-22-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '7" H x 2.75" W',
  price: 6.88,
  image: "assets/assets/images/products/travel mugs/IBTM399/IBTM399-Teal.webp",
  description: "22 oz single-wall stainless steel tumbler with a matte coating, silicone lid, and stainless steel straw with silicone tip.",
  popular: false
},
{
  id: "ibtm395",
  isBelpromo: true,
  name: "Sanibel Travel Mug - 16 oz",
  code: "IBTM395",
  slug: "sanibel-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "PP Plastic & Stainless Steel",
  size: '7" H x 3.6" W x 2.75" D',
  price: 4.99,
  image: "assets/assets/images/products/travel mugs/IBTM395/IBTM395-Red.webp",
  description: "16 oz travel mug with a clear plastic slider lid, plastic interior wall, stainless steel outer wall, and EVA bottom pad.",
  popular: false
},
{
  id: "ibtm332",
  isBelpromo: true,
  name: "Carabiner Handle Stainless Steel Mug - 10 oz",
  code: "IBTM332",
  slug: "carabiner-handle-stainless-steel-mug-10-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3.5" H x 3" W',
  price: 5.42,
  image: "assets/assets/images/products/travel mugs/IBTM332/IBTM332-Black.webp",
  description: "10 oz double-wall stainless steel mug with a brushed finish and a convenient carabiner handle for on-the-go use.",
  popular: false
},
{
  id: "ibtm24",
  isBelpromo: true,
  name: "2GoCup Plastic Tumbler - 16 oz",
  code: "IBTM24",
  slug: "2gocup-plastic-tumbler-16-oz",
  category: "Travel Mugs",
  material: "Plastic",
  size: '7" H x 3.5" W (Top)',
  price: 2.32,
  image: "assets/assets/images/products/travel mugs/IBTM24/IBTM24-Blue.webp",
  description: "16 oz BPA-free double-walled plastic tumbler with a screw-on lid. Handwash recommended for imprinted items.",
  popular: false
},

{
  id: "ibtm31",
  isBelpromo: true,
  name: "Keychain Hip Flask - 1 oz",
  code: "IBTM31",
  slug: "keychain-hip-flask-1-oz",
  category: "Travel Mugs",
  material: "Stainless Interior / Exterior",
  size: '1.8"W x 1.56"H',
  price: 2.34,
  image: "assets/assets/images/products/travel mugs/IBTM31/IBTM31-Silver.webp",
  description: "1 oz stainless steel keychain hip flask, perfect for on-the-go sipping.",
  popular: false
},

{
  id: "ibtm27",
  isBelpromo: true,
  name: "Murano Stainless Steel Hip Flask - 6 oz",
  code: "IBTM27",
  slug: "murano-stainless-steel-hip-flask-6-oz",
  category: "Travel Mugs",
  material: "Stainless Interior / Exterior",
  size: '3.75" W x 4" H',
  price: 5.99,
  image: "assets/assets/images/products/travel mugs/IBTM27/IBTM27-Blue.webp",
  description: "6 oz stainless steel hip flask, perfect for carrying your favorite spirits on the go.",
  popular: false
},
{
  id: "ibtm65",
  isBelpromo: true,
  name: "Stainless Steel Insulated Travel Mug - 16 oz",
  code: "IBTM65",
  slug: "stainless-steel-insulated-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "Stainless Steel and Black Plastic Insulated Liner",
  size: '3.25" W x 7" H',
  price: 4.65,
  image: "assets/assets/images/products/travel mugs/IBTM65/IBTM65-Stainless Steel.webp",
  description: "16 oz stainless steel insulated travel mug with a black plastic liner, perfect for keeping your drinks hot or cold.",
  popular: false
},
{
  id: "ibtm30",
  isBelpromo: true,
  name: "Stainless Steel Beer Mug",
  code: "IBTM30",
  slug: "stainless-steel-beer-mug",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '5" H x 3" W x 3.75" D',
  price: 9.89,
  image: "assets/assets/images/products/travel mugs/IBTM30/IBTM30-Silver.webp",
  description: "Stainless steel beer mug, perfect for keeping your favorite brew cold and refreshing.",
  popular: false
},
{
  id: "ibtm63",
  isBelpromo: true,
  name: "Insulated Plastic Travel Mug - 16 oz",
  code: "IBTM63",
  slug: "insulated-plastic-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "Plastic & Steel Exterior / Plastic Interior",
  size: '3.25" W x 7" H',
  price: 4.07,
  image: "assets/assets/images/products/travel mugs/IBTM63/IBTM63-Stainless Steel.webp",
  description: "16 oz black acrylic travel mug with a stainless-steel upper band, double-wall thermal plastic insulation, and chrome twist-on lid.",
  popular: false
},
{
  id: "ibtm41",
  isBelpromo: true,
  name: "Stainless Steel Stemless Wine Glass - 11 oz",
  code: "IBTM41",
  slug: "stainless-steel-stemless-wine-glass-11-oz",
  category: "Travel Mugs",
  material: "304 Stainless Steel",
  size: '4.5" H x 3.11" Rim x 2.75" Base',
  price: 10.92,
  image: "assets/assets/images/products/travel mugs/IBTM41/IBTM41-White.webp",
  description: "11 oz double-wall stainless steel stemless wine glass. BPA free, recommended hand wash only (lid not included).",
  popular: false
},
{
  id: "ibtm357",
  isBelpromo: true,
  name: "Kenai Powder Coated Travel Mug - 13.5 oz",
  code: "IBTM357",
  slug: "kenai-powder-coated-travel-mug-13-5-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior & Interior",
  size: '4” H x 3.25” W',
  price: 12.65,
  image: "assets/assets/images/products/travel mugs/IBTM357/IBTM357-Grey.webp",
  description: "13.5 oz double-wall vacuum insulated stainless steel travel mug with handle and a transparent charcoal push lid.",
  popular: false
},
{
  id: "ibtm161",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 16 oz",
  code: "IBTM161",
  slug: "double-wall-acrylic-tumbler-with-straw-16-oz",
  category: "Travel Mugs",
  material: "Acrylic",
  size: '6.25" H x 4" rim x 2.5" Base',
  price: 3.72,
  image: "assets/assets/images/products/travel mugs/IBTM161/IBTM161-Lime Green.webp",
  description: "16 oz double-wall acrylic tumbler with matching straw and lid. Durable, BPA-free, and insulated.",
  popular: false
},
{
  id: "ibtm335",
  isBelpromo: true,
  name: "Glacier Plastic Tumbler - 20 oz",
  code: "IBTM335",
  slug: "glacier-plastic-tumbler-20-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior Plastic interior",
  size: '3.8" W x 8.5" H',
  price: 6.46	,
  image: "assets/assets/images/products/travel mugs/IBTM335/IBTM335-Rustic.webp",
  description: "20 oz tumbler with a stainless exterior and plastic interior, featuring a clear, shatter-resistant lid. BPA free.",
  popular: false
},
{
  id: "ibtm7000",
  isBelpromo: true,
  name: "Stainless Steel Travel Mug - 12 oz",
  code: "IBTM7000",
  slug: "stainless-steel-travel-mug-12-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior / Plastic Tumbler",
  size: '4.1"H x 4.75" W',
  price: 5.04,
  image: "assets/assets/images/products/travel mugs/IBTM7000/IBTM7000-Stainless Steel.webp",
  description: "12 oz travel mug with a stainless steel outer shell, double-wall plastic inner lining, and wide grip handle.",
  popular: false
},
{
  id: "ibtm324",
  isBelpromo: true,
  name: "Stainless Steel Grip Travel Mug - 27 oz",
  code: "IBTM324",
  slug: "stainless-steel-grip-travel-mug-27-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '8"H x 4" W',
  price: 5.06,
  image: "assets/assets/images/products/travel mugs/IBTM324/IBTM324-Red.webp",
  description: "27 oz double-wall vacuum insulated stainless steel travel mug with an easy sip lid. BPA free, keeps drinks hot for 4 hours and cold for 8.",
  popular: false
},
{
  id: "ibtm22",
  isBelpromo: true,
  name: "Steel Bistro Mug - 16 oz",
  code: "IBTM22",
  slug: "steel-bistro-mug-16-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior / Plastic Interior",
  size: '5.75" W x 4.5" H',
  price: 6.88,
  image: "assets/assets/images/products/travel mugs/IBTM22/IBTM22-Stainless Steel.webp",
  description: "16 oz stainless steel bistro mug with double-wall thermal plastic insulation and an easy grab-n-go wide grip handle.",
  popular: false
},
{
  id: "ibtm391",
  isBelpromo: true,
  name: "Creston Travel Mug - 16 oz",
  code: "IBTM391",
  slug: "creston-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "PP Plastic and Stainless Steel",
  size: '7" H x 3.25" W x 2.75" D',
  price: 5.22,
  image: "assets/assets/images/products/travel mugs/IBTM391/IBTM391-Red.webp",
  description: "16 oz travel mug with a plastic interior, stainless outer wall, and clear slider lid. Features an EVA bottom pad.",
  popular: false
},
{
  id: "ibtm270",
  isBelpromo: true,
  name: "Stainless Steel Beer Cup - 16 oz",
  code: "IBTM270",
  slug: "stainless-steel-beer-cup-16-oz",
  category: "Travel Mugs",
  material: "201 Stainless Steel",
  size: '4.75" H x 3.75" Rim x 2.75" Base',
  price: 4.42,
  image: "assets/assets/images/products/travel mugs/IBTM270/IBTM270-Silver.webp",
  description: "16 oz stainless steel beer cup with a wide rim and powder-coated body, perfect for beverages on the go.",
  popular: false
},
{
  id: "ibtm14",
  isBelpromo: true,
  name: "Insulated Plastic Travel Mug - 14 oz",
  code: "IBTM14",
  slug: "insulated-plastic-travel-mug-14-oz",
  category: "Travel Mugs",
  material: "Plastic Exterior / Plastic Interior",
  size: '5.5" W x 6.5" H',
  price: 1.81	,
  image: "assets/assets/images/products/travel mugs/IBTM14/IBTM14-Black.webp",
  description: "14 oz acrylic insulated travel mug with a spill-prevention slide lock lid and an easy grab-n-go hook shaped handle.",
  popular: false
},
{
  id: "ibtm338",
  isBelpromo: true,
  name: "Snap Seal Tumbler Travel Mug - 16 oz",
  code: "IBTM338",
  slug: "snap-seal-tumbler-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "BPA Free Plastic",
  size: '7.25" H x 3" W',
  price: 3.15,
  image: "assets/assets/images/products/travel mugs/IBTM338/IBTM338-Black.webp",
  description: "16 oz double-wall insulated plastic travel mug with a flip lid and frosted color finishing. BPA free.",
  popular: false
},
{
  id: "ibtm394",
  isBelpromo: true,
  name: "Galveston Stainless Steel Vacuum Tumbler - 26 oz",
  code: "IBTM394",
  slug: "galveston-stainless-steel-vacuum-tumbler-26-oz",
  category: "Travel Mugs",
  material: "Silicone, PP Plastic & Stainless Steel",
  size: '8.5" H x 3.4" W x 2.75" D',
  price: 9.47,
  image: "assets/assets/images/products/travel mugs/IBTM394/IBTM394-White.webp",
  description: "26 oz double-wall stainless steel vacuum tumbler with a screw-on plastic lid and stainless straw included.",
  popular: false
},
{
  id: "ibtm377",
  isBelpromo: true,
  name: "Mia Insulated Stainless Steel Travel Mug - 15 oz",
  code: "IBTM377",
  slug: "mia-insulated-stainless-steel-travel-mug-15-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior, Plastic Interior",
  size: '3.10"W X 8.40"H X 2.50"B',
  price: 5.42,
  image: "assets/assets/images/products/travel mugs/IBTM377/IBTM377-Black.webp",
  description: "15 oz insulated stainless steel travel mug with a plastic color screw-on lid and flip closure. Features a silicone wrap and black EVA bottom pad. BPA free.",
  popular: false
},
{
  id: "ibtm392",
  isBelpromo: true,
  name: "Sofie Two Tone Tumbler - 16 oz",
  code: "IBTM392",
  slug: "sofie-two-tone-tumbler-16-oz",
  category: "Travel Mugs",
  material: "PP Plastic & Stainless Steel",
  size: '7.25" H x 3.5" W x 2.5" D',
  price: 4.36,
  image: "assets/assets/images/products/travel mugs/IBTM392/IBTM392-White.webp",
  description: "16 oz two-tone tumbler with a plastic interior, stainless steel exterior, and a clear slider lid. Includes an EVA bottom pad.",
  popular: false
},
{
  id: "ibtm346",
  isBelpromo: true,
  name: "Barton Plastic Double Wall Travel Mug - 32 oz",
  code: "IBTM346",
  slug: "barton-plastic-double-wall-travel-mug-32-oz",
  category: "Travel Mugs",
  material: "Plastic",
  size: '3.75" W x 8.5" H',
  price: 3.15,
  image: "assets/assets/images/products/travel mugs/IBTM346/IBTM346-Blue.webp",
  description: "32 oz double-wall plastic travel mug with a solid color outer wall, clear lid, and color coordinated sliding lid.",
  popular: false
},
{
  id: "ibtm245",
  isBelpromo: true,
  name: "Stainless Steel Travel Mug - 16 oz",
  code: "IBTM245",
  slug: "stainless-steel-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "Stainless Outside | Plastic Inside",
  size: '3.25" W x 6" H',
  price: 5.15,
  image: "assets/assets/images/products/travel mugs/IBTM245/IBTM245-Silver.webp",
  description: "16 oz travel mug with a stainless steel exterior, plastic interior, and spill-proof slide lock lid.",
  popular: false
},
{
  id: "ibtm38",
  isBelpromo: true,
  name: "Travel Mug Stainless Steel - 14 oz",
  code: "IBTM38",
  slug: "travel-mug-stainless-steel-14-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior / Plastic Interior",
  size: '3.5" W x 5.75" H',
  price: 4.93,
  image: "assets/assets/images/products/travel mugs/IBTM38/IBTM38-Stainless Steel.webp",
  description: "14 oz customized travel mug with a stainless steel outer shell, double-wall thermal plastic insulation, and wide grip handle.",
  popular: false
},
{
  id: "ibtm19",
  isBelpromo: true,
  name: "Sporty Stainless Steel Travel Mug - 16 oz",
  code: "IBTM19",
  slug: "sporty-stainless-steel-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior / Plastic Interior",
  size: '3.25" W x 6.75" H',
  price: 5.81,
  image: "assets/assets/images/products/travel mugs/IBTM19/IBTM19-Silver.webp",
  description: "16 oz stainless steel travel mug with double-wall thermal plastic insulation, a spill-prevention slide lock lid, and a hook-shaped handle.",
  popular: false
},
{
  id: "ibtm18",
  isBelpromo: true,
  name: "Double Wall Stainless Steel Travel Mug - 14 oz",
  code: "IBTM18",
  slug: "double-wall-stainless-steel-travel-mug-14-oz",
  category: "Travel Mugs",
  material: "Steel Exterior / Plastic Interior",
  size: '3.15" W x 6.75" H',
  price: 5.04,
  image: "assets/assets/images/products/travel mugs/IBTM18/IBTM18-Silver.webp",
  description: "14 oz double-wall stainless steel travel mug with thermal plastic insulation, a spill-prevention slide lock lid, and a hook-shaped handle.",
  popular: false
},
{
  id: "ibtm16",
  isBelpromo: true,
  name: "Malva Stainless Steel Mug - 15 oz",
  code: "IBTM16",
  slug: "malva-stainless-steel-mug-15-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '4.5” W x 3.75” H x 3.5” Diameter',
  price: 9.89,
  image: "assets/assets/images/products/travel mugs/IBTM16/IBTM16-Silver.webp",
  description: "15 oz stainless steel mug with handle, double-wall construction, exterior brush polishing, and interior mirror polishing.",
  popular: false
},
{
  id: "ibtm320",
  isBelpromo: true,
  name: "Large Barrel Moscow Mule Mug - 17 oz",
  code: "IBTM320",
  slug: "large-barrel-moscow-mule-mug-17-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3.25" W x 5" H',
  price: 10.36,
  image: "assets/assets/images/products/travel mugs/IBTM320/IBTM320-Silver.webp",
  description: "17 oz large barrel stainless steel mug with handle, double-wall construction, and a brushed finish.",
  popular: false
},
{
  id: "ibtm361",
  isBelpromo: true,
  name: "Cork Bottom Travel Tumbler - 16 oz",
  code: "IBTM361",
  slug: "cork-bottom-travel-tumbler-16-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '7" H x 3" W',
  price: 12.51,
  image: "assets/assets/images/products/travel mugs/IBTM361/IBTM361-White.webp",
  description: "16 oz double-wall vacuum insulated stainless steel travel tumbler with a cork bottom and powder-finished coating.",
  popular: false
},
{
  id: "ibtm380",
  isBelpromo: true,
  name: "Wells Stainless Steel Camper Mug - 13.5 oz",
  code: "IBTM380",
  slug: "wells-stainless-steel-camper-mug-13-5-oz",
  category: "Travel Mugs",
  material: "Stainless Steel, Plastic Interior",
  size: '5" H x 3" W',
  price: 8.82,
  image: "assets/assets/images/products/travel mugs/IBTM380/IBTM380-Silver.webp",
  description: "13.5 oz stainless camper mug with a press-in transparent lid, stainless exterior, plastic interior, and EVA bottom pad.",
  popular: false
},
{
  id: "ibtm46",
  isBelpromo: true,
  name: "Largo Stemless Wine Glass with Lid - 11 oz",
  code: "IBTM46",
  slug: "largo-stemless-wine-glass-with-lid-11-oz",
  category: "Travel Mugs",
  material: "304 Stainless Steel",
  size: '3"W X 4.75"H X 2.25"B',
  price: 8.20,
  image: "assets/assets/images/products/travel mugs/IBTM46/IBTM46-White.webp",
  description: "11 oz double-wall vacuum-insulated stemless wine glass with popular stainless steel finish. BPA free, keeps drinks hot for 3 hours and cold for 5.",
  popular: false
},
{
  id: "ibtm40",
  isBelpromo: true,
  name: "Stainless Steel Mug with Side Lock Lid - 14 oz",
  code: "IBTM40",
  slug: "stainless-steel-mug-with-side-lock-lid-14-oz",
  category: "Travel Mugs",
  material: "Stainless Exterior / Stainless Interior",
  size: '3.5" W x 5.5" H',
  price: 9.21,
  image: "assets/assets/images/products/travel mugs/IBTM40/IBTM40-Silver.webp",
  description: "14 oz double-wall stainless steel mug with a plastic lid featuring a spill-prevention side lock.",
  popular: false
},
{
  id: "ibtm008",
  isBelpromo: true,
  name: "Insulated Stainless Steel Sublimation Mug - 10 oz",
  code: "IBTM008",
  slug: "insulated-stainless-steel-sublimation-mug-10-oz",
  category: "Travel Mugs",
  material: "304 Stainless Steel",
  size: '19.9"w x 15.2"h x 11.6"d',
  price: 12.99,
  image: "assets/assets/images/products/travel mugs/IBTM008/IBTM008-White.webp",
  description: "10 oz insulated stainless steel sublimation mug, perfect for full-color custom designs.",
  popular: false
},
{
  id: "ibtm010",
  isBelpromo: true,
  name: "Insulated Stainless Steel Sublimation Mug - 20 oz",
  code: "IBTM010",
  slug: "insulated-stainless-steel-sublimation-mug-20-oz",
  category: "Travel Mugs",
  material: "304 Stainless Steel",
  size: '3.4"w x 5.7"h',
  price: 14.05,
  image: "assets/assets/images/products/travel mugs/IBTM010/IBTM010-White.webp",
  description: "20 oz insulated stainless steel sublimation mug, perfect for large full-color custom designs.",
  popular: false
},
{
  id: "ibtm015",
  isBelpromo: true,
  name: "Sublimation SS Skinny Tumbler - 16 oz",
  code: "IBTM015",
  slug: "sublimation-ss-skinny-tumbler-16-oz",
  category: "Travel Mugs",
  material: "304 stainless steel",
  size: '2.9"w x 6.5"h',
  price: 11.89,
  image: "assets/assets/images/products/travel mugs/IBTM015/IBTM015-White.webp",
  description: "16 oz stainless steel skinny tumbler, perfect for full-color sublimation designs.",
  popular: false
},
{
  id: "ibtm005",
  isBelpromo: true,
  name: "Fine Stainless Steel Enamel Cup - 12 oz",
  code: "IBTM005",
  slug: "fine-stainless-steel-enamel-cup-12-oz",
  category: "Travel Mugs",
  material: "Enamel SPCC + 304 Stainless Steel Rim",
  size: '3.39"w x 3.14"h',
  price: 10.05,
  image: "assets/assets/images/products/travel mugs/IBTM005/IBTM005-White.webp",
  description: "12 oz fine stainless steel enamel cup, perfect for camping or everyday use.",
  popular: false
},
{
  id: "ibtm058",
  isBelpromo: true,
  name: "BPA Free Soup Mug",
  code: "IBTM058",
  slug: "bpa-free-soup-mug",
  category: "Travel Mugs",
  material: "Polypropylene",
  size: '4.25"D x 5"H',
  price: 5.59,
  image: "assets/assets/images/products/travel mugs/IBTM058/IBTM058-Red.webp",
  description: "BPA-free polypropylene soup mug, perfect for soups, noodles, or hot beverages on the go.",
  popular: false
},
{
  id: "ibtm200",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler - 14 oz",
  code: "IBTM200",
  slug: "double-wall-acrylic-tumbler-14-oz",
  category: "Travel Mugs",
  material: "Double Wall Acrylic",
  size: '2.5" Base x 6.5" H',
  price: 6.25,
  image: "assets/assets/images/products/travel mugs/IBTM200/IBTM200-Red.webp",
  description: "14 oz double wall acrylic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm170",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 20 oz",
  code: "IBTM170",
  slug: "double-wall-acrylic-tumbler-with-straw-20-oz",
  category: "Travel Mugs",
  material: "Double Wall Acrylic",
  size: '7.5" H x 4" Rim x 2.65" Base',
  price: 4.90,
  image: "assets/assets/images/products/travel mugs/IBTM170/IBTM170-Lime Green.webp",
  description: "20 oz double wall acrylic tumbler with a straw, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm150",
  isBelpromo: true,
  name: "Double Wall Solid Clear Orbit Acrylic Tumbler - 24 oz",
  code: "IBTM150",
  slug: "double-wall-solid-clear-orbit-acrylic-tumbler-24-oz",
  category: "Travel Mugs",
  material: "AS Double Wall Acrylic",
  size: '8.25" H x 3.85" W',
  price: 5.95,
  image: "assets/assets/images/products/travel mugs/IBTM150/IBTM150-Red.webp",
  description: "24 oz double wall solid clear orbit acrylic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm207",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 16 oz",
  code: "IBTM207",
  slug: "double-wall-acrylic-tumbler-with-straw-16-oz",
  category: "Travel Mugs",
  material: "AS Acrylic",
  size: '7" H x 2.5" W',
  price: 5.53,
  image: "assets/assets/images/products/travel mugs/IBTM207/IBTM207-Green.webp",
  description: "16 oz double wall acrylic tumbler with a straw, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm153",
  isBelpromo: true,
  name: "Tall Double Wall Orbit Acrylic Tumbler - 20 oz",
  code: "IBTM153",
  slug: "tall-double-wall-orbit-acrylic-tumbler-20-oz",
  category: "Travel Mugs",
  material: "AS Double Wall Acrylic",
  size: '8.75" H x 3.25" W',
  price: 6.16,
  image: "assets/assets/images/products/travel mugs/IBTM153/IBTM153-Lime Green.webp",
  description: "20 oz tall double wall orbit acrylic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm129",
  isBelpromo: true,
  name: "Single Wall Mason Jar - 24 oz",
  code: "IBTM129",
  slug: "single-wall-mason-jar-24-oz",
  category: "Travel Mugs",
  material: "AS Plastic",
  size: '6" H x 3" W',
  price: 4.57,
  image: "assets/assets/images/products/travel mugs/IBTM129/IBTM129-Red.webp",
  description: "24 oz single wall mason jar tumbler, perfect for a rustic feel on the go.",
  popular: false
},
{
  id: "ibtm007",
  isBelpromo: true,
  name: "Stemless Wine Tumbler - 12 oz",
  code: "IBTM007",
  slug: "stemless-wine-tumbler-12-oz",
  category: "Travel Mugs",
  material: "304 Stainless Steel",
  size: '4.38"D',
  price: 14.15,
  image: "assets/assets/images/products/travel mugs/IBTM007/IBTM007-White.webp",
  description: "12 oz stemless wine tumbler, perfect for full-color sublimation designs.",
  popular: false
},
{
  id: "ibtm014",
  isBelpromo: true,
  name: "Sublimation SS Skinny Tumbler - 20 oz",
  code: "IBTM014",
  slug: "sublimation-ss-skinny-tumbler-20-oz",
  category: "Travel Mugs",
  material: "304 stainless steel",
  size: '3.0"w x 8.3"h',
  price: 14.10,
  image: "assets/assets/images/products/travel mugs/IBTM014/IBTM014-White.webp",
  description: "20 oz stainless steel skinny tumbler, perfect for full-color sublimation designs.",
  popular: false
},
{
  id: "ibtm002",
  isBelpromo: true,
  name: "Tall Tube SS Thermal Tumbler - 20 oz",
  code: "IBTM002",
  slug: "tall-tube-ss-thermal-tumbler-20-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '9.96"w x 9.96"h x 2.875"d',
  price: 9.04,
  image: "assets/assets/images/products/travel mugs/IBTM002/IBTM002-White.webp",
  description: "20 oz tall tube stainless steel thermal tumbler, perfect for keeping your drinks hot or cold.",
  popular: false
},
{
  id: "ibtm003",
  isBelpromo: true,
  name: "Orca SS Thermal Travel Mug - 16 oz",
  code: "IBTM003",
  slug: "orca-ss-thermal-travel-mug-16-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '7.25"w x 7.25"h x 3.4"d',
  price: 16.19,
  image: "assets/assets/images/products/travel mugs/IBTM003/IBTM003-White.webp",
  description: "16 oz Orca stainless steel thermal travel mug, perfect for keeping your drinks hot or cold.",
  popular: false
},
{
  id: "ibtm011",
  isBelpromo: true,
  name: "Stainless Steel Sublimation Tumbler - 12 oz",
  code: "IBTM011",
  slug: "stainless-steel-sublimation-tumbler-12-oz",
  category: "Travel Mugs",
  material: "Stainless Steel",
  size: '3.3"w x 5.7"h',
  price: 12.68,
  image: "assets/assets/images/products/travel mugs/IBTM011/IBTM011-White.webp",
  description: "12 oz stainless steel sublimation tumbler, perfect for full-color custom designs.",
  popular: false
},
{
  id: "ibtm006",
  isBelpromo: true,
  name: "Fine Stainless Steel White Rim Cup - 12 oz",
  code: "IBTM006",
  slug: "fine-stainless-steel-white-rim-cup-12-oz",
  category: "Travel Mugs",
  material: "Enamel SPCC + 304 Stainless Steel Rim",
  size: '3.39"w x 3.14"h',
  price: 11.36,
  image: "assets/assets/images/products/travel mugs/IBTM006/IBTM006-White.webp",
  description: "12 oz fine stainless steel white rim cup, perfect for camping or everyday use.",
  popular: false
},
{
  id: "ibtm289",
  isBelpromo: true,
  name: "Copper Coated Moscow Mule Mug - 16 oz",
  code: "IBTM289",
  slug: "copper-coated-moscow-mule-mug-16-oz",
  category: "Travel Mugs",
  material: "Copper Coated Stainless Steel",
  size: '3.26" W x 3.7" H',
  price: 11.27,
  image: "assets/assets/images/products/travel mugs/IBTM289/IBTM289-Copper.webp",
  description: "16 oz copper coated stainless steel mug with a stainless steel handle, inspired by the classic Moscow Mule.",
  popular: false
},
{
  id: "ibtmc19",
  isBelpromo: true,
  name: "Double Wall Customized Plastic Tumbler - 18 oz",
  code: "IBTMC19",
  slug: "double-wall-customized-plastic-tumbler-18-oz",
  category: "Travel Mugs",
  material: "plastic",
  size: '7.3" H x 3.8" W',
  price: 2.92,
  image: "assets/assets/images/products/travel mugs/IBTMC19/IBTMC19-Green.webp",
  description: "18 oz double wall customized plastic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm253",
  isBelpromo: true,
  name: "Hombre Color Changing Tumbler - 16 oz",
  code: "IBTM253",
  slug: "hombre-color-changing-tumbler-16-oz",
  category: "Travel Mugs",
  material: "Plastic",
  size: '3.55" W x 5" H x 2.75" B',
  price: 2.72,
  image: "assets/assets/images/products/travel mugs/IBTM253/IBTM253-Pink.webp",
  description: "16 oz Hombre color changing tumbler, perfect for a fun and refreshing drink experience.",
  popular: false
},
{
  id: "ibbpk95",
  isBelpromo: true,
  name: "Monterey Sling Backpack",
  code: "IBBPK95",
  slug: "monterey-sling-backpack",
  category: "Backpacks",
  material: "210D PU Polyester",
  size: '9.84" W x 14.17" H x 3.15" D',
  price: 9.31,
  image: "assets/assets/images/products/backpacks/IBBPK95/IBBPK95-Red.webp",
  description: "Solid color sling backpack made of 210D PU polyester with a zipper closure, carrying strap, and foam interior.",
  popular: false
},

// ===============================================
// SPORTS MUGS
// ===============================================
{
  id: "ibsb20",
  isBelpromo: true,
  name: "Water Bottle with Push Cap - 20 oz",
  code: "IBSB20",
  slug: "water-bottle-with-push-cap-20-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '7.75" H x 3" W x 2" Brim',
  price: 1.15,
  image: "assets/assets/images/products/sports bottles/IBSB20/IBSB20-Black.webp",
  description: "20 oz flexi-grip easy squeeze water bottle with a ridged push cap and easy-flow drinking spout. BPA free.",
  popular: true
},
{
  id: "ibsb20usa",
  isBelpromo: true,
  name: "White Water Bottle with Push Cap - 20 oz",
  code: "IBSB20USA",
  slug: "white-water-bottle-with-push-cap-20-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '7.75" H x 3" W x 2" Brim',
  price: 1.22,
  image: "assets/assets/images/products/sports bottles/IBSB20USA/IBSB20USA-WhiteRed.webp",
  description: "20 oz high-density polyethylene water bottle with a flexi-grip easy squeeze action and a ridged push spout cap.",
  popular: false
},

{
  id: "ibsb101",
  isBelpromo: true,
  name: "Aluminum Water Bottle - 20 oz",
  code: "IBSB101",
  slug: "aluminum-water-bottle-20-oz",
  category: "Sports Bottles",
  material: "Aluminum",
  size: '8" H x 3" W',
  price: 4.92,
  image: "assets/assets/images/products/sports bottles/IBSB101/IBSB101-Lime Green.webp",
  description: "20 oz aluminum water bottle with a twist cap and carabiner for easy attachment. BPA free.",
  popular: false
},

{
  id: "ibsb1663",
  isBelpromo: true,
  name: "Frosted Plastic Water Bottle - 20 oz",
  code: "IBSB1663",
  slug: "frosted-plastic-water-bottle-20-oz",
  category: "Sports Bottles",
  material: "HDPE Plastic",
  size: '2.5" W x 7" H',
  price: 1.08,
  image: "assets/assets/images/products/sports bottles/IBSB1663/IBSB1663-Orange.webp",
  description: "20 oz frosted HDPE plastic water bottle, lead and BPA free. Made in the USA.",
  popular: false
},

{
  id: "ibsb329",
  isBelpromo: true,
  name: "Vulcan Stainless Steel Water Bottle with Strap - 34 oz",
  code: "IBSB329",
  slug: "vulcan-stainless-steel-water-bottle-with-strap-34-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '3.5”W x 10.5”H',
  price: 24.65,
  image: "assets/assets/images/products/sports bottles/IBSB329/IBSB329-Army Green.webp",
  description: "34 oz double-wall vacuum insulated stainless steel water bottle with a plastic flip lid, handle, and carrying strap.",
  popular: false
},
{
  id: "ibsb350",
  isBelpromo: true,
  name: "Houston Stainless Steel Water Bottle with Carrying Handle - 23 oz",
  code: "IBSB350",
  slug: "houston-stainless-steel-water-bottle-with-carrying-handle-23-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '2.5"W x 7.5"h',
  price: 6.38,
  image: "assets/assets/images/products/sports bottles/IBSB350/IBSB350-Navy Blue.webp",
  description: "23 oz single-wall stainless steel water bottle with an easy carry loop handle and a wide mouth for easy filling.",
  popular: false
},
{
  id: "ibsb56",
  isBelpromo: true,
  name: "Stella Plastic Water Bottle with Measurements - 40 oz",
  code: "IBSB56",
  slug: "stella-plastic-water-bottle-with-measurements-40-oz",
  category: "Sports Bottles",
  material: "Silicone, PCTG Plastic",
  size: '2.75" W x 9" H x 3.5" D',
  price: 5.10,
  image: "assets/assets/images/products/sports bottles/IBSB56/IBSB56-Blue.webp",
  description: "40 oz single-wall PCTG plastic water bottle with a screw-on lid, straw, retractable suction nozzle, carrying handle, and capacity measurements.",
  popular: false
},
{
  id: "ibsb346",
  isBelpromo: true,
  name: "Strike Plastic Water Bottle with Carrier Handle - 27 oz",
  code: "IBSB346",
  slug: "strike-plastic-water-bottle-with-carrier-handle-27-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '2" W x 8.5" H',
  price: 3.24	,
  image: "assets/assets/images/products/sports bottles/IBSB346/IBSB346-Navy Blue.webp",
  description: "27 oz single-wall plastic water bottle with an easy carry loop handle, twist-off cap, and shatter-proof design. BPA free.",
  popular: false
},

{
  id: "ibsb324",
  isBelpromo: true,
  name: "Levian Plastic Cola Shaped Water Bottle - 25 oz",
  code: "IBSB324",
  slug: "levian-plastic-cola-shaped-water-bottle-25-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '11" H x 2" W',
  price: 5.10,
  image: "assets/assets/images/products/sports bottles/IBSB324/IBSB324-Red.webp",
  description: "25 oz BPA-free PETG plastic water bottle with a cola-shaped design. Hand wash only.",
  popular: false
},

//NEW SPORTS BOTTLE STARTS HERE//
{
  id: "ibsb210",
  isBelpromo: true,
  name: "Sports Water Bottle with Straw - 22 oz",
  code: "IBSB210",
  slug: "sports-water-bottle-with-straw-22-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '9" H x 2" W x 3" B',
  price: 5.95,
  image: "assets/assets/images/products/sports bottles/IBSB210/IBSB210-Fuchsia.webp",
  description: "22 oz sports water bottle with a straw, perfect for staying hydrated on the go.",
  popular: true
},

{
  id: "ibsb232",
  isBelpromo: true,
  name: "Wide Mouth Water Bottle - 38 oz",
  code: "IBSB232",
  slug: "wide-mouth-water-bottle-38-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '3.54" W x 8.3" H',
  price: 6.16,
  image: "assets/assets/images/products/sports bottles/IBSB232/IBSB232-Lime Green.webp",
  description: "38 oz wide mouth plastic water bottle with a screw-on cap, color matching trim, and transparent outer wall.",
  popular: false
},
{
  id: "ibsb106",
  isBelpromo: true,
  name: "Aluminum Water Bottle - 24 oz",
  code: "IBSB106",
  slug: "aluminum-water-bottle-24-oz",
  category: "Sports Bottles",
  material: "Aluminum",
  size: '2.8" W x 10.25" H',
  price: 5.10,
  image: "assets/assets/images/products/sports bottles/IBSB106/IBSB106-MetRed.webp",
  description: "24 oz aluminum water bottle, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibsb006",
  isBelpromo: true,
  name: "Atlantic Cylindrical Plastic Water Bottle - 30 oz",
  code: "IBSB006",
  slug: "atlantic-cylindrical-plastic-water-bottle-30-oz",
  category: "Sports Bottles",
  material: "Plastic PET",
  size: '3" W x 9.75" H',
  price: 2.80,
  image: "assets/assets/images/products/sports bottles/IBSB006/IBSB006-Pink.webp",
  description: "30 oz Atlantic cylindrical plastic water bottle, perfect for staying hydrated.",
  popular: false
},
{
  id: "ibsb337",
  isBelpromo: true,
  name: "Juno Water Bottle with Flip Lid - 20 oz",
  code: "IBSB337",
  slug: "juno-water-bottle-with-flip-lid-20-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '2.5”W x 10”H',
  price: 6.41,
  image: "assets/assets/images/products/sports bottles/IBSB337/IBSB337-Blue.webp",
  description: "20 oz stainless steel vacuum water bottle with a grey flip lid, matte color coating, and double wall insulation.",
  popular: false
},
{
  id: "ibsb147",
  isBelpromo: true,
  name: "Plastic Sports Water Bottle with Flip Lid - 22 oz",
  code: "IBSB147",
  slug: "plastic-sports-water-bottle-with-flip-lid-22-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '9.5" H x 2.6" W',
  price: 5.31,
  image: "assets/assets/images/products/sports bottles/IBSB147/IBSB147-Lime Green.webp",
  description: "22 oz BPA-free plastic sports water bottle with a flip-top lid, screw-on cap, and easy carry handle.",
  popular: false
},
{
  id: "ibsb114",
  isBelpromo: true,
  name: "Stainless Steel Sports Bottle with Lid - 34 oz",
  code: "IBSB114",
  slug: "stainless-steel-sports-bottle-with-lid-34-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '3" W x 9" H',
  price: 10.53,
  image: "assets/assets/images/products/sports bottles/IBSB114/IBSB114-Teal.webp",
  description: "34 oz stainless steel sports bottle with a lid, perfect for staying hydrated.",
  popular: false
},
{
  id: "ibsb349",
  isBelpromo: true,
  name: "Transparent Plastic Water Bottle with Carrying Handle - 17 oz",
  code: "IBSB349",
  slug: "transparent-plastic-water-bottle-with-carrying-handle-17-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '2.75" W x 5.75" H',
  price: 4.04,
  image: "assets/assets/images/products/sports bottles/IBSB349/IBSB349-Pink.webp",
  description: "17 oz transparent plastic water bottle with a carrying handle, perfect for on-the-go hydration.",
  popular: false
},
{
  id: "ibsb222",
  isBelpromo: true,
  name: "Stainless Steel Canteen Water Bottle - 17 oz",
  code: "IBSB222",
  slug: "stainless-steel-canteen-water-bottle-17-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '8" H x 2.75" Base',
  price: 13.03,
  image: "assets/assets/images/products/sports bottles/IBSB222/IBSB222-Silver.webp",
  description: "17 oz stainless steel canteen water bottle, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb68",
  isBelpromo: true,
  name: "Plastic Sports Bottle with Capacity Markings - 64 oz",
  code: "IBSB68",
  slug: "plastic-sports-bottle-with-capacity-markings-64-oz",
  category: "Sports Bottles",
  material: "PCTG Plastic",
  size: '9.3" H x 4.45" W',
  price: 9.25,
  image: "assets/assets/images/products/sports bottles/IBSB68/IBSB68-Teal.webp",
  description: "64 oz plastic sports bottle with capacity markings, a silicone straw, and a carrying handle with flip open lid.",
  popular: false
},
{
  id: "ibsb009",
  isBelpromo: true,
  name: "Sinker Plastic Water Bottle - 19 oz",
  code: "IBSB009",
  slug: "sinker-plastic-water-bottle-19-oz",
  category: "Sports Bottles",
  material: "Plastic PETE",
  size: '4.5" W x 6.75" H x 2.35" B',
  price: 2.34,
  image: "assets/assets/images/products/sports bottles/IBSB009/IBSB009-Yellow.webp",
  description: "19 oz Sinker plastic water bottle, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb347",
  isBelpromo: true,
  name: "Fitness Plastic Water Bottle with Sip Straw - 30 oz",
  code: "IBSB347",
  slug: "fitness-plastic-water-bottle-with-sip-straw-30-oz",
  category: "Sports Bottles",
  material: "Plastic PCTG",
  size: '3" W x 9" H',
  price: 8.08,
  image: "assets/assets/images/products/sports bottles/IBSB347/IBSB347-Blue.webp",
  description: "30 oz fitness plastic water bottle with a sip straw, perfect for staying hydrated during workouts.",
  popular: false
},
{
  id: "ibsb252",
  isBelpromo: true,
  name: "Borneo Plastic Water Bottle with Carrying Handle - 24 oz",
  code: "IBSB252",
  slug: "borneo-plastic-water-bottle-with-carrying-handle-24-oz",
  category: "Sports Bottles",
  material: "AS Plastic",
  size: '2.75"w x 7.65"h',
  price: 4.83,
  image: "assets/assets/images/products/sports bottles/IBSB252/IBSB252-Blue.webp",
  description: "24 oz Borneo plastic water bottle with a carrying handle, perfect for on-the-go hydration.",
  popular: false
},

{
  id: "ibsb323",
  isBelpromo: true,
  name: "Wood Top Stainless Steel Water Bottle - 20 oz",
  code: "IBSB323",
  slug: "wood-top-stainless-steel-water-bottle-20-oz",
  category: "Sports Bottles",
  material: "Stainless Steel and Bamboo",
  size: '4.5" W x 9.75" H',
  price: 14.13,
  image: "assets/assets/images/products/sports bottles/IBSB323/IBSB323-Silver.webp",
  description: "20 oz stainless steel water bottle with a bamboo wood top, perfect for a natural and eco-friendly look.",
  popular: false
},
{
  id: "ibsb233",
  isBelpromo: true,
  name: "Vacuum Insulated Water Bottle with Carrying Strap - 17 oz",
  code: "IBSB233",
  slug: "vacuum-insulated-water-bottle-with-carrying-strap-17-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '9"H x 2.5" W',
  price: 5.62,
  image: "assets/assets/images/products/sports bottles/IBSB233/IBSB233-Black.webp",
  description: "17 oz vacuum insulated stainless steel water bottle with a carrying strap, perfect for on-the-go hydration.",
  popular: false
},
{
  id: "ibsb142",
  isBelpromo: true,
  name: "Plastic Sports Bottle with Push Top - 26 oz",
  code: "IBSB142",
  slug: "plastic-sports-bottle-with-push-top-26-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '2.25" W x 9.25" H',
  price: 1.11,
  image: "assets/assets/images/products/sports bottles/IBSB142/IBSB142-White.webp",
  description: "26 oz plastic sports bottle with a push top, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb26",
  isBelpromo: true,
  name: "Double Wall Stainless Steel Bottle - 18 oz",
  code: "IBSB26",
  slug: "double-wall-stainless-steel-bottle-18-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '10" H x 3" W',
  price: 17.02,
  image: "assets/assets/images/products/sports bottles/IBSB26/IBSB26-Black.webp",
  description: "18 oz double wall stainless steel bottle, perfect for keeping your drinks hot or cold.",
  popular: false
},
{
  id: "ibsb251",
  isBelpromo: true,
  name: "Gridiron Infuser Water Bottle - 27 oz",
  code: "IBSB251",
  slug: "gridiron-infuser-water-bottle-27-oz",
  category: "Sports Bottles",
  material: "Tritan Plastic",
  size: '2.50"W X 10.50"H X 2.25"B',
  price: 6.25,
  image: "assets/assets/images/products/sports bottles/IBSB251/IBSB251-Lime Green.webp",
  description: "27 oz Tritan plastic infuser water bottle, perfect for adding fruit or herbs to your drink.",
  popular: false
},
{
  id: "ibsb249",
  isBelpromo: true,
  name: "Chenab Plastic Water Bottle - 23 oz",
  code: "IBSB249",
  slug: "chenab-plastic-water-bottle-23-oz",
  category: "Sports Bottles",
  material: "Tritan™ Material",
  size: '2.65"w x 7.65"h',
  price: 5.20,
  image: "assets/assets/images/products/sports bottles/IBSB249/IBSB249-Light Blue.webp",
  description: "23 oz Tritan plastic water bottle, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb335",
  isBelpromo: true,
  name: "Kangaroo Glass Bottle in Neoprene Pouch - 25 oz",
  code: "IBSB335",
  slug: "kangaroo-glass-bottle-in-neoprene-pouch-25-oz",
  category: "Sports Bottles",
  material: "Glass",
  size: '3”W x 9”H',
  price: 9.36,
  image: "assets/assets/images/products/sports bottles/IBSB335/IBSB335-Navy Blue.webp",
  description: "25 oz Kangaroo glass bottle in a neoprene pouch, perfect for a stylish and protective hydration option.",
  popular: false
},
{
  id: "ibsb34",
  isBelpromo: true,
  name: "HDPE Plastic Sports Water Bottle - 32 oz",
  code: "IBSB34",
  slug: "hdpe-plastic-sports-water-bottle-32-oz",
  category: "Sports Bottles",
  material: "HDPE Plastic",
  size: '7.75" H x 3" W x 2" Brim',
  price: 2.44,
  image: "assets/assets/images/products/sports bottles/IBSB34/IBSB34-Neon Pink.webp",
  description: "32 oz HDPE plastic sports water bottle, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb135",
  isBelpromo: true,
  name: "Slim Stainless Steel Water Bottle - 25 oz",
  code: "IBSB135",
  slug: "slim-stainless-steel-water-bottle-25-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '10" H x 2.75" W',
  price: 7.66,
  image: "assets/assets/images/products/sports bottles/IBSB135/IBSB135-Blue.webp",
  description: "25 oz slim stainless steel water bottle with a metallic matte finish and flip-top lid with inside straw.",
  popular: false
},
{
  id: "ibsb334",
  isBelpromo: true,
  name: "Ransom Water Bottle with Strap - 17 oz",
  code: "IBSB334",
  slug: "ransom-water-bottle-with-strap-17-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '2.75”W x 7.80”H',
  price: 14.36,
  image: "assets/assets/images/products/sports bottles/IBSB334/IBSB334-Blue.webp",
  description: "17 oz double-wall vacuum insulated stainless steel water bottle with a plastic lid, stainless steel wrap, and carrying strap.",
  popular: false
},
{
  id: "ibsb35",
  isBelpromo: true,
  name: "HDPE Plastic Water Bottle with Quick Shot Lid - 32 oz",
  code: "IBSB35",
  slug: "hdpe-plastic-water-bottle-with-quick-shot-lid-32-oz",
  category: "Sports Bottles",
  material: "HDPE Plastic",
  size: '2.25"RIM X 3.25"W X 8.75"H',
  price: 2.75,
  image: "assets/assets/images/products/sports bottles/IBSB35/IBSB35-Neon Pink.webp",
  description: "32 oz HDPE plastic water bottle with a quick shot lid, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb28usa",
  isBelpromo: true,
  name: "Plastic Water Bottle with Push Cap - 28 oz",
  code: "IBSB28USA",
  slug: "plastic-water-bottle-with-push-cap-28-oz",
  category: "Sports Bottles",
  material: "HDPE Plastic",
  size: '9.8" H x 2.8" W x 2.25"Brim',
  price: 1.79,
  image: "assets/assets/images/products/sports bottles/IBSB28USA/IBSB28USA-WhiteGreen.webp",
  description: "28 oz HDPE plastic water bottle with a push cap, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb117",
  isBelpromo: true,
  name: "Bullet Sports Water Bottle - 26 oz",
  code: "IBSB117",
  slug: "bullet-sports-water-bottle-26-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '2.75" W x 10.25" H',
  price: 9.68,
  image: "assets/assets/images/products/sports bottles/IBSB117/IBSB117-Silver.webp",
  description: "26 oz single-wall stainless steel water bottle with silicone ring and carabiner. Features a twist cap for a water-tight seal. BPA free.",
  popular: false
},
{
  id: "ibsb291",
  isBelpromo: true,
  name: "Beau Water Bottle with Handle - 20 oz",
  code: "IBSB291",
  slug: "beau-water-bottle-with-handle-20-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '8" H x 3" W',
  price: 4.06,
  image: "assets/assets/images/products/sports bottles/IBSB291/IBSB291-Light Pink.webp",
  description: "20 oz Beau water bottle with a handle, perfect for easy carrying and hydration on the go.",
  popular: false
},
{
  id: "ibsb293",
  isBelpromo: true,
  name: "Athlete Plastic Water Bottle - 60 oz",
  code: "IBSB293",
  slug: "athlete-plastic-water-bottle-60-oz",
  category: "Sports Bottles",
  material: "Polypropylene",
  size: '4.25” W x 11.25” H',
  price: 3.83,
  image: "assets/assets/images/products/sports bottles/IBSB293/IBSB293-Smoke.webp",
  description: "60 oz Athlete plastic water bottle, perfect for staying hydrated during long workouts.",
  popular: false
},
{
  id: "ibsb28",
  isBelpromo: true,
  name: "Push Cap Plastic Water Bottle - 28 oz",
  code: "IBSB28",
  slug: "push-cap-plastic-water-bottle-28-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '9.8" H x 2.8" W x 2.25"Brim',
  price: 1.66,
  image: "assets/assets/images/products/sports bottles/IBSB28/IBSB28-Neon Green.webp",
  description: "28 oz plastic water bottle with a push cap and ridged cap design, perfect for on-the-go hydration.",
  popular: false
},
{
  id: "ibsb600",
  isBelpromo: true,
  name: "2-in-1 Cool Down Sports Kit",
  code: "IBSB600",
  slug: "2-in-1-cool-down-sports-kit",
  category: "Sports Bottles",
  material: "Bottle: AS Plastic; Towel: Polyester",
  size: '2.5” W x 6.75” H',
  price: 5.31,
  image: "assets/assets/images/products/sports bottles/IBSB600/IBSB600-Blue.webp",
  description: "Sports kit with a cooling towel and clear bottle holder, featuring a phone holder at the bottom. Bottle holds 350 ml (11.83 oz).",
  popular: false
},
{
  id: "ibsb119",
  isBelpromo: true,
  name: "Plastic Water Bottle - 24 oz",
  code: "IBSB119",
  slug: "plastic-water-bottle-24-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '9" H x 2.5" Diameter',
  price: 3.41,
  image: "assets/assets/images/products/sports bottles/IBSB119/IBSB119-Blue.webp",
  description: "24 oz slim translucent plastic water bottle with a screw-on lid, flip-top mechanism, and inside straw. BPA free.",
  popular: false
},
{
  id: "ibsb144",
  isBelpromo: true,
  name: "Sports Water Bottle with Straw - 19 oz",
  code: "IBSB144",
  slug: "sports-water-bottle-with-straw-19-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '10" H x 3" W',
  price: 8.12,
  image: "assets/assets/images/products/sports bottles/IBSB144/IBSB144-Red.webp",
  description: "19 oz plastic sports water bottle with a straw, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb02",
  isBelpromo: true,
  name: "Plastic Shaker Bottle - 25 oz",
  code: "IBSB02",
  slug: "plastic-shaker-bottle-25-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '8" H',
  price: 2.23,
  image: "assets/assets/images/products/sports bottles/IBSB02/IBSB02-Red.webp",
  description: "25 oz plastic shaker bottle, perfect for mixing protein shakes or other drinks on the go.",
  popular: false
},
{
  id: "ibsb151",
  isBelpromo: true,
  name: "Aluminum Water Bottle - 25 oz",
  code: "IBSB151",
  slug: "aluminum-water-bottle-25-oz",
  category: "Sports Bottles",
  material: "Aluminum",
  size: '10" H x 2.75" W',
  price: 7.55,
  image: "assets/assets/images/products/sports bottles/IBSB151/IBSB151-Red.webp",
  description: "25 oz aluminum water bottle with a smooth metallic finish, black flip-top lid, push-release cap, and carabiner.",
  popular: false
},
{
  id: "ibsb148",
  isBelpromo: true,
  name: "Plastic Sports Water Bottle with Drink Spout - 22 oz",
  code: "IBSB148",
  slug: "plastic-sports-water-bottle-with-drink-spout-22-oz",
  category: "Sports Bottles",
  material: "Plastic PETG",
  size: '3"w x 8"h',
  price: 5.63,
  image: "assets/assets/images/products/sports bottles/IBSB148/IBSB148-Lime Green.webp",
  description: "22 oz plastic sports water bottle with a drink spout, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb301s",
  isBelpromo: true,
  name: "Speckle Finish Water Bottle - 17 oz",
  code: "IBSB301S",
  slug: "speckle-finish-water-bottle-17-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '3.42" W x 10" H',
  price: 5.32,
  image: "assets/assets/images/products/sports bottles/IBSB301S/IBSB301S-Red.webp",
  description: "17 oz stainless steel water bottle with a speckle finish, perfect for on-the-go hydration.",
  popular: false
},
{
  id: "ibsb55",
  isBelpromo: true,
  name: "Sports Bottle with Twist Lid - 23 oz",
  code: "IBSB55",
  slug: "sports-bottle-with-twist-lid-23-oz",
  category: "Sports Bottles",
  material: "Recyclable Hard Plastic / Stainless Steel",
  size: '9.25" Height x 2.75 " Width',
  price: 2.55,
  image: "assets/assets/images/products/sports bottles/IBSB55/IBSB55-Orange.webp",
  description: "23 oz sports bottle with a twist lid, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb01",
  isBelpromo: true,
  name: "Shaker Bottle - 16 oz",
  code: "IBSB01",
  slug: "shaker-bottle-16-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '6" H x 3" Base',
  price: 2.10,
  image: "assets/assets/images/products/sports bottles/IBSB01/IBSB01-Red.webp",
  description: "16 oz plastic shaker bottle, perfect for mixing protein shakes or other drinks on the go.",
  popular: false
},
{
  id: "ibsb3263",
  isBelpromo: true,
  name: "Poly-Clear Plastic Water Bottle - 32 oz",
  code: "IBSB3263",
  slug: "poly-clear-plastic-water-bottle-32-oz",
  category: "Sports Bottles",
  material: "PET Plastic",
  size: '3.25" W X 8.75" H',
  price: 2.74,
  image: "assets/assets/images/products/sports bottles/IBSB3263/IBSB3263-Trans Red.webp",
  description: "32 oz poly-clear plastic water bottle, perfect for staying hydrated.",
  popular: false
},
{
  id: "ibsb03",
  isBelpromo: true,
  name: "Plastic Shaker Bottle with Mixer - 24 oz",
  code: "IBSB03",
  slug: "plastic-shaker-bottle-with-mixer-24-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '9.2"H x 3.3"W',
  price: 5.73,
  image: "assets/assets/images/products/sports bottles/IBSB03/IBSB03-Bright Pink.webp",
  description: "24 oz plastic shaker bottle with a mixer, perfect for protein shakes and smoothies.",
  popular: false
},
{
  id: "ibsb338577",
  isBelpromo: true,
  name: "Clear Plastic Carafe with Lid - 34 oz",
  code: "IBSB338577",
  slug: "clear-plastic-carafe-with-lid-34-oz",
  category: "Sports Bottles",
  material: "Plastic",
  size: '9.5" H x 4" W (Base)',
  price: 2.77,
  image: "assets/assets/images/products/sports bottles/IBSB338577/IBSB338577-Smoke.webp",
  description: "34 oz clear plastic carafe with a lid, perfect for serving water or other beverages.",
  popular: false
},
{
  id: "ibsb2463",
  isBelpromo: true,
  name: "Poly-Clear Bike Water Bottle - 24 oz",
  code: "IBSB2463",
  slug: "poly-clear-bike-water-bottle-24-oz",
  category: "Sports Bottles",
  material: "PET Plastic",
  size: '7" H',
  price: 2.34,
  image: "assets/assets/images/products/sports bottles/IBSB2463/IBSB2463-Clear.webp",
  description: "24 oz clear PET plastic bike water bottle with a contoured shape, leak-resistant super sipper lid, and high gloss clarity. Made in the USA.",
  popular: false
},
{
  id: "ibsb2465",
  isBelpromo: true,
  name: "Bike Water Bottle with Flip Top - 24 oz",
  code: "IBSB2465",
  slug: "bike-water-bottle-with-flip-top-24-oz",
  category: "Sports Bottles",
  material: "PET Plastic",
  size: '3" W x 7" H',
  price: 1.44,
  image: "assets/assets/images/products/sports bottles/IBSB2465/IBSB2465-Trans Red.webp",
  description: "24 oz bike water bottle with a flip top, perfect for staying hydrated while cycling.",
  popular: false
},
{
  id: "ibsb001",
  isBelpromo: true,
  name: "Stainless Steel Insulated Water Bottle - 17 oz",
  code: "IBSB001",
  slug: "stainless-steel-insulated-water-bottle-17-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '10.50"H x 2.85"D (tapers to 1.55")',
  price: 15.42,
  image: "assets/assets/images/products/sports bottles/IBSB001/IBSB001-White.webp",
  description: "17 oz stainless steel insulated water bottle, perfect for keeping your drinks hot or cold.",
  popular: false
},
{
  id: "ibsb004",
  isBelpromo: true,
  name: "Orca SS Sports Bottle - 20 oz",
  code: "IBSB004",
  slug: "orca-ss-sports-bottle-20-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '8.5"h x 1.3"d',
  price: 9.87,
  image: "assets/assets/images/products/sports bottles/IBSB004/IBSB004-White.webp",
  description: "20 oz Orca stainless steel sports bottle, perfect for full-color sublimation designs.",
  popular: false
},
{
  id: "ibsb072",
  isBelpromo: true,
  name: "Parvo Soft Plastic Water Bottle - 25 oz",
  code: "IBSB072",
  slug: "parvo-soft-plastic-water-bottle-25-oz",
  category: "Sports Bottles",
  material: "PETE Plastic",
  size: '2" W x 9" H x 3" B',
  price: 3.02,
  image: "assets/assets/images/products/sports bottles/IBSB072/IBSB072-Pink.webp",
  description: "25 oz Parvo soft plastic water bottle, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb257",
  isBelpromo: true,
  name: "Sheridan Recycled Plastic Bottle - 26 oz",
  code: "IBSB257",
  slug: "sheridan-recycled-plastic-bottle-26-oz",
  category: "Sports Bottles",
  material: "Recycled PET",
  size: '2.25" W x 8.15" H x 3" B',
  price: 4.12,
  image: "assets/assets/images/products/sports bottles/IBSB257/IBSB257-Red.webp",
  description: "26 oz sports water bottle made from 100% recycled PET material. Features a wide mouth, flap opener lid, and carrying handle.",
  popular: false
},
{
  id: "ibsb351",
  isBelpromo: true,
  name: "Yutan Wide Mouth Plastic Water Bottle - 40 oz",
  code: "IBSB351",
  slug: "yutan-wide-mouth-plastic-water-bottle-40-oz",
  category: "Sports Bottles",
  material: "PCTG Plastic",
  size: '3" W x 9.25" H x 3.5" B',
  price: 8.65,
  image: "assets/assets/images/products/sports bottles/IBSB351/IBSB351-White.webp",
  description: "40 oz Yutan wide mouth plastic water bottle, perfect for staying hydrated all day.",
  popular: false
},
{
  id: "ibsb016",
  isBelpromo: true,
  name: "Summit Black Bottle - 32 oz",
  code: "IBSB016",
  slug: "summit-black-bottle-32-oz",
  category: "Sports Bottles",
  material: "304 Stainless Steel",
  size: '7.48"w x 3.54"h',
  price: 18.32,
  image: "assets/assets/images/products/sports bottles/IBSB016/IBSB016-Black.webp",
  description: "32 oz Summit black bottle, perfect for full-color sublimation designs.",
  popular: false
},
{
  id: "ibsb301",
  isBelpromo: true,
  name: "Levian Cola Shaped Bottle - 17 oz",
  code: "IBSB301",
  slug: "levian-cola-shaped-bottle-17-oz",
  category: "Sports Bottles",
  material: "Stainless Interior / Exterior",
  size: '3.42" W x 10" H',
  price: 12.21,
  image: "assets/assets/images/products/sports bottles/IBSB301/IBSB301-Red.webp",
  description: "17 oz Levian cola-shaped vacuum bottle with double-wall insulation, a screw-on spill-resistant lid, and a wide mouth opening. BPA free.",
  popular: false
},
{
  id: "ibsb237",
  isBelpromo: true,
  name: "Vacuum Stainless Steel Water Bottle - 17 oz",
  code: "IBSB237",
  slug: "vacuum-stainless-steel-water-bottle-17-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '1.60"R X 2.80" W X 8.80"H',
  price: 5.91,
  image: "assets/assets/images/products/sports bottles/IBSB237/IBSB237-Red.webp",
  description: "17 oz double-wall vacuum insulated stainless steel water bottle with a spill-proof screw-on cap. BPA free, keeps drinks hot for 6 hours and cold for 12.",
  popular: false
},
{
  id: "ibsb227",
  isBelpromo: true,
  name: "Vacuum Stainless Steel Water Bottle - 32 oz",
  code: "IBSB227",
  slug: "vacuum-stainless-steel-water-bottle-32-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '10" H x 3.5" W',
  price: 16.48,
  image: "assets/assets/images/products/sports bottles/IBSB227/IBSB227-Silver.webp",
  description: "32 oz vacuum insulated stainless steel water bottle, designed to keep your drinks hot or cold during long adventures.",
  popular: false
},
{
  id: "ibsb018",
  isBelpromo: true,
  name: "Summit SS Water Bottle - 32 oz",
  code: "IBSB018",
  slug: "summit-ss-water-bottle-32-oz",
  category: "Sports Bottles",
  material: "304 stainless steel",
  size: '3.25"W x 9"H x 3.25"Dia',
  price: 15.45,
  image: "assets/assets/images/products/sports bottles/IBSB018/IBSB018-White.webp",
  description: "32 oz Summit stainless steel water bottle, perfect for full-color sublimation designs.",
  popular: false
},
{
  id: "ibsb225",
  isBelpromo: true,
  name: "Vacuum Stainless Steel Water Bottle - 27 oz",
  code: "IBSB225",
  slug: "vacuum-stainless-steel-water-bottle-27-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '3.5"W x 8.5"H',
  price: 15.70,
  image: "assets/assets/images/products/sports bottles/IBSB225/IBSB225-Silver.webp",
  description: "27 oz vacuum insulated stainless steel water bottle, perfect for keeping drinks hot or cold on the go.",
  popular: false
},
{
  id: "ibsb1055037",
  isBelpromo: true,
  name: "Bordeaux Glass Wine Bottle - 25 oz",
  code: "IBSB1055037",
  slug: "bordeaux-glass-wine-bottle-25-oz",
  category: "Sports Bottles",
  material: "Glass",
  size: '2.75"W X 11.50"H X 1"D',
  price: 2.25,
  image: "assets/assets/images/products/sports bottles/IBSB1055037/IBSB1055037-Clear.webp",
  description: "25 oz Bordeaux glass wine bottle, perfect for custom branding or gifting.",
  popular: false
},
{
  id: "ibsb105",
  isBelpromo: true,
  name: "Stainless Sports Water Bottle - 26 oz",
  code: "IBSB105",
  slug: "stainless-sports-water-bottle-26-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '10.75" H x 2.75" W',
  price: 8.71,
  image: "assets/assets/images/products/sports bottles/IBSB105/IBSB105-MetBlue.webp",
  description: "26 oz stainless steel sports water bottle with a unique twist cap design. BPA free and single insulated.",
  popular: false
},
{
  id: "ibtm170",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 20 oz",
  code: "IBTM170",
  slug: "double-wall-acrylic-tumbler-with-straw-20-oz",
  category: "Sports Bottles",
  material: "Double Wall Acrylic",
  size: '7.5" H x 4" Rim x 2.65" Base',
  price: 4.90,
  image: "assets/assets/images/products/travel mugs/IBTM170/IBTM170-Lime Green.webp",
  description: "20 oz double wall acrylic tumbler with a straw, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibsb271",
  isBelpromo: true,
  name: "Posh Stainless Steel Water Bottle - 20 oz",
  code: "IBSB271",
  slug: "posh-stainless-steel-water-bottle-20-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '2.75”W x 10”H',
  price: 14.78,
  image: "assets/assets/images/products/sports bottles/IBSB271/IBSB271-Light Pink.webp",
  description: "20 oz double-wall vacuum insulated stainless steel water bottle with a spill-proof screw-on cap and matte color finish.",
  popular: false
},
{
  id: "ibsb57",
  isBelpromo: true,
  name: "Winslow Stainless Steel Water Jug - 64 oz",
  code: "IBSB57",
  slug: "winslow-stainless-steel-water-jug-64-oz",
  category: "Sports Bottles",
  material: "Tritan Plastic / Stainless Steel",
  size: '4.5" W x 8.25" H x 4.75" D',
  price: 33.46,
  image: "assets/assets/images/products/sports bottles/IBSB57/IBSB57-Black.webp",
  description: "64 oz double-wall stainless steel water jug with a Tritan screw-on lid, press-in button, flip lid lock, and carrying handle.",
  popular: false
},
{
  id: "ibsb33",
  isBelpromo: true,
  name: "HDPE Plastic Water Bottle with Sipper Lid - 32 oz",
  code: "IBSB33",
  slug: "hdpe-plastic-water-bottle-with-sipper-lid-32-oz",
  category: "Sports Bottles",
  material: "HDPE Plastic",
  size: '7.75" H x 3" W x 2" Brim',
  price: 1.22,
  image: "assets/assets/images/products/sports bottles/IBSB33/IBSB33-Trans Red.webp",
  description: "32 oz HDPE plastic water bottle with a sipper lid, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb064",
  isBelpromo: true,
  name: "Lenexa Plastic Water Bottle - 34 oz",
  code: "IBSB064",
  slug: "lenexa-plastic-water-bottle-34-oz",
  category: "Sports Bottles",
  material: "Plastic PET",
  size: '3"W x 8.5"H',
  price: 1.76,
  image: "assets/assets/images/products/sports bottles/IBSB064/IBSB064-Red.webp",
  description: "34 oz Lenexa plastic water bottle, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibsb153",
  isBelpromo: true,
  name: "Aluminum Water Bottle with Snap Lid - 25 oz",
  code: "IBSB153",
  slug: "aluminum-water-bottle-with-snap-lid-25-oz",
  category: "Sports Bottles",
  material: "Aluminum",
  size: '2.95"w x 8"h',
  price: 5.73,
  image: "assets/assets/images/products/sports bottles/IBSB153/IBSB153-Red.webp",
  description: "25 oz aluminum water bottle with a snap lid, perfect for staying hydrated on the go.",
  popular: true
},
{
  id: "ibsb003",
  isBelpromo: true,
  name: "4-Piece Straw Pack with Brush",
  code: "IBSB003",
  slug: "4-piece-straw-pack-with-brush",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: 'Box: 4.5" W x 9" H | Straw: 9” L x 0.25” W',
  price: 2.17,
  image: "assets/assets/images/products/sports bottles/IBSB003/IBSB003-Pack.webp",
  description: "4-piece stainless steel straw pack with a cleaning brush, perfect for eco-friendly sipping on the go.",
  popular: false
},
{
  id: "ibsb141",
  isBelpromo: true,
  name: "Sicilia Stainless Steel Sports Water Bottle - 27 oz",
  code: "IBSB141",
  slug: "sicilia-stainless-steel-sports-water-bottle-27-oz",
  category: "Sports Bottles",
  material: "Stainless Steel",
  size: '9 1/2" H x 2 5/8" W',
  price: 9.25,
  image: "assets/assets/images/products/sports bottles/IBSB141/IBSB141-Blue.webp",
  description: "27 oz Sicilia stainless steel sports water bottle, perfect for staying hydrated on the go.",
  popular: false
},
{
  id: "ibtm161",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 16 oz",
  code: "IBTM161",
  slug: "double-wall-acrylic-tumbler-with-straw-16-oz",
  category: "Sports Bottles",
  material: "Acrylic",
  size: '6.25" H x 4" rim x 2.5" Base',
  price: 3.72,
  image: "assets/assets/images/products/travel mugs/IBTM161/IBTM161-Lime Green.webp",
  description: "16 oz double-wall acrylic tumbler with matching straw and lid. Durable, BPA-free, and insulated.",
  popular: false
},
{
  id: "ibtm150",
  isBelpromo: true,
  name: "Double Wall Solid Clear Orbit Acrylic Tumbler - 24 oz",
  code: "IBTM150",
  slug: "double-wall-solid-clear-orbit-acrylic-tumbler-24-oz",
  category: "Sports Bottles",
  material: "AS Double Wall Acrylic",
  size: '8.25" H x 3.85" W',
  price: 5.95,
  image: "assets/assets/images/products/travel mugs/IBTM150/IBTM150-Red.webp",
  description: "24 oz double wall solid clear orbit acrylic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibsbw323",
  isBelpromo: true,
  name: "Genie Plastic Water Bottle with Strap - 17 oz",
  code: "IBSBW323",
  slug: "genie-plastic-water-bottle-with-strap-17-oz",
  category: "Sports Bottles",
  material: "AS Plastic",
  size: '8.7" H x 2.5" W',
  price: 4.06,
  image: "assets/assets/images/products/sports bottles/IBSBW323/IBSBW323-Lime Green.webp",
  description: "17 oz BPA-free AS plastic water bottle with a sleek modern design and carrying strap. Hand wash only.",
  popular: false
},
//Acrylic Tumblers Starts Here//
{
  id: "ibtm129",
  isBelpromo: true,
  name: "Single Wall Mason Jar - 24 oz",
  code: "IBTM129",
  slug: "single-wall-mason-jar-24-oz",
  category: "Acrylic Tumblers",
  material: "AS Plastic",
  size: '6" H x 3" W',
  price: 4.57,
  image: "assets/assets/images/products/travel mugs/IBTM129/IBTM129-Red.webp",
  description: "24 oz single wall mason jar tumbler, perfect for a rustic feel on the go.",
  popular: false
},
{
  id: "ibtm153",
  isBelpromo: true,
  name: "Tall Double Wall Orbit Acrylic Tumbler - 20 oz",
  code: "IBTM153",
  slug: "tall-double-wall-orbit-acrylic-tumbler-20-oz",
  category: "Acrylic Tumblers",
  material: "AS Double Wall Acrylic",
  size: '8.75" H x 3.25" W',
  price: 6.16,
  image: "assets/assets/images/products/travel mugs/IBTM153/IBTM153-Lime Green.webp",
  description: "20 oz tall double wall orbit acrylic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm170",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 20 oz",
  code: "IBTM170",
  slug: "double-wall-acrylic-tumbler-with-straw-20-oz",
  category: "Acrylic Tumblers",
  material: "Double Wall Acrylic",
  size: '7.5" H x 4" Rim x 2.65" Base',
  price: 4.90,
  image: "assets/assets/images/products/travel mugs/IBTM170/IBTM170-Lime Green.webp",
  description: "20 oz double wall acrylic tumbler with a straw, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm256",
  isBelpromo: true,
  name: "Tilden Plastic Tumbler with Handle - 24 oz",
  code: "IBTM256",
  slug: "tilden-plastic-tumbler-with-handle-24-oz",
  category: "Acrylic Tumblers",
  material: "AS Plastic",
  size: '3.75" W x 8" H x 2.5" B',
  price: 7.88,
  image: "assets/assets/images/products/travel mugs/IBTM256/IBTM256-White.webp",
  description: "24 oz double-wall plastic tumbler with handle, screw-on lid, and color silicone spout. Straw included.",
  popular: false
},
{
  id: "ibtm161",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 16 oz",
  code: "IBTM161",
  slug: "double-wall-acrylic-tumbler-with-straw-16-oz",
  category: "Acrylic Tumblers",
  material: "Acrylic",
  size: '6.25" H x 4" rim x 2.5" Base',
  price: 3.72,
  image: "assets/assets/images/products/travel mugs/IBTM161/IBTM161-Lime Green.webp",
  description: "16 oz double-wall acrylic tumbler with matching straw and lid. Durable, BPA-free, and insulated.",
  popular: false
},
{
  id: "ibtm150",
  isBelpromo: true,
  name: "Double Wall Solid Clear Orbit Acrylic Tumbler - 24 oz",
  code: "IBTM150",
  slug: "double-wall-solid-clear-orbit-acrylic-tumbler-24-oz",
  category: "Acrylic Tumblers",
  material: "AS Double Wall Acrylic",
  size: '8.25" H x 3.85" W',
  price: 5.95,
  image: "assets/assets/images/products/travel mugs/IBTM150/IBTM150-Red.webp",
  description: "24 oz double wall solid clear orbit acrylic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm207",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler With Straw - 16 oz",
  code: "IBTM207",
  slug: "double-wall-acrylic-tumbler-with-straw-16-oz",
  category: "Acrylic Tumblers",
  material: "AS Acrylic",
  size: '7" H x 2.5" W',
  price: 5.53,
  image: "assets/assets/images/products/travel mugs/IBTM207/IBTM207-Green.webp",
  description: "16 oz double wall acrylic tumbler with a straw, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibtm200",
  isBelpromo: true,
  name: "Double Wall Acrylic Tumbler - 14 oz",
  code: "IBTM200",
  slug: "double-wall-acrylic-tumbler-14-oz",
  category: "Acrylic Tumblers",
  material: "Double Wall Acrylic",
  size: '2.5" Base x 6.5" H',
  price: 6.25,
  image: "assets/assets/images/products/travel mugs/IBTM200/IBTM200-Red.webp",
  description: "14 oz double wall acrylic tumbler, perfect for keeping your drinks cold and refreshing.",
  popular: false
},
{
  id: "ibat254",
  isBelpromo: true,
  name: "Moran Plastic Cocktail Ball with Straw - 15 oz",
  code: "IBAT254",
  slug: "moran-plastic-cocktail-ball-with-straw-15-oz",
  category: "Acrylic Tumblers",
  material: "Plastic",
  size: '2" W x 4" H x 1" B',
  price: 3.10,
  image: "assets/assets/images/products/acrylic tumblers/IBAT254/IBAT254-Clear.webp",
  description: "15 oz Moran plastic cocktail ball with a straw, perfect for serving fun and festive drinks.",
  popular: false
},
//   Stadium Cups Starts Here     //
{
  id: "ibsc16m",
  isBelpromo: true,
  name: "Color Changing Mood Stadium Cup - 16 oz",
  code: "IBSC16M",
  slug: "color-changing-mood-stadium-cup-16-oz",
  category: "Stadium Cups",
  material: "Polypropylene Plastic",
  size: '16 oz | 4 7/16” H X 2 9/16” BASE X 3.5” RIM',
  price: 1.12,
  image: "assets/assets/images/products/stadium cups/IBSC16M/IBSC16M-Blue.webp",
  description: "16 oz color-changing mood stadium cup, perfect for parties and events where the cup changes color with cold drinks.",
  popular: false
},
{
  id: "ibscff12",
  isBelpromo: true,
  name: "Flex Frosted Plastic Stadium Cup - 12 oz",
  code: "IBSCFF12",
  slug: "flex-frosted-plastic-stadium-cup-12-oz",
  category: "Stadium Cups",
  material: "Plastic",
  size: '4.25” H x 3” W x 2” B',
  price: 0.95,
  image: "assets/assets/images/products/stadium cups/IBSCFF12/IBSCFF12-Blue.webp",
  description: "12 oz Flex frosted plastic stadium cup, perfect for parties, events, and promotional giveaways.",
  popular: false
},
{
  id: "ibsc12",
  isBelpromo: true,
  name: "Plastic Stadium Cup - 12 oz",
  code: "IBSC12",
  slug: "plastic-stadium-cup-12-oz",
  category: "Stadium Cups",
  material: "Plastic",
  size: '12 oz. | 4.25” H X 2.25” BASE X 3 1/16” RIM',
  price: 0.66,
  image: "assets/assets/images/products/stadium cups/IBSC12/IBSC12-Yellow.webp",
  description: "12 oz plastic stadium cup, perfect for parties, events, and promotional giveaways.",
  popular: false
},
{
  id: "ibsc22",
  isBelpromo: true,
  name: "Plastic Stadium Cup - 22 oz",
  code: "IBSC22",
  slug: "plastic-stadium-cup-22-oz",
  category: "Stadium Cups",
  material: "Plastic",
  size: '22 oz | 5.5” H X 2 7/16” BASE X 3 9/16” RIM',
  price: 0.75,
  image: "assets/assets/images/products/stadium cups/IBSC22/IBSC22-Lime Green.webp",
  description: "22 oz plastic stadium cup, perfect for parties, events, and promotional giveaways.",
  popular: false
},
{
  id: "ibsc24m",
  isBelpromo: true,
  name: "Color Changing Mood Stadium Cup - 24 oz",
  code: "IBSC24M",
  slug: "color-changing-mood-stadium-cup-24-oz",
  category: "Stadium Cups",
  material: "Polypropylene Plastic",
  size: '3.75" W x 7" H x 2.75" B',
  price: 0.75,
  image: "assets/assets/images/products/stadium cups/IBSC24M/IBSC24M-Orange.webp",
  description: "24 oz color-changing mood stadium cup, perfect for parties and events where the cup changes color with cold drinks.",
  popular: false
},
{
  id: "ibsc16l",
  isBelpromo: true,
  name: "Plastic Stadium Cup with Lid and Straw - 16 oz",
  code: "IBSC16L",
  slug: "plastic-stadium-cup-with-lid-and-straw-16-oz",
  category: "Stadium Cups",
  material: "Plastic",
  size: '16 oz | 4 7/16” H X 2 9/16” BASE X 3.5” RIM',
  price: 1.30,
  image: "assets/assets/images/products/stadium cups/IBSC16L/IBSC16L-Red.webp", // Colorful default
  description: "16 oz plastic stadium cup with a matching lid and straw, perfect for parties, events, and promotional giveaways.",
  popular: false
},
{
  id: "ibsc04",
  isBelpromo: true,
  name: "Party Cup Shot Glasses - 2 oz",
  code: "IBSC04",
  slug: "party-cup-shot-glasses-2-oz",
  category: "Stadium Cups",
  material: "Plastic",
  size: '2.25" H x 2.25" Rim x 1.5" Base',
  price: 1.50,
  image: "assets/assets/images/products/stadium cups/IBSC04/IBSC04-Red.webp",
  description: "2 oz party cup shot glasses, perfect for parties, events, and promotional giveaways.",
  popular: false
},
{
  id: "ibsc32",
  isBelpromo: true,
  name: "Plastic Stadium Cup - 32 oz",
  code: "IBSC32",
  slug: "plastic-stadium-cup-32-oz",
  category: "Stadium Cups",
  material: "Plastic",
  size: '32 oz | 6.75” H X 2 7/8” BASE X 3 15/16” RIM',
  price: 1.13,
  image: "assets/assets/images/products/stadium cups/IBSC32/IBSC32-Orange.webp", // Colorful default
  description: "32 oz plastic stadium cup, perfect for parties, events, and promotional giveaways.",
  popular: false
},
{
  id: "ibscff16",
  isBelpromo: true,
  name: "Flex Frosted Plastic Stadium Cup - 16 oz",
  code: "IBSCFF16",
  slug: "flex-frosted-plastic-stadium-cup-16-oz",
  category: "Stadium Cups",
  material: "Polypropylene",
  size: '16 oz | 4 7/16” H X 2 9/16” BASE X 3.5” RIM',
  price: 0.91,
  image: "assets/assets/images/products/stadium cups/IBSCFF16/IBSCFF16-Pink.webp", // Colorful default
  description: "16 oz Flex frosted plastic stadium cup, perfect for parties, events, and promotional giveaways.",
  popular: true
},
{
  id: "ibtm253",
  isBelpromo: true,
  name: "Hombre Color Changing Tumbler - 16 oz",
  code: "IBTM253",
  slug: "hombre-color-changing-tumbler-16-oz",
category: "Stadium Cups",
  material: "Plastic",
  size: '3.55" W x 5" H x 2.75" B',
  price: 2.72,
  image: "assets/assets/images/products/travel mugs/IBTM253/IBTM253-Pink.webp",
  description: "16 oz Hombre color changing tumbler, perfect for a fun and refreshing drink experience.",
  popular: false
},
{
  id: "ibtm270",
  isBelpromo: true,
  name: "Stainless Steel Beer Cup - 16 oz",
  code: "IBTM270",
  slug: "stainless-steel-beer-cup-16-oz",
  category: "Stadium Cups",
  material: "201 Stainless Steel",
  size: '4.75" H x 3.75" Rim x 2.75" Base',
  price: 4.42,
  image: "assets/assets/images/products/travel mugs/IBTM270/IBTM270-Silver.webp",
  description: "16 oz stainless steel beer cup with a wide rim and powder-coated body, perfect for beverages on the go.",
  popular: false
},
{
  id: "ibsc16",
  isBelpromo: true,
  name: "Reusable Plastic Stadium Cup - 16 oz",
  code: "IBSC16",
  slug: "reusable-plastic-stadium-cup-16-oz",
  category: "Stadium Cups",
  material: "Plastic",
  size: '16 oz | 4 7/16” H X 2 9/16” BASE X 3.5” RIM',
  price: 0.74,
  image: "assets/assets/images/products/stadium cups/IBSC16/IBSC16-Coral.webp", // Colorful default
  description: "16 oz reusable plastic stadium cup, perfect for parties, events, and promotional giveaways.",
  popular: true
},
{
  id: "ibsc013",
  isBelpromo: true,
  name: "Full Color Stadium Cup - 16 oz",
  code: "IBSC013",
  slug: "full-color-stadium-cup-16-oz",
  category: "Stadium Cups",
  material: "Polypropylene (PP)",
  size: '3.50" D x 4.25" H',
  price: 1.32,
  image: "assets/assets/images/products/stadium cups/IBSC013/IBSC013-Promo1.webp", // Colorful default
  description: "16 oz full color stadium cup, perfect for vibrant, high-impact promotional giveaways and events.",
  popular: false
},

//Can coolers Starts Here//
{
  id: "ibccepu",
  isBelpromo: true,
  name: "Custom Collapsible Beer Can Cooler - 4mm",
  code: "IBCCEPU",
  slug: "custom-collapsible-beer-can-cooler-4mm",
  category: "Can Coolers",
  material: "Polyurethane Foam 4mm",
  size: '4” W x 4” H x 2.5” B',
  price: 0.74,
  image: "assets/assets/images/products/can coolers/IBCCEPU/IBCCEPU-Coral.webp", // Colorful default
  description: "Custom 4mm collapsible polyurethane foam can cooler, fits most 12-16 oz cans, longnecks, and water bottles.",
  popular: true
},
{
  id: "ibccpuast",
  isBelpromo: true,
  name: "Assorted Premium Collapsible Can Cooler - 4mm",
  code: "IBCCPUAST",
  slug: "assorted-premium-collapsible-can-cooler-4mm",
  category: "Can Coolers",
  material: "Polyurethane Foam",
  size: 'Holds most 12-16 oz cans',
  price: 0.77,
  image: "assets/assets/images/products/can coolers/IBCCPUAST/IBCCPUAST-Assorted.webp", // Colorful assorted default
  description: "Assorted premium 4mm collapsible polyurethane foam can cooler, fits most 12-16 oz cans, longnecks, and water bottles.",
  popular: false
},
{
  id: "ibccu018",
  isBelpromo: true,
  name: "Digital Pattern Foam Can Cooler",
  code: "IBCCU018",
  slug: "digital-pattern-foam-can-cooler",
  category: "Can Coolers",
  material: "Polyurethane 3MM Foam",
  size: 'Laying Flat: 5" H x 4" W',
  price: 1.45,
  image: "assets/assets/images/products/can coolers/IBCCU018/IBCCU018-Orange.webp", // Colorful default
  description: "Digital pattern 3mm polyurethane foam can cooler, perfect for vibrant promotional giveaways and events.",
  popular: false
},
{
  id: "ibccp001",
  isBelpromo: true,
  name: "Neoprene Collapsible Can Cooler",
  code: "IBCCP001",
  slug: "neoprene-collapsible-can-cooler",
  category: "Can Coolers",
  material: "3.5mm Neoprene",
  size: 'Fit 12 oz Cans',
  price: 1.21,
  image: "assets/assets/images/products/can coolers/IBCCP001/IBCCP001-Neon Orange.webp", // Colorful default
  description: "3.5mm neoprene collapsible can cooler, fits 12 oz cans, perfect for promotional giveaways and events.",
  popular: false
},
{
  id: "ibccs001",
  isBelpromo: true,
  name: "Stainless Steel Custom Can Cooler",
  code: "IBCCS001",
  slug: "stainless-steel-custom-can-cooler",
  category: "Can Coolers",
  material: "Stainless Steel Exterior | Foam Interior",
  size: '3.5" W x 4" H',
  price: 5.20,
  image: "assets/assets/images/products/can coolers/IBCCS001/IBCCS001-Promo1.webp", // Colorful/lively default
  description: "Stainless steel exterior can cooler with foam interior, perfect for keeping beverages cold during promotions and events.",
  popular: false
},
{
  id: "ibccu002",
  isBelpromo: true,
  name: "Zipper Beer Bottle Insulator",
  code: "IBCCU002",
  slug: "zipper-beer-bottle-insulator",
  category: "Can Coolers",
  material: "Polyurethane Foam",
  size: 'Fits 12oz Longneck Bottles',
  price: 1.69,
  image: "assets/assets/images/products/can coolers/IBCCU002/IBCCU002-Neon Orange.webp", // Colorful default
  description: "Zipper beer bottle insulator made from polyurethane foam, fits 12oz longneck bottles, perfect for events and promotions.",
  popular: false
},
{
  id: "ibccu019",
  isBelpromo: true,
  name: "Canvas Foam Can Cooler",
  code: "IBCCU019",
  slug: "canvas-foam-can-cooler",
  category: "Can Coolers",
  material: "Polyurethane 3MM Foam",
  size: 'Laying Flat: 4" W x 5" H',
  price: 0.94,
  image: "assets/assets/images/products/can coolers/IBCCU019/IBCCU019-Red.webp", // Colorful default
  description: "Canvas-style 3mm polyurethane foam can cooler, perfect for events, promotions, and everyday use.",
  popular: false
},
{
  id: "ibccp002",
  isBelpromo: true,
  name: "Neoprene Water Bottle Drawstring Insulator",
  code: "IBCCP002",
  slug: "neoprene-water-bottle-drawstring-insulator",
  category: "Can Coolers",
  material: "3mm Neoprene",
  size: 'Fits 12 oz. Longneck Bottles',
  price: 1.65,
  image: "assets/assets/images/products/can coolers/IBCCP002/IBCCP002-Neon Orange.webp",
  description: "3mm neoprene water bottle drawstring insulator, fits 12 oz longneck bottles, perfect for events and promotions.",
  popular: false
},
{
  id: "ibccpuf",
  isBelpromo: true,
  name: "Full Color Budget Collapsible Can Cooler",
  code: "IBCCPUF",
  slug: "full-color-budget-collapsible-can-cooler",
  category: "Can Coolers",
  material: "Polyurethane Foam",
  size: 'Holds most 12-16 oz. Cans, Longnecks, and Water Bottles',
  price: 2.51,
  image: "assets/assets/images/products/can coolers/IBCCPUF/IBCCPUF-Yellow.webp", // Colorful default
  description: "Full color budget collapsible polyurethane foam can cooler, fits most 12-16 oz cans, longnecks, and water bottles.",
  popular: false
},
{
  id: "ibcclim01",
  isBelpromo: true,
  name: "Collapsible Slim Can Cooler",
  code: "IBCCLIM01",
  slug: "collapsible-slim-can-cooler",
  category: "Can Coolers",
  material: "Polyurethane Foam",
  size: '3.54"W x 4.84"H',
  price: 0.94,
  image: "assets/assets/images/products/can coolers/IBCCLIM01/IBCCLIM01-Lime Green.webp", // Colorful default
  description: "Collapsible slim can cooler made from polyurethane foam, perfect for slim cans, events, and promotional giveaways.",
  popular: false
},
{
  id: "ibccp004",
  isBelpromo: true,
  name: "Neoprene Zippered Beer Bottle Coolie",
  code: "IBCCP004",
  slug: "neoprene-zippered-beer-bottle-coolie",
  category: "Can Coolers",
  material: "Neoprene | Rubber bottom",
  size: '7.5" H',
  price: 1.11,
  image: "assets/assets/images/products/can coolers/IBCCP004/IBCCP004-Neon Orange.webp", // Colorful default
  description: "Neoprene zippered beer bottle coolie with rubber bottom, perfect for keeping bottles cold at events and promotions.",
  popular: false
},
{
  id: "ibcczpu",
  isBelpromo: true,
  name: "Full Color Economy Collapsible Can Cooler",
  code: "IBCCZPU",
  slug: "full-color-economy-collapsible-can-cooler",
  category: "Can Coolers",
  material: "Polyurethane Foam",
  size: 'Fits 12oz Cans',
  price: 1.59,
  image: "assets/assets/images/products/can coolers/IBCCZPU/IBCCZPU-Promo1.webp", // Colorful/lively default
  description: "Full color economy collapsible polyurethane foam can cooler, fits 12oz cans, perfect for promotional giveaways and events.",
  popular: false
},
//Paper Cups Start Here//
{
  id: "ibpc013",
  isBelpromo: true,
  name: "Full Color Stadium Cup - 16 oz",
  code: "IBPC013",
  slug: "full-color-stadium-cup-16-oz",
  category: "Paper Cups",
  material: "Polypropylene (PP)",
  size: '3.50" D x 4.25" H',
  price: 1.37,
  image: "assets/assets/images/products/paper cups/IBPC013/IBPC013-Promo1.webp", // Colorful default
  description: "16 oz full color stadium cup, perfect for vibrant, high-impact promotional giveaways and events.",
  popular: false
},
{
  id: "ibpc052",
  isBelpromo: true,
  name: "Full Color Paper Cup - 16 oz",
  code: "IBPC052",
  slug: "full-color-paper-cup-16-oz",
  category: "Paper Cups",
  material: "FSC-certified paper",
  size: '5.25" H x 3.5" D',
  price: 1.81,
  image: "assets/assets/images/products/paper cups/IBPC052/IBPC052-Promo1.webp", // Colorful default
  description: "16 oz full color FSC-certified paper cup, perfect for vibrant, high-impact promotional giveaways and events.",
  popular: false
},
{
  id: "ibpc051",
  isBelpromo: true,
  name: "Full Color Paper Cup - 12 oz",
  code: "IBPC051",
  slug: "full-color-paper-cup-12-oz",
  category: "Paper Cups",
  material: "FSC Certified paper",
  size: '3.5" W x 4.4" H',
  price: 1.70,
  image: "assets/assets/images/products/paper cups/IBPC051/IBPC051-Promo1.webp", // Colorful default
  description: "12 oz full color FSC Certified paper cup, perfect for vibrant, high-impact promotional giveaways and events.",
  popular: false
},
{
  id: "ibpc049",
  isBelpromo: true,
  name: "Full Color Paper Cup - 5 oz",
  code: "IBPC049",
  slug: "full-color-paper-cup-5-oz",
  category: "Paper Cups",
  material: "FSC Certified paper",
  size: '2.5" W x 3" H',
  price: 1.37,
  image: "assets/assets/images/products/paper cups/IBPC049/IBPC049-Promo1.webp", // Colorful default
  description: "5 oz full color FSC Certified paper cup, perfect for vibrant, high-impact promotional giveaways and events.",
  popular: false
},
//Coasters//
{
  id: "ibc1",
  isBelpromo: true,
  name: "Round Foam Bud Coaster - 4 inch",
  code: "IBC1",
  slug: "round-foam-bud-coaster-4-inch",
  category: "Coasters",
  material: "Polyurethane Foam",
  size: '4" Diameter x 1/8" Thickness',
  price: 0.85,
  image: "assets/assets/images/products/coasters/IBC1/IBC1-Neon Orange.webp", // Colorful default
  description: "4 inch round polyurethane foam bud coaster, perfect for events, promotions, and everyday use.",
  popular: false
},
{
  id: "ibc02",
  isBelpromo: true,
  name: "Square Personalized Ceramic Coaster - 4 inch",
  code: "IBC02",
  slug: "square-personalized-ceramic-coaster-4-inch",
  category: "Coasters",
  material: "Ceramic",
  size: '4" W x 4" H',
  price: 2.51,
  image: "assets/assets/images/products/coasters/IBC02/IBC02-Promo2.webp", // Lively default
  description: "4 inch square personalized ceramic coaster with cork bottom pad, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibc2",
  isBelpromo: true,
  name: "Squared Foam Custom Coaster - 4 inch",
  code: "IBC2",
  slug: "squared-foam-custom-coaster-4-inch",
  category: "Coasters",
  material: "Polyurethane Foam",
  size: '4" W x 4" H',
  price: 0.72,
  image: "assets/assets/images/products/coasters/IBC2/IBC2-Neon Orange.webp", // Colorful default
  description: "4 inch squared polyurethane foam custom coaster, perfect for events, promotions, and everyday use.",
  popular: false
},
{
  id: "ibc01",
  isBelpromo: true,
  name: "Round Personalized Ceramic Coaster - 4 inch",
  code: "IBC01",
  slug: "round-personalized-ceramic-coaster-4-inch",
  category: "Coasters",
  material: "Ceramic",
  size: '4" Diameter',
  price: 2.51,
  image: "assets/assets/images/products/coasters/IBC01/IBC01-Promo1.webp",
  description: "4 inch round personalized ceramic coaster, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibgc01",
  isBelpromo: true,
  name: "Round Glass Coaster - 4 inch",
  code: "IBGC01",
  slug: "round-glass-coaster-4-inch",
  category: "Coasters",
  material: "Glass",
  size: '4" Diameter',
  price: 2.94,
  image: "assets/assets/images/products/coasters/IBGC01/IBGC01-Promo1.webp", // Lively default
  description: "4 inch round high-quality glass coaster, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibgc02",
  isBelpromo: true,
  name: "Square Custom Glass Coaster - 4 inch",
  code: "IBGC02",
  slug: "square-custom-glass-coaster-4-inch",
  category: "Coasters",
  material: "Glass",
  size: '4" W x 4" H',
  price: 2.94,
  image: "assets/assets/images/products/coasters/IBGC02/IBGC02-Promo1.webp", // Lively default
  description: "4 inch square custom glass coaster, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibc11",
  isBelpromo: true,
  name: "Round Marble and Wood Coaster with Bottle Opener - 4 inch",
  code: "IBC11",
  slug: "round-marble-and-wood-coaster-with-bottle-opener-4-inch",
  category: "Coasters",
  material: "Marble and Wood",
  size: '4" Diameter',
  price: 3.24,
  image: "assets/assets/images/products/coasters/IBC11/IBC11-White.webp",
  description: "4 inch round marble and wood coaster with bottle opener, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibcw06",
  isBelpromo: true,
  name: "Square Coaster Set with Stand - 6 Piece",
  code: "IBCW06",
  slug: "square-coaster-set-with-stand-6-piece",
  category: "Coasters",
  material: "430 Stainless Steel",
  size: 'Stand 3.75"W x 3.75"H Coasters 3.5"W x 3.5"H',
  price: 6.88,
  image: "assets/assets/images/products/coasters/IBCW06/IBCW06-Stainless Steel.webp",
  description: "6 piece square stainless steel coaster set with stand, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibc02f",
  isBelpromo: true,
  name: "Square Full Color Custom Glass Coaster - 4 inch",
  code: "IBC02F",
  slug: "square-full-color-custom-glass-coaster-4-inch",
  category: "Coasters",
  material: "Glass",
  size: '4" W x 4" H',
  price: 4.82,
  image: "assets/assets/images/products/coasters/IBC02F/IBC02F-Clear.webp", 
  description: "4 inch square full color custom glass coaster, perfect for vibrant, high-impact promotional giveaways and events.",
  popular: false
},
{
  id: "ibc08",
  isBelpromo: true,
  name: "Round Slate Coaster - 4 inch",
  code: "IBC08",
  slug: "round-slate-coaster-4-inch",
  category: "Coasters",
  material: "Slate",
  size: '4" Diameter',
  price: 2.51,
  image: "assets/assets/images/products/coasters/IBC08/IBC08-Black.webp", // Lively default
  description: "4 inch round slate coaster, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibc09",
  isBelpromo: true,
  name: "Square Slate Coaster - 4 inch",
  code: "IBC09",
  slug: "square-slate-coaster-4-inch",
  category: "Coasters",
  material: "Slate",
  size: '4"W X 4"H',
  price: 2.51,
  image: "assets/assets/images/products/coasters/IBC09/IBC09-Black.webp", 
  description: "4 inch square slate coaster, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibc03",
  isBelpromo: true,
  name: "Stainless Steel Round Coaster - 4 inch",
  code: "IBC03",
  slug: "stainless-steel-round-coaster-4-inch",
  category: "Coasters",
  material: "Stainless Steel",
  size: '4” Diameter',
  price: 2.41,
  image: "assets/assets/images/products/coasters/IBC03/IBC03-Silver.webp",
  description: "4 inch round stainless steel coaster, perfect for events, promotions, and home use.",
  popular: false
},
{
  id: "ibc10",
  isBelpromo: true,
  name: "Bamboo Coaster with Concealed Bottle Opener",
  code: "IBC10",
  slug: "bamboo-coaster-with-concealed-bottle-opener",
  category: "Coasters",
  material: "Bamboo and Metal",
  size: '3.5" W x 3.5" H',
  price: 1.71,
  image: "assets/assets/images/products/coasters/IBC10/IBC10-Brown.webp", // Main product image, NO Promo
  description: "3.5 inch square bamboo coaster with a concealed bottle opener, perfect for events, promotions, and home use.",
  popular: false
},
//Bottle Openers Start Here//
{
  id: "ibbo06",
  isBelpromo: true,
  name: "Bottle Opener Metal Keychain",
  code: "IBBO06",
  slug: "bottle-opener-metal-keychain",
  category: "Bottle Openers",
  material: "Metal- Aluminum",
  size: '3.25" W x .45" H',
  price: 1.26,
  image: "assets/assets/images/products/bottle openers/IBBO06/IBBO06-Orange.webp", // Main product image, NO Promo
  description: "3.25 inch metal aluminum bottle opener keychain, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibbo165",
  isBelpromo: true,
  name: "Reflection Metal Keychain with Bottle Opener",
  code: "IBBO165",
  slug: "reflection-metal-keychain-with-bottle-opener",
  category: "Bottle Openers",
  material: "Zinc Alloy",
  size: '1” W x 3.5” H',
  price: 2.18,
  image: "assets/assets/images/products/bottle openers/IBBO165/IBBO165-Silver.webp", // Main product image, NO Promo
  description: "Reflection metal keychain with bottle opener made from zinc alloy, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibbo148",
  isBelpromo: true,
  name: "Aluminum Bottle Opener Keychain",
  code: "IBBO148",
  slug: "aluminum-bottle-opener-keychain",
  category: "Bottle Openers",
  material: "Aluminum",
  size: '2.75" W x 1" H',
  price: 1.67,
  image: "assets/assets/images/products/bottle openers/IBBO148/IBBO148-Purple.webp", // Main product image, NO Promo
  description: "2.75 inch aluminum bottle opener keychain, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibbo112",
  isBelpromo: true,
  name: "Bottle Opener & LED Keychain",
  code: "IBBO112",
  slug: "bottle-opener-led-keychain",
  category: "Bottle Openers",
  material: "Plastic",
  size: '3" H x 2.85" W',
  price: 1.26,
  image: "assets/assets/images/products/bottle openers/IBBO112/IBBO112-Red.webp", // Main product image, NO Promo
  description: "Bottle opener and LED keychain, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibbo147",
  isBelpromo: true,
  name: "Portable Bottle Opener Keychain",
  code: "IBBO147",
  slug: "portable-bottle-opener-keychain",
  category: "Bottle Openers",
  material: "Aluminum",
  size: '3" W x 0.56" H',
  price: 1.26,
  image: "assets/assets/images/products/bottle openers/IBBO147/IBBO147-Red.webp", // Main product image, NO Promo
  description: "3 inch portable aluminum bottle opener keychain, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibbo4036",
  isBelpromo: true,
  name: "Stainless Steel Wine Bottle Opener",
  code: "IBBO4036",
  slug: "stainless-steel-wine-bottle-opener",
  category: "Bottle Openers",
  material: "Stainless Steel",
  size: '4.38"W x 1.13"H x 0.50"D',
  price: 3.86,
  image: "assets/assets/images/products/bottle openers/IBBO4036/IBBO4036-Silver.webp", // Main product image, NO Promo
  description: "Stainless steel wine bottle opener, perfect for events, promotions, and everyday use.",
  popular: false
},
{
  id: "ibbo4073",
  isBelpromo: true,
  name: "Stainless Steel Beer Bottle Opener",
  code: "IBBO4073",
  slug: "stainless-steel-beer-bottle-opener",
  category: "Bottle Openers",
  material: "Stainless Steel",
  size: '7 1/8" W x 1 1/2" H',
  price: 4.45,
  image: "assets/assets/images/products/bottle openers/IBBO4073/IBBO4073-Silver.webp", // Main product image, NO Promo
  description: "Stainless steel beer bottle opener, perfect for events, promotions, and everyday use.",
  popular: false
},
{
  id: "ibbo121",
  isBelpromo: true,
  name: "2-in-1 Bottle Opener Keychain",
  code: "IBBO121",
  slug: "2-in-1-bottle-opener-keychain",
  category: "Bottle Openers",
  material: "Metal",
  size: '5" W x 1.5" H (including keyring)',
  price: 3.18,
  image: "assets/assets/images/products/bottle openers/IBBO121/IBBO121-Black.webp", // Main product image, NO Promo
  description: "2-in-1 metal bottle opener keychain, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibbo54",
  isBelpromo: true,
  name: "Heart Shaped Bottle Opener Keychain",
  code: "IBBO54",
  slug: "heart-shaped-bottle-opener-keychain",
  category: "Bottle Openers",
  material: "Polish chrome metal",
  size: '3.25" x 1.25"',
  price: 2.97,
  image: "assets/assets/images/products/bottle openers/IBBO54/IBBO54-Silver.webp", // Main product image, NO Promo
  description: "3.25 inch heart shaped bottle opener keychain, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibbo12",
  isBelpromo: true,
  name: "Bottle Opener Keychain",
  code: "IBBO12",
  slug: "bottle-opener-keychain",
  category: "Bottle Openers",
  material: "Polish chrome metal",
  size: '3.25" x 1.15"',
  price: 2.86,
  image: "assets/assets/images/products/bottle openers/IBBO12/IBBO12-Silver.webp", // Main product image, NO Promo
  description: "3.25 inch polish chrome metal bottle opener keychain, perfect for events, promotions, and everyday carry.",
  popular: false
},
{
  id: "ibc06",
  isBelpromo: true,
  name: "Stainless Steel Square Coaster - 3.5 inch",
  code: "IBC06",
  slug: "stainless-steel-square-coaster-3-5-inch",
  category: "Coasters",
  material: "Stainless Steel",
  size: '3.5” W x 3.5” H',
  price: 2.41,
  image: "assets/assets/images/products/coasters/IBC06/IBC06-Silver.webp", // Main product image, NO Promo
  description: "3.5 inch square stainless steel coaster, perfect for events, promotions, and home use.",
  popular: false
},
//Beer Mugs Starts Here//
{
  id: "ibgw16",
  isBelpromo: true,
  name: "Glass Pint Beer Stein - 16 oz",
  code: "IBGW16",
  slug: "glass-pint-beer-stein-16-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '4.125" W x 5.875" H',
  price: 5.08,
  image: "assets/assets/images/products/beer glasses/IBGW16/IBGW16-Blue.webp", // Main product image, NO Promo
  description: "16 oz glass pint beer stein, perfect for events, promotions, and everyday use.",
  popular: false
},
{
  id: "ibgw25",
  isBelpromo: true,
  name: "Libbey Oktoberfest Beer Mug - 1 Liter",
  code: "IBGW25",
  slug: "libbey-oktoberfest-beer-mug-1-liter",
  category: "Beer Mugs",
  material: "Glass",
  size: '7.9" H x 4.2" W x 4.1" B',
  price: 11.66,
  image: "assets/assets/images/products/beer glasses/IBGW25/IBGW25-Blue.webp", // Main product image, NO Promo
  description: "1 liter Libbey Oktoberfest glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw0314al",
  isBelpromo: true,
  name: "Dimpled Glass Beer Mug - 17.75 oz",
  code: "IBGW0314AL",
  slug: "dimpled-glass-beer-mug-17-75-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '5.8" H x 3.3" D',
  price: 5.18,
  image: "assets/assets/images/products/beer glasses/IBGW0314AL/IBGW0314AL-Green.webp", // Main product image, NO Promo
  description: "17.75 oz dimpled glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5011",
  isBelpromo: true,
  name: "Libbey Rim Base Beer Mug - 15 oz",
  code: "IBGW5011",
  slug: "libbey-rim-base-beer-mug-15-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '5 3/8" H x 3" Rim x 2 1/2" Base',
  price: 4.44,
  image: "assets/assets/images/products/beer glasses/IBGW5011/IBGW5011-Blue.webp", // Main product image, NO Promo
  description: "15 oz Libbey rim base glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5092",
  isBelpromo: true,
  name: "Libbey Tankard Starburst Beer Mug - 16 oz",
  code: "IBGW5092",
  slug: "libbey-tankard-starburst-beer-mug-16-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '5.125" W x 6.25" H',
  price: 4.75,
  image: "assets/assets/images/products/beer glasses/IBGW5092/IBGW5092-Clear.webp", // Main product image, NO Promo
  description: "16 oz Libbey Tankard Starburst glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5272",
  isBelpromo: true,
  name: "Libbey Tavern Glass Beer Mug - 25 oz",
  code: "IBGW5272",
  slug: "libbey-tavern-glass-beer-mug-25-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '3.5" W x 7" H',
  price: 6.02,
  image: "assets/assets/images/products/beer glasses/IBGW5272/IBGW5272-Clear.webp", // Main product image, NO Promo
  description: "25 oz Libbey Tavern glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5273",
  isBelpromo: true,
  name: "Libbey Groomsmen Glass Beer Mug - 12 oz",
  code: "IBGW5273",
  slug: "libbey-groomsmen-glass-beer-mug-12-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '4.625" W x 5.5" H',
  price: 4.74,
  image: "assets/assets/images/products/beer glasses/IBGW5273/IBGW5273-Blue.webp", // Main product image, NO Promo
  description: "12 oz Libbey Groomsmen glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw53331",
  isBelpromo: true,
  name: "ARC Glass Beer Mug - 14 oz",
  code: "IBGW53331",
  slug: "arc-glass-beer-mug-14-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '5" W x 5.5" H',
  price: 5.86,
  image: "assets/assets/images/products/beer glasses/IBGW53331/IBGW53331-Blue.webp", // Main product image, NO Promo
  description: "14 oz ARC glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibcm31",
  isBelpromo: true,
  name: "Ceramic Beer Stein - 24 oz",
  code: "IBCM31",
  slug: "ceramic-beer-stein-24-oz",
  category: "Beer Mugs",
  material: "Ceramic",
  size: '3.5" W x 5.75" H x 4" B',
  price: 6.15,
  image: "assets/assets/images/products/ceramic mugs/IBCM31/IBCM31-Natural.webp",
  description: "Heavy-duty 24 oz ceramic beer stein with a square handle for a secure grip, perfect for beer or large coffees.",
  popular: false
},
{
  id: "ibgw53404",
  isBelpromo: true,
  name: "ARC Glass Beer Mug - 25 oz",
  code: "IBGW53404",
  slug: "arc-glass-beer-mug-25-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '5.5" W x 6.5" H',
  price: 6.36,
  image: "assets/assets/images/products/beer glasses/IBGW53404/IBGW53404-Clear.webp", // Main product image, NO Promo
  description: "25 oz ARC glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw97084",
  isBelpromo: true,
  name: "Libbey Mason Jar with Handle - 16 oz",
  code: "IBGW97084",
  slug: "libbey-mason-jar-with-handle-16-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '4.1" W x 5.3" H',
  price: 3.94,
  image: "assets/assets/images/products/beer glasses/IBGW97084/IBGW97084-Blue.webp", // Main product image, NO Promo
  description: "16 oz Libbey Mason Jar with handle, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibcmbm94",
  isBelpromo: true,
  name: "Beige Ceramic Beer Mug - 24 oz",
  code: "IBCMBM94",
  slug: "beige-ceramic-beer-mug-24-oz",
  category: "Beer Mugs",
  material: "Ceramic",
  size: '3.25" W x 5.25" H x 4" B',
  price: 6.15,
  image: "assets/assets/images/products/ceramic mugs/IBCM94/IBCM94-Beige.webp",
  description: "Personalized 24 oz beige ceramic beer mug with a straight body and footed base, ideal for restaurants or Oktoberfest.",
  popular: false
},
{
  id: "ibtm30",
  isBelpromo: true,
  name: "Stainless Steel Beer Mug",
  code: "IBTM30",
  slug: "stainless-steel-beer-mug",
  category: "Beer Mugs",
  material: "Stainless Steel",
  size: '5" H x 3" W x 3.75" D',
  price: 9.89,
  image: "assets/assets/images/products/travel mugs/IBTM30/IBTM30-Silver.webp",
  description: "Stainless steel beer mug, perfect for keeping your favorite brew cold and refreshing.",
  popular: false
},
{
  id: "ibgw1000038",
  isBelpromo: true,
  name: "Libbey Soccer Chalice Beer Glass - 21 oz",
  code: "IBGW1000038",
  slug: "libbey-soccer-chalice-beer-glass-21-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '4.25" W x 7.2" H x 4" B',
  price: 3.24,
  image: "assets/assets/images/products/beer glasses/IBGW1000038/IBGW1000038-Clear.webp", // Main product image, NO Promo
  description: "21 oz Libbey Soccer Chalice glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5027",
  isBelpromo: true,
  name: "Libbey Maritime Glass Beer Mug - 15 oz",
  code: "IBGW5027",
  slug: "libbey-maritime-glass-beer-mug-15-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '5" W x 5.125" H',
  price: 5.39,
  image: "assets/assets/images/products/beer glasses/IBGW5027/IBGW5027-Blue.webp", // Main product image, NO Promo
  description: "15 oz Libbey Maritime glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw38519",
  isBelpromo: true,
  name: "ARC Britannia Glass Beer Mug - 10 oz",
  code: "IBGW38519",
  slug: "arc-britannia-glass-beer-mug-10-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '3.00" W x 3.75" H x 2.31" B',
  price: 3.13,
  image: "assets/assets/images/products/beer glasses/IBGW38519/IBGW38519-Blue.webp", // Main product image, NO Promo
  description: "10 oz ARC Britannia glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw8670",
  isBelpromo: true,
  name: "ARC Ferdinand Glass Beer Mug - 18 oz",
  code: "IBGW8670",
  slug: "arc-ferdinand-glass-beer-mug-18-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '7 3/8" H x 3 1/8" Rim x 2 8/9" Base',
  price: 5.46,
  image: "assets/assets/images/products/beer glasses/IBGW8670/IBGW8670-Blue.webp", // Main product image, NO Promo
  description: "18 oz ARC Ferdinand glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw24",
  isBelpromo: true,
  name: "Libbey Oktoberfest Beer Mug - .5 Liter",
  code: "IBGW24",
  slug: "libbey-oktoberfest-beer-mug-half-liter",
  category: "Beer Mugs",
  material: "Glass",
  size: '6.25"H x 3.25" W x 3.5" B',
  price: 6.11,
  image: "assets/assets/images/products/beer glasses/IBGW24/IBGW24-Clear.webp", // Main product image, NO Promo
  description: ".5 Liter Libbey Oktoberfest glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibtm289",
  isBelpromo: true,
  name: "Copper Coated Moscow Mule Mug - 16 oz",
  code: "IBTM289",
  slug: "copper-coated-moscow-mule-mug-16-oz",
  category: "Beer Mugs",
  material: "Copper Coated Stainless Steel",
  size: '3.26" W x 3.7" H',
  price: 11.27,
  image: "assets/assets/images/products/travel mugs/IBTM289/IBTM289-Copper.webp",
  description: "16 oz copper coated stainless steel mug with a stainless steel handle, inspired by the classic Moscow Mule.",
  popular: false
},

{
  id: "ibtm270",
  isBelpromo: true,
  name: "Stainless Steel Beer Cup - 16 oz",
  code: "IBTM270",
  slug: "stainless-steel-beer-cup-16-oz",
  category: "Beer Mugs",
  material: "201 Stainless Steel",
  size: '4.75" H x 3.75" Rim x 2.75" Base',
  price: 4.42,
  image: "assets/assets/images/products/travel mugs/IBTM270/IBTM270-Silver.webp",
  description: "16 oz stainless steel beer cup with a wide rim and powder-coated body, perfect for beverages on the go.",
  popular: false
},
{
  id: "ibgw363413",
  isBelpromo: true,
  name: "Clear Glass Beer Growler - 64 oz",
  code: "IBGW363413",
  slug: "clear-glass-beer-growler-64-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '11.5" H x 4.5" Base x 1.5" R',
  price: 6.89,
  image: "assets/assets/images/products/beer glasses/IBGW363413/IBGW363413-Clear.webp", // Main product image, NO Promo
  description: "64 oz clear glass beer growler, perfect for craft beer lovers, events, and promotions.",
  popular: false
},
{
  id: "ibgw9800",
  isBelpromo: true,
  name: "Colored Mason Jar with Straw - 15 oz",
  code: "IBGW9800",
  slug: "colored-mason-jar-with-straw-15-oz",
  category: "Beer Mugs",
  material: "Glass/Tin/Plastic Straws",
  size: '5.2" H x 2.6" Rim x 2.6" Base',
  price: 2.13,
  image: "assets/assets/images/products/beer glasses/IBGW9800/IBGW9800-Green.webp", // Main product image, NO Promo
  description: "15 oz colored glass mason jar with straw, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw9709",
  isBelpromo: true,
  name: "Mason Jar Sampler Glass - 4.5 oz",
  code: "IBGW9709",
  slug: "mason-jar-sampler-glass-4-5-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '3.25" H x 1.5" Rim x 2" Base',
  price: 2.02,
  image: "assets/assets/images/products/beer glasses/IBGW9709/IBGW9709-Blue.webp", // Main product image, NO Promo
  description: "4.5 oz Mason Jar Sampler glass, perfect for tastings, events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw0625al",
  isBelpromo: true,
  name: "Brussels Glass Beer Tankard - 16.25 oz",
  code: "IBGW0625AL",
  slug: "brussels-glass-beer-tankard-16-25-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '3"W X 5.75"H X 3.25"B',
  price: 3.27,
  image: "assets/assets/images/products/beer glasses/IBGW0625AL/IBGW0625AL-Blue.webp", // Main product image, NO Promo
  description: "16.25 oz Brussels glass beer tankard, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibtm291",
  isBelpromo: true,
  name: "Stainless Steel Double Wall Mug with Handle - 14 oz",
  code: "IBTM291",
  slug: "stainless-steel-double-wall-mug-with-handle-14-oz",
  category: "Beer Mugs",
  material: "Stainless Steel",
  size: '3.1" W x 4.52" H',
  price: 8.82,
  image: "assets/assets/images/products/travel mugs/IBTM291/IBTM291-Silver.webp",
  description: "14 oz double wall stainless steel mug with a comfortable handle, perfect for keeping your drinks hot or cold.",
  popular: false
},
{
  id: "ibgw0378fr",
  isBelpromo: true,
  name: "Frosted Pint Glass - 16 oz",
  code: "IBGW0378FR",
  slug: "frosted-pint-glass-16-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '3.375"W x 5.8125"H',
  price: 2.17,
  image: "assets/assets/images/products/beer glasses/IBGW0378FR/IBGW0378FR-Frosted.webp", // Main product image, NO Promo
  description: "16 oz frosted glass pint glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5262",
  isBelpromo: true,
  name: "Super Taro Beer Mug - 33 oz",
  code: "IBGW5262",
  slug: "super-taro-beer-mug-33-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '4" W x 7.87" H',
  price: 6.38,
  image: "assets/assets/images/products/beer glasses/IBGW5262/IBGW5262-Blue.webp", // Main product image, NO Promo
  description: "33 oz Super Taro glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibcmbm09",
  isBelpromo: true,
  name: "Ceramic Beer Mug - 18.5 oz",
  code: "IBCMBM09",
  slug: "ceramic-beer-mug-18-5-oz",
  category: "Beer Mugs",
  material: "Stoneware",
  size: '5.75" H x 3" R x 3.95" B',
  price: 14.39,
  image: "assets/assets/images/products/ceramic mugs/IBCM09/IBCM09-Blue.webp",
  description: "Custom printed 18.5 oz beige stoneware beer stein with cobalt blue accents, perfect for Oktoberfest or events.",
  popular: false
},
{
  id: "ibgw0621al",
  isBelpromo: true,
  name: "Brussels Glass Beer Tankard - 16.25 oz",
  code: "IBGW0621AL",
  slug: "brussels-glass-beer-tankard-16-25-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '3"W X 5.75"H X 3.25"B',
  price: 3.75,
  image: "assets/assets/images/products/beer glasses/IBGW0621AL/IBGW0621AL-Pink.webp", // Main product image, NO Promo
  description: "16.25 oz Brussels glass beer tankard, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw26",
  isBelpromo: true,
  name: "Munich Glass Beer Mug - 14 oz",
  code: "IBGW26",
  slug: "munich-glass-beer-mug-14-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '5.25" H x 3.15" Rim x 2.25" Base',
  price: 3.67,
  image: "assets/assets/images/products/beer glasses/IBGW26/IBGW26-Blue.webp", // Main product image, NO Promo
  description: "14 oz Munich glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibcmbm20",
  isBelpromo: true,
  name: "Ceramic Tankard - 17 oz",
  code: "IBCMBM20",
  slug: "ceramic-tankard-17-oz",
  category: "Beer Mugs",
  material: "Ceramic",
  size: '6.45" H x 2.75" R x 3.75" B',
  price: 14.68,
  image: "assets/assets/images/products/ceramic mugs/IBCM20/IBCM20-Blue.webp",
  description: "Personalized 17 oz tankard beer mug made of natural coated stoneware with blue decorations on top, bottom, and handle.",
  popular: false
},
{
  id: "ibcmbm10",
  isBelpromo: true,
  name: "Ceramic Beer Stein - 18.5 oz",
  code: "IBCMBM10",
  slug: "ceramic-beer-stein-18-5-oz",
  category: "Beer Mugs",
  material: "Stoneware",
  size: '5.75" H x 3" R x 3.95" B',
  price: 14.39,
  image: "assets/assets/images/products/ceramic mugs/IBCM10/IBCM10-Brown.webp",
  description: "Custom printed 18.5 oz beige stoneware beer stein with brown accents, perfect for Oktoberfest or events.",
  popular: false
},
{
  id: "ibgw35",
  isBelpromo: true,
  name: "Munich Das Boot Beer Glass - 44 oz",
  code: "IBGW35",
  slug: "munich-das-boot-beer-glass-44-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '10” H x 4” W x 5.25” L',
  price: 11.83,
  image: "assets/assets/images/products/beer glasses/IBGW35/IBGW35-Clear.webp", // Main product image, NO Promo
  description: "44 oz Munich Das Boot glass beer boot, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibcmbm97",
  isBelpromo: true,
  name: "Bremen Ceramic Pilsner Glass - 15 oz",
  code: "IBCMBM97",
  slug: "bremen-ceramic-pilsner-glass-15-oz",
  category: "Beer Mugs",
  material: "Stoneware",
  size: '8.25" H x 2.75" W',
  price: 9.75,
  image: "assets/assets/images/products/ceramic mugs/IBCMBM97/IBCMBM97-Blue.webp",
  description: "15 oz stoneware ceramic pilsner glass, perfect for a unique beer-drinking experience.",
  popular: false
},
{
  id: "ibcmbm977",
  isBelpromo: true,
  name: "Bremen Mini Ceramic Beer Mug Shooter - 2 oz",
  code: "IBCMBM977",
  slug: "bremen-mini-ceramic-beer-mug-shooter-2-oz",
  category: "Beer Mugs",
  material: "Stoneware",
  size: '3" H x 2.5" W x 1.75" B',
  price: 3.83,
  image: "assets/assets/images/products/ceramic mugs/IBCM977/IBCM977-Natural.webp",
  description: "Miniature 2 oz ceramic beer mug with handle, perfect for shots or beer samplers.",
  popular: false
},
{
  id: "ibgw38518",
  isBelpromo: true,
  name: "ARC Britannia Glass Beer Mug - 20 oz",
  code: "IBGW38518",
  slug: "arc-britannia-glass-beer-mug-20-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '3.75" W x 4.94" H x 2.69" B',
  price: 3.61,
  image: "assets/assets/images/products/beer glasses/IBGW38518/IBGW38518-Blue.webp", // Main product image, NO Promo
  description: "20 oz ARC Britannia glass beer mug, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw363411",
  isBelpromo: true,
  name: "Amber Glass Beer Growler - 64 oz",
  code: "IBGW363411",
  slug: "amber-glass-beer-growler-64-oz",
  category: "Beer Mugs",
  material: "Glass",
  size: '11.5" H x 4.5" Base x 1.5" R',
  price: 6.89,
  image: "assets/assets/images/products/beer glasses/IBGW363411/IBGW363411-Amber.webp", // Main product image, NO Promo
  description: "64 oz amber glass beer growler, perfect for craft beer lovers, events, and promotions.",
  popular: false
},
{
  id: "ibtm320",
  isBelpromo: true,
  name: "Large Barrel Moscow Mule Mug - 17 oz",
  code: "IBTM320",
  slug: "large-barrel-moscow-mule-mug-17-oz",
  category: "Beer Mugs",
  material: "Stainless Steel",
  size: '3.25" W x 5" H',
  price: 10.36,
  image: "assets/assets/images/products/travel mugs/IBTM320/IBTM320-Silver.webp",
  description: "17 oz large barrel stainless steel mug with handle, double-wall construction, and a brushed finish.",
  popular: false
},
//Wine Glasses Start Here//
{
  id: "ibgw5414al",
  isBelpromo: true,
  name: "Rioja White Wine Glass - 10 oz",
  code: "IBGW5414AL",
  slug: "rioja-white-wine-glass-10-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2"W X 7.75"H X 2.75"B',
  price: 2.63,
  image: "assets/assets/images/products/wine glasses/IBGW5414AL/IBGW5414AL-Blue.webp", // Main product image, NO Promo
  description: "10 oz Rioja white wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw8303",
  isBelpromo: true,
  name: "ARC Stemless Wine Glass - 15 oz",
  code: "IBGW8303",
  slug: "arc-stemless-wine-glass-15-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2.5" R x 4.5" H',
  price: 2.10,
  image: "assets/assets/images/products/wine glasses/IBGW8303/IBGW8303-Blue.webp", // Main product image, NO Promo
  description: "15 oz ARC stemless wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw207",
  isBelpromo: true,
  name: "Stemless Wine Glass - 9 oz",
  code: "IBGW207",
  slug: "stemless-wine-glass-9-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2.15" W x 3.75" H',
  price: 2.08,
  image: "assets/assets/images/products/wine glasses/IBGW207/IBGW207-Blue.webp", // Main product image, NO Promo
  description: "9 oz stemless wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5468ap",
  isBelpromo: true,
  name: "Brunello Color Hue Wine Goblet - 11 oz",
  code: "IBGW5468AP",
  slug: "brunello-color-hue-wine-goblet-11-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2.45” W x 8.5” H x 3” B',
  price: 1.93,
  image: "assets/assets/images/products/wine glasses/IBGW5468AP/IBGW5468AP-Black.webp", // Main product image, NO Promo
  description: "11 oz Brunello color hue wine goblet, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw8832",
  isBelpromo: true,
  name: "Stemless Etched Wine Glass - 9 oz",
  code: "IBGW8832",
  slug: "stemless-etched-wine-glass-9-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2.25” W x 4”H',
  price: 2.11,
  image: "assets/assets/images/products/wine glasses/IBGW8832/IBGW8832-Purple.webp", // Main product image, NO Promo
  description: "9 oz stemless etched wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw8304",
  isBelpromo: true,
  name: "ARC Stemless Wine Glass - 21 oz",
  code: "IBGW8304",
  slug: "arc-stemless-wine-glass-21-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '3" W x 5" H',
  price: 2.36,
  image: "assets/assets/images/products/wine glasses/IBGW8304/IBGW8304-Pink.webp", // Main product image, colorful (Pink), NO Promo
  description: "21 oz ARC stemless wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw0760al",
  isBelpromo: true,
  name: "Silicia Stemless Wine Glass - 12 oz",
  code: "IBGW0760AL",
  slug: "silicia-stemless-wine-glass-12-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2.4” W x 4.5” H',
  price: 1.78,
  image: "assets/assets/images/products/wine glasses/IBGW0760AL/IBGW0760AL-Pink.webp", // Main product image, colorful (Pink), NO Promo
  description: "12 oz Silicia stemless wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw102",
  isBelpromo: true,
  name: "Plastic Champagne Flute - 6.7 oz",
  code: "IBGW102",
  slug: "plastic-champagne-flute-6-7-oz",
  category: "Wine Glasses",
  material: "PS Material",
  size: '2.5"w x 7"h',
  price: 3.13,
  image: "assets/assets/images/products/wine glasses/IBGW102/IBGW102-Clear.webp", // Main product image, NO Promo
  description: "6.7 oz durable plastic champagne flute made from versatile PS material. Hand wash only.",
  popular: false
},
{
  id: "ibgw8766",
  isBelpromo: true,
  name: "Libbey Wine Glass - 6.5 oz",
  code: "IBGW8766",
  slug: "libbey-wine-glass-6-5-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2.5" W x 6.75" H',
  price: 2.91,
  image: "assets/assets/images/products/wine glasses/IBGW8766/IBGW8766-Green.webp", // Main product image, colorful, NO Promo
  description: "6.5 oz Libbey glass wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw104",
  isBelpromo: true,
  name: "Stemless Plastic Wine Glass - 10 oz",
  code: "IBGW104",
  slug: "stemless-plastic-wine-glass-10-oz",
  category: "Wine Glasses",
  material: "PS Material",
  size: '2.5"w x 4"h',
  price: 2.24,
  image: "assets/assets/images/products/wine glasses/IBGW104/IBGW104-Clear.webp", // Main product image, NO Promo
  description: "10 oz stemless plastic wine glass made from durable PS material, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw101",
  isBelpromo: true,
  name: "Plastic White Wine Glass - 10 oz",
  code: "IBGW101",
  slug: "plastic-white-wine-glass-10-oz",
  category: "Wine Glasses",
  material: "PS Material",
  size: '3"w x 7"h',
  price: 3.17,
  image: "assets/assets/images/products/wine glasses/IBGW101/IBGW101-Clear.webp", // Main product image, NO Promo
  description: "10 oz plastic white wine glass made from durable PS material, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw5477al",
  isBelpromo: true,
  name: "Bolonia Wine Glass - 12 oz",
  code: "IBGW5477AL",
  slug: "bolonia-wine-glass-12-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '2.5"W x 8.25"H x 3"B',
  price: 2.09,
  image: "assets/assets/images/products/wine glasses/IBGW5477AL/IBGW5477AL-Green.webp", // Main product image, colorful Green, NO Promo
  description: "12 oz Bolonia glass wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw106",
  isBelpromo: true,
  name: "Plastic Stemless Wine Glass - 16 oz",
  code: "IBGW106",
  slug: "plastic-stemless-wine-glass-16-oz",
  category: "Wine Glasses",
  material: "PET Material",
  size: '2.75" W x 4.75" H',
  price: 2.04,
  image: "assets/assets/images/products/wine glasses/IBGW106/IBGW106-Blue.webp", // Main product image, colorful Blue, NO Promo
  description: "16 oz plastic stemless wine glass made from durable PET material, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgwc102",
  isBelpromo: true,
  name: "Lead Free Crystal Wine Glass - 13.25 oz",
  code: "IBGWC102",
  slug: "lead-free-crystal-wine-glass-13-25-oz",
  category: "Wine Glasses",
  material: "Lead Free Crystal Glass",
  size: '8 13/16" H x 2 3/8" Rim x 3" Base',
  price: 7.02,
  image: "assets/assets/images/products/wine glasses/IBGWC102/IBGWC102-Green.webp", // Main product image, colorful Green, NO Promo
  description: "13.25 oz lead free crystal glass wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibgw2015",
  isBelpromo: true,
  name: "ARC Perfection Stemless Wine Glass - 5.5 oz",
  code: "IBGW2015",
  slug: "arc-perfection-stemless-wine-glass-5-5-oz",
  category: "Wine Glasses",
  material: "Glass",
  size: '3 1/4" H x 1 7/8" Rim x 1 1/2" Base',
  price: 2.12,
  image: "assets/assets/images/products/wine glasses/IBGW2015/IBGW2015-Green.webp", // Main product image, colorful Green, NO Promo
  description: "5.5 oz ARC Perfection stemless wine glass, perfect for events, promotions, and parties.",
  popular: false
},
{
  id: "ibtm47i",
  isBelpromo: true,
  name: "Iridescent Stemless Wine Glass with Lid - 12 oz",
  code: "IBTM47I",
  slug: "iridescent-stemless-wine-glass-with-lid-12-oz",
  category: "Wine Glasses",
  material: "Stainless Steel, Plastic",
  size: '3"W X 4.75"H X 2.25"B',
  price: 3.20,
  image: "assets/assets/images/products/travel mugs/IBTM47I/IBTM47I-Pink.webp",
  description: "12 oz iridescent stemless wine glass with a clear plastic lid. Features a stainless steel exterior and plastic interior.",
  popular: true
},
];

// ============================================================
// LAZY LOADING - IMAGES (Add after products array)
// ============================================================

/**
 * Lazy load images using Intersection Observer API
 */
function initLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.getAttribute('data-src');

          if (src) {
            img.src = src;
            img.removeAttribute('data-src');
            img.classList.add('loaded');
          }

          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });

    document.querySelectorAll('.lazy-image').forEach(img => {
      imageObserver.observe(img);
    });
  } else {
    // Fallback for older browsers
    document.querySelectorAll('.lazy-image').forEach(img => {
      const src = img.getAttribute('data-src');
      if (src) {
        img.src = src;
        img.removeAttribute('data-src');
      }
    });
  }
}

/**
 * Lazy load background images (for divs with background-image)
 */
function initLazyBackground() {
  if ('IntersectionObserver' in window) {
    const bgObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const bg = el.getAttribute('data-bg');

          if (bg) {
            el.style.backgroundImage = `url(${bg})`;
            el.removeAttribute('data-bg');
            el.classList.add('loaded');
          }

          observer.unobserve(el);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });

    document.querySelectorAll('[data-bg]').forEach(el => {
      bgObserver.observe(el);
    });
  }
}

// -------------------------------------------------
// 2. RENDER ENGINE WITH PAGINATION - FIXED VERSION
// -------------------------------------------------
(function () {
  "use strict";



  const grid = document.getElementById('product-grid');
  const popularGrid = document.getElementById('popular-grid');
  const sidebar = document.getElementById('sidebar');
  const emptyState = document.getElementById('empty-state');
  const countLabel = document.getElementById('product-count-label');
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');

  // ✅ PAGINATION SETTINGS
  const PRODUCTS_PER_PAGE = 16;
  let currentPage = 1;
  let totalPages = 1;

  let currentCategory = 'All Products';
  let selectedMaterials = [];
  let selectedSizes = [];
  let searchTerm = '';

  // ✅ STORE FIXED RANDOM VALUES FOR POPULAR PRODUCTS
  let popularCache = null;

  // ✅ PAGINATION CONTAINER
  const paginationContainer = document.getElementById('pagination-container');
  if (!paginationContainer) {
    const container = document.createElement('div');
    container.id = 'pagination-container';
    container.className = 'flex justify-center items-center gap-2 mt-8 py-4';
    const gridParent = grid.parentElement;
    if (gridParent) {
      gridParent.appendChild(container);
    }
  }

  function getCategories() {
    const cats = products.map(p => p.category);
    const uniqueCats = [...new Set(cats)];
    // Alphabetical sort (case-insensitive)
    uniqueCats.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    return ['All Products', ...uniqueCats];
  }

  function getSizes() {
    const sizeSet = new Set();
    products.forEach(p => {
      if (p.size) {
        const normalized = p.size.trim().replace(/\s+/g, ' ');
        sizeSet.add(normalized);
      }
    });
    return [...sizeSet];
  }

  function getCategoryCount(cat) {
    if (cat === 'All Products') return products.length;
    return products.filter(p => p.category === cat).length;
  }



  function getFilteredProducts() {
    let result = products;

    if (currentCategory !== 'All Products') {
      result = result.filter(p => p.category === currentCategory);
    }

    // MATERIAL FILTER REMOVED - No longer filtering by material

    if (selectedSizes.length > 0) {
      result = result.filter(p => {
        if (!p.size) return false;
        const normalizedProductSize = p.size.trim().replace(/\s+/g, ' ');
        return selectedSizes.some(size => {
          const normalizedFilterSize = size.trim().replace(/\s+/g, ' ');
          return normalizedProductSize === normalizedFilterSize;
        });
      });
    }

    if (searchTerm.trim() !== '') {
      const s = searchTerm.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(s) ||
        p.code.toLowerCase().includes(s) ||
        p.category.toLowerCase().includes(s) ||
        p.material.toLowerCase().includes(s)
      );
    }
    return result;
  }

  function getSortedProducts(filtered) {
    const sortVal = sortSelect.value;
    const arr = [...filtered];
    if (sortVal === 'price-low') arr.sort((a, b) => a.price - b.price);
    else if (sortVal === 'price-high') arr.sort((a, b) => b.price - a.price);
    else if (sortVal === 'newest') arr.reverse();
    else arr.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    return arr;
  }

  function getPaginatedProducts(sorted) {
    totalPages = Math.ceil(sorted.length / PRODUCTS_PER_PAGE);
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const end = start + PRODUCTS_PER_PAGE;
    return sorted.slice(start, end);
  }

  function renderPagination(totalItems) {
    const container = document.getElementById('pagination-container');
    if (!container) return;

    totalPages = Math.ceil(totalItems / PRODUCTS_PER_PAGE);

    if (totalPages <= 1) {
      container.innerHTML = '';
      return;
    }

    let html = `
      <button class="pagination-btn prev-btn ${currentPage === 1 ? 'disabled' : ''}" 
              ${currentPage === 1 ? 'disabled' : ''}
              data-page="prev">
        <i class="fa-solid fa-chevron-left"></i>
      </button>
    `;

    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    if (startPage > 1) {
      html += `<button class="pagination-btn" data-page="1">1</button>`;
      if (startPage > 2) {
        html += `<span class="pagination-dots">...</span>`;
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        html += `<span class="pagination-dots">...</span>`;
      }
      html += `<button class="pagination-btn" data-page="${totalPages}">${totalPages}</button>`;
    }

    html += `
      <button class="pagination-btn next-btn ${currentPage === totalPages ? 'disabled' : ''}" 
              ${currentPage === totalPages ? 'disabled' : ''}
              data-page="next">
        <i class="fa-solid fa-chevron-right"></i>
      </button>
    `;

    container.innerHTML = html;

    container.querySelectorAll('.pagination-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        if (this.disabled) return;
        const page = this.dataset.page;
        if (page === 'prev' && currentPage > 1) {
          currentPage--;
        } else if (page === 'next' && currentPage < totalPages) {
          currentPage++;
        } else if (page !== 'prev' && page !== 'next') {
          currentPage = parseInt(page);
        }
        renderProducts();
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function createProductCard(product) {

    const div = document.createElement('div');

    div.className = 'premium-card p-4 relative flex flex-col h-full product-card opacity-0 group cursor-pointer';

    div.dataset.id = product.id;

    const link = `product.html?id=${product.id}`;

    // ============================================================
    // CATEGORY
    // ============================================================

    const category = product.category?.toLowerCase().trim() || '';

    // ============================================================
    // APPAREL
    // ============================================================

    const isTShirt =
      category.includes('t-shirt') ||
      category.includes('tshirt') ||
      category.includes('t shirt');

    const isHoodie =
      category.includes('hoodie');

    const isPulloverHoodie =
      category.includes('pullover hoodie') ||
      category.includes('pullover hoodies');

    const isFullZipHoodie =
      category.includes('full zip hoodie') ||
      category.includes('full zip hoodies');

    const isCrewneck =
      category.includes('crewneck');

    const isSweatshirt =
      category.includes('sweatshirt') ||
      category.includes('sweatshirts');

    const isPants =
      category.includes('pants') ||
      category.includes('pant') ||
      category.includes('jogger') ||
      category.includes('joggers') ||
      category.includes('sweatpants') ||
      category.includes('sweat pant') ||
      category.includes('sweat pants');

    const isJoggers =
      category.includes('jogger') ||
      category.includes('joggers') ||
      category.includes('sweatpants') ||
      category.includes('sweat pant') ||
      category.includes('sweat pants');

    const isShorts =
      category.includes('short') ||
      category.includes('shorts') ||
      category.includes('fleece short') ||
      category.includes('fleece shorts');

    const isTankTop =
      category.includes('tank top') ||
      category.includes('tank tops') ||
      category.includes('tanktop');

    const isApparel =
      isTShirt ||
      isHoodie ||
      isPulloverHoodie ||
      isFullZipHoodie ||
      isCrewneck ||
      isSweatshirt ||
      isPants ||
      isJoggers ||
      isShorts ||
      isTankTop;

    // ============================================================
    // BAGS
    // ============================================================

    const isToteBag =
      category.includes('tote bag') ||
      category.includes('tote bags');

    const isNonWovenBag =
      category.includes('non-woven') ||
      category.includes('non woven');

    const isWineTote =
      category.includes('wine tote') ||
      category.includes('wine totes');

    const isWineBag =
      category.includes('wine bag') ||
      category.includes('wine bags');

    const isShoeBag =
      category.includes('shoe bag') ||
      category.includes('shoe bags');

    const isBag =
      isToteBag ||
      isNonWovenBag ||
      isWineTote ||
      isWineBag ||
      isShoeBag;

    // ============================================================
    // OTHERS
    // ============================================================

    const isBlanket =
      category === 'blankets' ||
      category === 'blanket';

    const isCap =
      category.includes('cap') ||
      category.includes('caps');

    const isBeanie =
      category.includes('beanie') ||
      category.includes('beanies');

    const isAccessory =
      isCap ||
      isBeanie;




    // ============================================================
    // HIDE MOCKUP
    // Apparel + Blankets = NO MOCKUP
    // ============================================================

    const hideMockup =
      isBlanket ||
      isApparel;

    // ============================================================
    // PRICE LABEL LOGIC
    // ============================================================

    const isBelpromo = product.isBelpromo === true;   // ✅ ADD this line
    const showSetupWas = !isBlanket;   // ============================================================
    // SIZE BADGE
    // ============================================================

    const sizeBadge = product.size ? `
        <div class="relative flex justify-center -mt-[1px] mb-3 z-10">
            <span class="bg-brand-navy/90 text-white text-[9px] font-medium px-3 py-0.5 rounded border border-white/10 shadow-md backdrop-blur-sm whitespace-nowrap">
                ${product.size}
            </span>
        </div>
    ` : '';

    // ============================================================
    // CARD HTML
    // ============================================================

    div.innerHTML = `

        <span class="absolute top-1 left-4 bg-brand-navy text-white text-[10px] font-bold px-2 py-0.5 rounded z-10 border border-white/10">
            ${product.code}
        </span>

        <a href="${link}"
            class="block relative h-48 mb-1 flex items-center justify-center product-img-bg group-hover:scale-105 transition-transform duration-500 overflow-visible">

            <img
                src="${product.image}"
                alt="${product.name}"
                class="max-h-full object-contain"
            />

        </a>

        <!-- Size Badge -->
        ${sizeBadge}

        <div class="flex-1 flex flex-col">

            <a href="${link}">
                <h3 class="text-sm font-bold mb-2 text-brand-text line-clamp-2">
                    ${product.name}
                </h3>
            </a>

            <p class="text-xs text-brand-textSecondary mb-3 line-clamp-3">
                ${product.description}
            </p>

            <div class="mt-auto">
${(isApparel || isBelpromo) ? `
    <div class="text-[12px] text-brand-textSecondary font-medium mb-1">
        <span class="blink-text">As Low As</span>
    </div>
` : (showSetupWas ? `
    <div class="text-[12px] text-brand-textSecondary font-medium mb-1">
        Setup Was
    </div>
` : '')}

                <div class="flex items-center gap-2 flex-wrap mb-3">

                ${product.originalPrice && showSetupWas && !isBelpromo ? `
    <span class="text-[15px] text-brand-textSecondary line-through opacity-50 font-medium">
        $${product.originalPrice.toFixed(2)}
    </span>
` : ''}

                    <span class="text-brand-crimson font-bold text-base">
                        $${product.price.toFixed(2)}
                    </span>

                    <span class="text-[12px] font-bold text-brand-crimson bg-red-50 px-2 py-0.5 rounded border border-brand-crimson/30">
                        ${isBlanket || isApparel || isBelpromo ? 'R' : 'Net Price'}
                    </span>

                </div>

                <div class="flex items-center gap-1 w-full">

                    <!-- QUOTE -->
                    <a
                        
                        class="flex-1 border border-brand-border text-brand-textSecondary text-[10px] font-semibold py-1.5 px-1 rounded hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-colors flex items-center justify-center gap-1">

                        <i class="fa-regular fa-pen-to-square"></i>
                        QUOTE

                    </a>

                    <!-- MOCKUP -->
                    ${!hideMockup ? `
                        <a
                            
                            class="flex-1 border border-brand-border text-brand-textSecondary text-[10px] font-semibold py-1.5 px-1 rounded hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-colors flex items-center justify-center gap-1">

                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                            MOCKUP

                        </a>
                    ` : ''}

                    <!-- FREIGHT -->
                    <a
                        
                        class="flex-1 bg-brand-crimson text-white text-[10px] font-semibold py-1.5 px-1 rounded hover:bg-brand-crimsonHover transition-colors flex items-center justify-center gap-1 border border-brand-crimson">

                        <i class="fa-solid fa-truck-fast"></i>
                        FREIGHT

                    </a>

                </div>

            </div>

        </div>
    `;

    return div;
  }

  // ✅ GENERATE FIXED POPULAR DATA ONCE
 // ============================================================
// SAFE POPULAR CACHE — originalPrice missing ho to bhi crash na ho
// ============================================================
function generatePopularCache() {
  const emojis = ['🔥', '⭐', '💫', '✨', '🌟', '🎯', '💎', '👑'];
  const colors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF6B8A', '#FFB347', '#A66CFF', '#FF8A5C'];

  // Sirf woh items jinka price maujood hai
  const popularProducts = products.filter(p =>
    p.popular === true && p.price != null
  );

  return popularProducts.map((product, index) => {
    const randomBuyers = Math.floor(100 + Math.random() * 900);
    const randomRating = (Math.random() * 150 + 30).toFixed(0);
    const randomReviews = (Math.random() * 150 + 30).toFixed(0);

    return {
      ...product,
      emoji: emojis[index % emojis.length],
      color: colors[index % colors.length],
      buyers: randomBuyers,
      rating: randomRating,
      reviews: randomReviews,
      index: index + 1
    };
  });
}

// ============================================================
// ============================================================
// POPULAR SLIDER — auto-move + arrows + dots
// ============================================================
// ============================================================
// POPULAR MARQUEE — continuous, seamless, hover-pause
// ============================================================
function initPopularMarquee() {
  const grid = document.getElementById('popular-grid');
  if (!grid) return;

  // Purana nav hatao (agar hai)
  const oldNav = document.getElementById('popular-slider-nav');
  if (oldNav) oldNav.remove();

  // Purana interval clear
  if (window.__popularSliderInterval) {
    clearInterval(window.__popularSliderInterval);
    window.__popularSliderInterval = null;
  }

  // Wrap grid in marquee container (agar pehle se nahi hai)
  let wrap = grid.parentElement;
  if (!wrap.classList.contains('popular-marquee-wrap')) {
    wrap = document.createElement('div');
    wrap.className = 'popular-marquee-wrap';
    grid.parentNode.insertBefore(wrap, grid);
    wrap.appendChild(grid);
  }

  // Original cards ki count
  const originalCards = [...grid.children];
  if (originalCards.length === 0) return;

  // Clone cards — seamless loop ke liye (original + clone = 2x)
  // Sirf tab clone karo jab pehle se clone na hon
  if (!grid.dataset.cloned) {
    originalCards.forEach(card => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.classList.add('marquee-clone');
      // clone pe click disable (optional)
      clone.style.pointerEvents = 'none';
      grid.appendChild(clone);
    });
    grid.dataset.cloned = '1';
  }

  // Animation duration content ke hisaab se set karo
  // (jitne zyada cards, utna slow — natural lagta hai)
  const totalWidth = grid.scrollWidth / 2; // half = original set
  const speed = 130; // px per second — adjust karo (40 slow, 80 fast)
  const duration = Math.max(15, totalWidth / speed);
  grid.style.animationDuration = duration + 's';
}

function renderPopularProducts() {
  const grid = document.getElementById('popular-grid');
  if (!grid) return;

  if (!popularCache) {
    popularCache = generatePopularCache();
  }

  // Koi popular item nahi to section khali rakho
  if (!popularCache.length) {
    grid.innerHTML = '';
    return;
  }

  grid.innerHTML = popularCache.map((product, index) => {
    // Safe price strings
    const priceStr = product.price != null
      ? `$${Number(product.price).toFixed(2)}`
      : '';

    const origPriceBlock = product.originalPrice != null
      ? `
          <span class="text-[12px] text-brand-textSecondary font-medium">Setup Was</span>
          <span class="text-[15px] text-brand-textSecondary line-through opacity-50 font-medium">$${Number(product.originalPrice).toFixed(2)}</span>
        `
      : '';

    // Safe particles (random values ek baar generate)
    const particles = [...Array(6)].map((_, i) => {
      const left = Math.random() * 100;
      const delay = Math.random() * 4;
      const duration = 3 + Math.random() * 4;
      const size = 2 + Math.random() * 5;
      const bg = [product.color, '#C81F45', '#FF6B8A', '#FFD700'][i % 4];
      return `
        <div class="particle" style="
            left: ${left}%;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            width: ${size}px;
            height: ${size}px;
            background: ${bg};
        "></div>
      `;
    }).join('');

    return `
      <div class="popular-card" style="animation-delay: ${index * 0.15}s"
           onclick="window.location.href='product.html?id=${encodeURIComponent(product.id)}'">
          <div class="popular-shine"></div>
          <div class="popular-particles">${particles}</div>
          
          <img src="${product.image}" alt="${product.name}" class="popular-image">
          <div class="popular-content">
              <h1 class="popular-code">${product.code}</h1>
              <h4 class="popular-name">${product.name}</h4>
              <div class="flex items-center gap-1 mt-1">
                  <div class="flex text-amber-400 text-[9px]">
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                  </div>
                  <span class="text-[9px] text-brand-textSecondary">(${product.reviews})</span>
              </div>
              <div class="flex items-center gap-2 mt-2 flex-wrap">
                  ${origPriceBlock}
                  <span class="popular-price font-bold text-brand-crimson text-sm">${priceStr}</span>
                  <span class="text-[8px] font-bold text-brand-crimson bg-red-50 px-1.5 py-0.5 rounded border border-brand-crimson/30">Now Net</span>
              </div>
          </div>
      </div>
    `;
  }).join('');

  setTimeout(() => {
  const section = document.getElementById('popular-section');
  if (section) section.classList.add('visible');
  // ↓ yeh line badlo
  if (typeof initPopularMarquee === 'function') initPopularMarquee();
}, 200);
}

  function copySidebarContent() {
    const desktopSidebar = document.getElementById('sidebar');
    const mobileSidebar = document.getElementById('sidebarContent');

    if (!desktopSidebar || !mobileSidebar) return;

    // Copy fresh sidebar HTML to mobile
    mobileSidebar.innerHTML = desktopSidebar.innerHTML;

    // Attach events after copying
    attachSidebarEvents();
  }

  function attachSidebarEvents() {
    const sidebars = [
      document.getElementById('sidebar'),
      document.getElementById('sidebarContent')
    ];

    sidebars.forEach(sidebarEl => {
      if (!sidebarEl) return;

      // Remove old listeners by replacing category links
      sidebarEl.querySelectorAll('.category-link').forEach(link => {

        // Clone link so old event listeners are removed
        const newLink = link.cloneNode(true);
        link.replaceWith(newLink);

        newLink.addEventListener('click', function (e) {
          e.preventDefault();

          currentCategory = this.dataset.category;
          currentPage = 1;

          const url = new URL(window.location.href);

          if (currentCategory === 'All Products') {
            url.searchParams.delete('category');
          } else {
            url.searchParams.set('category', currentCategory);
          }

          window.history.replaceState({}, '', url);

          // Clear search when category changes
          searchTerm = '';

          if (searchInput) {
            searchInput.value = '';
          }

          // Update sidebar
          renderSidebar();

          // Render filtered products
          renderProducts();

          // Close mobile sidebar
          if (typeof closeSidebar === 'function') {
            closeSidebar();
          }

          // Bring products slightly into view
          // Scroll to products section center when category changes
          const productGrid = document.getElementById('product-grid');

          if (productGrid) {
            setTimeout(() => {
              const grid = document.getElementById('product-grid');

              if (grid) {
                const rect = grid.getBoundingClientRect();

                window.scrollTo({
                  top: window.scrollY + rect.top - window.innerHeight * 0.4,
                  behavior: 'smooth'
                });
              }
            }, 100);
          }
        });
      });
    });
  }

  // Attach events to all size checkboxes (both desktop and mobile)


  function renderSidebar() {
    const cats = getCategories();
    // const sizes = getSizes();  // ← REMOVED

    let html = `
    <div class="premium-card mb-6">
      <h3 class="text-xs font-bold text-brand-textSecondary uppercase tracking-wider p-4 border-b border-brand-border">Categories</h3>
      <ul class="text-sm text-brand-textSecondary font-medium" id="category-list">`;

    cats.forEach(cat => {
      const count = getCategoryCount(cat);
      const active = currentCategory === cat ? 'active' : '';
      html += `<li><a href="#" class="flex items-center justify-between px-4 py-2.5 sidebar-link ${active} border-b border-brand-border/30 category-link" data-category="${cat}">${cat} <span class="text-xs font-normal">${count}</span></a></li>`;
    });



    sidebar.innerHTML = html;
    copySidebarContent();
  }

  function renderProducts() {
    const filtered = getFilteredProducts();
    const sorted = getSortedProducts(filtered);
    const total = products.length;
    const showing = sorted.length;

    const start = (currentPage - 1) * PRODUCTS_PER_PAGE + 1;
    const end = Math.min(currentPage * PRODUCTS_PER_PAGE, showing);

    if (showing > 0) {
      countLabel.textContent = `Showing ${start}–${end} of ${showing} products`;
    } else {
      countLabel.textContent = `Showing 0 of 0 products`;
    }

    const paginated = getPaginatedProducts(sorted);

    grid.innerHTML = '';

    if (paginated.length === 0) {
      emptyState.classList.remove('hidden');
    } else {
      emptyState.classList.add('hidden');

      const reordered = [];

      if (paginated.length >= 6) {
        reordered.push(paginated[3], paginated[4], paginated[5]);
        reordered.push(paginated[0], paginated[1], paginated[2]);

        for (let i = 6; i < paginated.length; i++) {
          reordered.push(paginated[i]);
        }
      } else {
        reordered.push(...paginated);
      }

      reordered.forEach(p => grid.appendChild(createProductCard(p)));

      gsap.set('.product-card', { y: 30, opacity: 0 });

      gsap.to('.product-card', {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.2)',
        overwrite: 'auto'
      });
    }

    renderPagination(showing);
    renderPopularProducts();

    const popularSection = document.getElementById('popular-section');

    const hasActiveFilter =
      currentCategory !== 'All Products' ||
      selectedSizes.length > 0 ||
      searchTerm.trim() !== '';

    if (popularSection && hasActiveFilter) {
      grid.parentElement.appendChild(popularSection);
    }
  }

  function initEvents() {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      currentPage = 1;
      renderProducts();
    });
    sortSelect.addEventListener('change', () => {
      currentPage = 1;
      renderProducts();
    });
  }

  // Initial mobile sidebar setup
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(() => {
      copySidebarContent();
      attachSidebarEvents();
    }, 150);
  });


function init() {

  const urlParams = new URLSearchParams(window.location.search);

  // Category from URL
  const categoryQuery = urlParams.get('category');

  if (categoryQuery) {
    const matchedCategory = getCategories().find(
      cat => cat.toLowerCase() === categoryQuery.toLowerCase()
    );

    if (matchedCategory) {
      currentCategory = matchedCategory;
    }
  }

  // Search from URL + Exact Match Redirect
  const searchQuery = urlParams.get('search');

  if (searchQuery && searchInput) {
    const query = searchQuery.trim().toLowerCase();

    // Check exact product ID or code
    const exactMatchProduct = products.find(
      p =>
        String(p.id || '').toLowerCase() === query ||
        String(p.code || '').toLowerCase() === query
    );

    // Redirect to product page if exact match found
    if (exactMatchProduct) {
      window.location.href = `product.html?id=${encodeURIComponent(exactMatchProduct.id)}`;
      return;
    }

    // Normal search if no exact match
    searchInput.value = searchQuery;
    searchTerm = searchQuery;
  }

  renderSidebar();
  renderProducts();
  initEvents();

  const tl = gsap.timeline();

  tl.to(".header-content", {
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: "power2.out"
  })
    .to(".header-features", {
      opacity: 1,
      duration: 0.5
    }, "-=0.3")
    .to(".sidebar-anim", {
      x: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.2")
    .to(".toolbar-anim", {
      y: 0,
      opacity: 1,
      duration: 0.4
    }, "-=0.3")
    .to(".product-card", {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: "back.out(1.2)"
    }, "-=0.2")
    .to(".popular-section", {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out"
    }, "-=0.2")
    .to(".footer-features", {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.1
    }, "-=0.3");

  gsap.set(".header-content, .toolbar-anim, .popular-section", {
    y: 20
  });

  gsap.set(".sidebar-anim", {
    x: -20
  });

  gsap.set(".product-card", {
    y: 30
  });

  gsap.set(".footer-features", {
    y: 15
  });

}

init();
})();
