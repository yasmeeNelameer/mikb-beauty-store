/* ============================
   MIKB WEBSITE - JavaScript
   ============================ */

'use strict';

// ---- UTILITY ----
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  updateBackToTop();
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav when link clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

function updateActiveNav() {
  const sections = ['hero', 'about', 'products', 'features', 'testimonials', 'contact'];
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}

// ---- HERO PARTICLES ----
(function createParticles() {
  const container = document.getElementById('heroParticles');
  const colors = ['rgba(201,116,138,0.6)', 'rgba(212,167,106,0.5)', 'rgba(255,255,255,0.3)', 'rgba(240,184,198,0.5)'];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 12 + 4;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = (Math.random() * 8 + 6) + 's';
    const delay = (Math.random() * 5) + 's';
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${x}%; top:${y}%;
      background:${color};
      --dur:${dur}; --delay:${delay};
      animation-delay:${delay};
      filter:blur(${Math.random() > 0.6 ? '2px' : '0px'});
    `;
    container.appendChild(p);
  }
})();

// ---- COUNTER ANIMATION ----
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    let current = 0;
    const step = target / 60;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = Math.floor(current);
      }
    }, 25);
  });
}

// Trigger counters when hero is visible
const heroSection = document.getElementById('hero');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); counterObs.disconnect(); } });
}, { threshold: 0.3 });
if (heroSection) counterObs.observe(heroSection);

// ---- PRODUCT FILTERS ----
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    productCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- WISHLIST TOGGLE ----
document.querySelectorAll('.btn-wishlist').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  });
});

// ---- SHOPPING CART ----
let cart = [];
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartBadge = document.getElementById('cartBadge');
const cartTotalPrice = document.getElementById('cartTotalPrice');

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <span>🛍️</span>
        <p>سلتك فارغة</p>
        <button class="btn-primary-sm" onclick="closeCart(); scrollToSection('products')">تسوقي الآن</button>
      </div>`;
    cartFooter.style.display = 'none';
    cartBadge.textContent = '0';
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartBadge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  cartTotalPrice.textContent = `${total} ر.س`;
  cartFooter.style.display = 'block';
  cartItems.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-item-name">${item.name}</div>
      <div style="display:flex;align-items:center;gap:8px">
        <button onclick="changeQty(${i}, -1)" style="width:26px;height:26px;border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1rem;cursor:pointer;">-</button>
        <span style="font-weight:700;font-size:0.9rem">${item.qty}</span>
        <button onclick="changeQty(${i}, 1)" style="width:26px;height:26px;border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1rem;cursor:pointer;">+</button>
      </div>
      <div class="cart-item-price">${item.price * item.qty} ر.س</div>
      <button class="cart-item-remove" onclick="removeFromCart(${i})">🗑️</button>
    </div>
  `).join('');
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

document.querySelectorAll('.btn-add-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const name = btn.getAttribute('data-name');
    const price = parseInt(btn.getAttribute('data-price'));
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    renderCart();
    openCart();
    // Animate cart badge
    cartBadge.animate([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 300 });
  });
});

// ---- TESTIMONIALS SLIDER ----
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let sliderInterval;

function goToSlide(index) {
  testimonialCards[currentSlide].classList.remove('active-card');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + testimonialCards.length) % testimonialCards.length;
  testimonialCards[currentSlide].classList.add('active-card');
  dots[currentSlide].classList.add('active');
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startSlider() {
  sliderInterval = setInterval(nextSlide, 5000);
}
function stopSlider() { clearInterval(sliderInterval); }

document.getElementById('nextBtn').addEventListener('click', () => { stopSlider(); nextSlide(); startSlider(); });
document.getElementById('prevBtn').addEventListener('click', () => { stopSlider(); prevSlide(); startSlider(); });

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    stopSlider();
    goToSlide(parseInt(dot.getAttribute('data-index')));
    startSlider();
  });
});

startSlider();

// ---- COUNTDOWN TIMER ----
(function startCountdown() {
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 7);
  endDate.setHours(23, 59, 59, 0);

  function update() {
    const now = new Date();
    const diff = endDate - now;
    if (diff <= 0) {
      document.getElementById('cdDays').textContent = '00';
      document.getElementById('cdHours').textContent = '00';
      document.getElementById('cdMins').textContent = '00';
      document.getElementById('cdSecs').textContent = '00';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cdDays').textContent = String(d).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
})();

// ---- SCROLL REVEAL ----
const revealElements = document.querySelectorAll(
  '.product-card, .feature-card, .about-image-col, .about-content-col, .contact-info-card, .contact-form, .testimonial-card'
);
revealElements.forEach(el => el.classList.add('reveal'));

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 80 * (Array.from(revealElements).indexOf(entry.target) % 6));
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObs.observe(el));

// ---- BACK TO TOP ----
const backToTop = document.getElementById('backToTop');
function updateBackToTop() {
  if (window.scrollY > 400) backToTop.classList.add('visible');
  else backToTop.classList.remove('visible');
}
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---- NEWSLETTER FORM ----
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('emailInput').value;
  if (!email) return false;
  const form = document.getElementById('newsletterForm');
  const success = document.getElementById('newsletterSuccess');
  form.style.display = 'none';
  success.style.display = 'flex';
  success.style.alignItems = 'center';
  success.style.gap = '10px';
  success.style.justifyContent = 'center';
  return false;
}

// ---- CONTACT FORM ----
function handleContact(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  btn.textContent = 'جاري الإرسال...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = `إرسال الرسالة <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
    btn.disabled = false;
    success.style.display = 'block';
    document.getElementById('contactForm').reset();
    setTimeout(() => { success.style.display = 'none'; }, 5000);
  }, 1800);
  return false;
}

// ---- SMOOTH ANCHOR LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- INITIAL CALL ----
window.dispatchEvent(new Event('scroll'));
