// =====================================================
// CAFE BUCKS — main.js
// Nav, Open/Closed badge, Floating buttons, Utilities
// =====================================================

// ── Navbar ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

// Scroll → add shadow
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile menu toggle
hamburger?.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close mobile menu on nav link click
document.querySelectorAll('#mobile-menu a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (mobileMenu?.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Active nav link (by page)
function setActiveNavLink() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}
setActiveNavLink();

// ── Operating Hours & Live Status ───────────────────
// All times in IST
const HOURS = [
  // Mon=0...Sun=6 (JS Date.getDay() returns 0=Sun, adjusting below)
  { days: [1, 2, 3, 4], open: { h: 11, m: 0 }, close: { h: 25, m: 0 } },  // Mon-Thu 11AM–1AM (next day)
  { days: [5],           open: { h: 14, m: 30 }, close: { h: 26, m: 0 } }, // Fri 2:30PM–2AM
  { days: [6, 0],        open: { h: 11, m: 0 }, close: { h: 26, m: 0 } }  // Sat-Sun 11AM–2AM
];

function isOpenNow() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun,1=Mon...6=Sat
  const totalMins = now.getHours() * 60 + now.getMinutes();

  for (const slot of HOURS) {
    if (slot.days.includes(day)) {
      const openMins  = slot.open.h * 60 + slot.open.m;
      const closeMins = slot.close.h * 60 + slot.close.m;

      // Handle times past midnight (hours > 24)
      if (closeMins > 1440) {
        // Open until next day — either past midnight or before close on next day
        if (totalMins >= openMins || totalMins < (closeMins - 1440)) {
          return true;
        }
      } else {
        if (totalMins >= openMins && totalMins < closeMins) {
          return true;
        }
      }
    }
    // Check if we're in the "past midnight" window of the previous day's slot
    if (slot.close.h > 24) {
      const prevDay = (day + 6) % 7;
      if (slot.days.includes(prevDay)) {
        const overflowClose = (slot.close.h - 24) * 60 + slot.close.m;
        if (totalMins < overflowClose) {
          return true;
        }
      }
    }
  }
  return false;
}

function updateOpenClosedBadge() {
  const badges = document.querySelectorAll('.open-closed-badge');
  const open = isOpenNow();
  badges.forEach(badge => {
    badge.className = `badge ${open ? 'badge-open' : 'badge-closed'} open-closed-badge`;
    badge.innerHTML = `<span class="badge-dot"></span>${open ? 'Open Now' : 'Closed'}`;
  });
}

updateOpenClosedBadge();
setInterval(updateOpenClosedBadge, 60_000);

// ── Fade-in on Scroll ────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── Hero Pan Animation ───────────────────────────────
const hero = document.querySelector('.hero');
if (hero) {
  setTimeout(() => hero.classList.add('loaded'), 100);
}

// ── Smooth scroll for anchor links ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Cart count sync across pages ────────────────────
function syncCartCount() {
  try {
    const cart = JSON.parse(localStorage.getItem('cafebucks_cart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.classList.toggle('hidden', count === 0);
    });
  } catch {}
}

syncCartCount();
window.addEventListener('storage', syncCartCount);
window.addEventListener('cart-updated', syncCartCount);

// ── Cart button opens drawer or navigates to menu ───
document.querySelectorAll('.cart-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (typeof openCart === 'function') {
      openCart();
    } else {
      window.location.href = 'menu.html#cart';
    }
  });
});
