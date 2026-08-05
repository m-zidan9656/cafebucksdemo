// =====================================================
// CAFE BUCKS — gallery.js
// Masonry gallery + Lightbox
// =====================================================

const GALLERY_IMAGES = [
  { src: 'images/gallery_interior.png', caption: 'Our cozy cafe ambience', alt: 'Cafe Bucks interior' },
  { src: 'images/gallery_latte.png',    caption: 'Crafted with love — Coffee Latte', alt: 'Latte art' },
  { src: 'images/gallery_momos.png',    caption: 'Signature Momo Platter', alt: 'Momo platter' },
  { src: 'images/gallery_shake.png',    caption: 'Indulgent Milkshakes', alt: 'Milkshake' },
  { src: 'images/gallery_cake.png',     caption: 'Artisan Cakes & Desserts', alt: 'Cake slice' },
];

// ── Render gallery ───────────────────────────────────
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  GALLERY_IMAGES.forEach((img, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item fade-in';
    item.dataset.index = i;
    item.innerHTML = `
      <img src="${img.src}" alt="${img.alt}" loading="lazy">
      <div class="gallery-item-overlay">
        <span class="gallery-item-caption">${img.caption}</span>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(i));
    grid.appendChild(item);
  });

  // Trigger fade-in observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });

  document.querySelectorAll('.gallery-item.fade-in').forEach(el => observer.observe(el));
}

// ── Lightbox ─────────────────────────────────────────
let currentIdx = 0;

function openLightbox(idx) {
  currentIdx = idx;
  const lb = document.getElementById('lightbox');
  const img = lb.querySelector('.lightbox-img');
  const cap = lb.querySelector('.lightbox-caption');

  img.src = GALLERY_IMAGES[idx].src;
  img.alt = GALLERY_IMAGES[idx].alt;
  cap.textContent = GALLERY_IMAGES[idx].caption;

  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  currentIdx = (currentIdx + dir + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
  const lb = document.getElementById('lightbox');
  const img = lb.querySelector('.lightbox-img');
  const cap = lb.querySelector('.lightbox-caption');
  img.style.animation = 'none';
  img.offsetHeight; // reflow
  img.style.animation = '';
  img.src = GALLERY_IMAGES[currentIdx].src;
  cap.textContent = GALLERY_IMAGES[currentIdx].caption;
}

// Event listeners
document.getElementById('lightbox')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeLightbox();
});

document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
document.getElementById('lb-prev')?.addEventListener('click', () => lightboxNav(-1));
document.getElementById('lb-next')?.addEventListener('click', () => lightboxNav(1));

document.addEventListener('keydown', (e) => {
  const lb = document.getElementById('lightbox');
  if (!lb?.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
});

// Init
renderGallery();
