/* === HEADER SCROLL === */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 80);
});

/* === MOBILE MENU === */
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const navOverlay = document.querySelector('.nav-overlay');
const mobileClose = document.querySelector('.mobile-nav-close');

function openNav() {
  mobileNav?.classList.add('open');
  navOverlay?.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeNav() {
  mobileNav?.classList.remove('open');
  navOverlay?.classList.remove('show');
  document.body.style.overflow = '';
}

hamburger?.addEventListener('click', openNav);
mobileClose?.addEventListener('click', closeNav);
navOverlay?.addEventListener('click', closeNav);

/* === SCROLL ANIMATIONS === */
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  }),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

/* === HERO IMAGE PAN === */
const heroImg = document.querySelector('.hero-bg > img');
if (heroImg) setTimeout(() => heroImg.classList.add('pan'), 120);

/* === HERO WORD REVEAL === */
(function () {
  const words = document.querySelectorAll('.hero-headline .word');
  if (!words.length) return;
  words.forEach((word, i) => {
    setTimeout(() => {
      word.classList.add('visible');
      // After the last word, fade in the subtitle + CTAs
      if (i === words.length - 1) {
        setTimeout(() => {
          document.querySelector('.hero-sub-wrap')?.classList.add('visible');
        }, 420);
      }
    }, 820 + i * 520);
  });
})();

/* === ACTIVE NAV LINK === */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* === CART === */
let cartCount = 0;
const cartBadge = document.querySelector('.cart-badge');

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    cartCount++;
    if (cartBadge) { cartBadge.textContent = cartCount; cartBadge.style.display = 'flex'; }
    const name = btn.closest('.product-card')?.querySelector('h4')?.textContent || 'Item';
    showToast(`✓ ${name} added to cart`);
    btn.textContent = 'Added!';
    setTimeout(() => btn.textContent = 'Add to Cart', 1500);
  });
});

/* === WISHLIST === */
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const icon = btn.querySelector('i');
    const isWished = icon.classList.contains('fas');
    icon.classList.toggle('fas', !isWished);
    icon.classList.toggle('far', isWished);
    icon.style.color = isWished ? '' : '#c9a96e';
    showToast(isWished ? 'Removed from wishlist' : '♡ Saved to wishlist');
  });
});

/* === TOAST === */
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast); }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* === PRODUCT FILTER (Collections Page) === */
const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card[data-category]');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    productCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? 'block' : 'none';
      if (show) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'fadeInUp 0.4s ease both'; }
    });
  });
});

/* === URL FILTER PARAM (Collections Page) === */
if (window.location.search) {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('filter');
  if (cat) {
    const tab = document.querySelector(`.filter-tab[data-filter="${cat}"]`);
    if (tab) tab.click();
  }
}

/* === NEWSLETTER === */
document.querySelector('.newsletter-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (input?.value) { showToast('🎉 Welcome to the AURÉA circle!'); input.value = ''; }
});

/* === CONTACT FORM === */
document.querySelector('#contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('✓ Message sent! We\'ll reply within 24 hrs.');
  e.target.reset();
});

/* marquee content is pre-doubled in HTML — no JS clone needed */

/* === IMAGE FALLBACK === */
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function () {
    this.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80';
    this.alt = 'Jewelry';
  });
});
