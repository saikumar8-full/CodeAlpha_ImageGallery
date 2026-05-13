/* ═══════════════════════════════════════════════════
   ZenGallery — Script
   ═══════════════════════════════════════════════════ */

// ─── Image Data ───
const GALLERY_DATA = [
  { id: 1,  src: "https://picsum.photos/seed/zen1/800/600",   title: "Emerald Canopy",        desc: "Lush forest bathed in golden light",          category: "nature" },
  { id: 2,  src: "https://picsum.photos/seed/zen2/800/600",   title: "Glass Towers",           desc: "Modern skyscrapers reflecting the sky",       category: "architecture" },
  { id: 3,  src: "https://picsum.photos/seed/zen3/800/600",   title: "Silent Gaze",            desc: "A contemplative portrait in soft focus",      category: "portrait" },
  { id: 4,  src: "https://picsum.photos/seed/zen4/800/600",   title: "Color Burst",            desc: "Vibrant abstract paint splatter",             category: "abstract" },
  { id: 5,  src: "https://picsum.photos/seed/zen5/800/600",   title: "Santorini Blues",        desc: "Whitewashed houses against the Aegean",       category: "travel" },
  { id: 6,  src: "https://picsum.photos/seed/zen6/800/600",   title: "Mountain Mist",          desc: "Peaks emerging from morning fog",             category: "nature" },
  { id: 7,  src: "https://picsum.photos/seed/zen7/800/600",   title: "Brutalist Beauty",       desc: "Concrete geometry in dramatic light",         category: "architecture" },
  { id: 8,  src: "https://picsum.photos/seed/zen8/800/600",   title: "Golden Hour",            desc: "Warm portrait with rim lighting",             category: "portrait" },
  { id: 9,  src: "https://picsum.photos/seed/zen9/800/600",   title: "Neon Dreams",            desc: "Digital art with glowing gradients",          category: "abstract" },
  { id: 10, src: "https://picsum.photos/seed/zen10/800/600",  title: "Kyoto Shrine",           desc: "Ancient temple framed by cherry blossoms",    category: "travel" },
  { id: 11, src: "https://picsum.photos/seed/zen11/800/600",  title: "Ocean Whisper",          desc: "Turquoise waves meeting white sand",          category: "nature" },
  { id: 12, src: "https://picsum.photos/seed/zen12/800/600",  title: "Spiral Staircase",       desc: "Mesmerizing helical architecture",            category: "architecture" },
  { id: 13, src: "https://picsum.photos/seed/zen13/800/600",  title: "Street Soul",            desc: "Candid moment in a bustling city",            category: "portrait" },
  { id: 14, src: "https://picsum.photos/seed/zen14/800/600",  title: "Liquid Chrome",          desc: "Metallic fluid shapes in motion",             category: "abstract" },
  { id: 15, src: "https://picsum.photos/seed/zen15/800/600",  title: "Marrakech Mosaic",       desc: "Vibrant tiles in a Moroccan riad",            category: "travel" },
  { id: 16, src: "https://picsum.photos/seed/zen16/800/600",  title: "Autumn Trail",           desc: "A path carpeted with golden leaves",          category: "nature" },
  { id: 17, src: "https://picsum.photos/seed/zen17/800/600",  title: "Steel & Sky",            desc: "Industrial elegance at sunset",               category: "architecture" },
  { id: 18, src: "https://picsum.photos/seed/zen18/800/600",  title: "Ink Bloom",              desc: "Ink diffusing through water",                 category: "abstract" },
];

// ─── DOM References ───
const grid        = document.getElementById("gallery-grid");
const emptyState  = document.getElementById("empty-state");
const lightbox    = document.getElementById("lightbox");
const lbImg       = document.getElementById("lightbox-img");
const lbTitle     = document.getElementById("lightbox-title");
const lbDesc      = document.getElementById("lightbox-desc");
const lbCounter   = document.getElementById("lightbox-counter");
const lbClose     = document.getElementById("lightbox-close");
const lbPrev      = document.getElementById("lightbox-prev");
const lbNext      = document.getElementById("lightbox-next");
const filterBtns  = document.querySelectorAll(".filter-btn");

let currentFilter   = "all";
let filteredImages  = [...GALLERY_DATA];
let lightboxIndex   = 0;

// ─── Render Gallery ───
function renderGallery(images, animate = true) {
  grid.innerHTML = "";
  emptyState.classList.toggle("hidden", images.length > 0);

  images.forEach((img, i) => {
    const card = document.createElement("div");
    card.className = "gallery-card";
    card.style.animationDelay = animate ? `${i * 0.06}s` : "0s";
    card.setAttribute("data-index", i);

    card.innerHTML = `
      <img class="card-image" src="${img.src}" alt="${img.title}" loading="lazy">
      <div class="card-overlay">
        <span class="card-category">${img.category}</span>
        <h3>${img.title}</h3>
      </div>
      <div class="card-view-icon">⤢</div>
    `;

    card.addEventListener("click", () => openLightbox(i));
    grid.appendChild(card);
  });
}

// ─── Category Filter ───
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.category;
    if (cat === currentFilter) return;

    // Update active button
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = cat;

    // Animate out existing cards
    const existingCards = grid.querySelectorAll(".gallery-card");
    existingCards.forEach(c => c.classList.add("card-exit"));

    setTimeout(() => {
      filteredImages = cat === "all"
        ? [...GALLERY_DATA]
        : GALLERY_DATA.filter(img => img.category === cat);
      renderGallery(filteredImages);
    }, 300);
  });
});

// ─── Lightbox ───
function openLightbox(index) {
  lightboxIndex = index;
  updateLightboxContent();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

function updateLightboxContent() {
  const img = filteredImages[lightboxIndex];
  lbImg.src = img.src;
  lbImg.alt = img.title;
  lbTitle.textContent = img.title;
  lbDesc.textContent = img.desc;
  lbCounter.textContent = `${lightboxIndex + 1} / ${filteredImages.length}`;
}

function navigateLightbox(direction) {
  lightboxIndex = (lightboxIndex + direction + filteredImages.length) % filteredImages.length;

  // Quick scale-out / scale-in animation
  lbImg.style.transition = "transform 0.2s ease, opacity 0.2s ease";
  lbImg.style.transform = "scale(0.92)";
  lbImg.style.opacity = "0.4";

  setTimeout(() => {
    updateLightboxContent();
    lbImg.style.transform = "scale(1)";
    lbImg.style.opacity = "1";
  }, 200);
}

// Event listeners
lbClose.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => navigateLightbox(-1));
lbNext.addEventListener("click", () => navigateLightbox(1));

// Close on backdrop click
lightbox.querySelector(".lightbox-backdrop").addEventListener("click", closeLightbox);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") navigateLightbox(-1);
  if (e.key === "ArrowRight") navigateLightbox(1);
});

// ─── Initialize ───
renderGallery(GALLERY_DATA);
