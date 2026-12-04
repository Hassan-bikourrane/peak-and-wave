/* Peak & Wave - Main Interactions + Theme + Advanced VFX */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initMobileMenu();
  initLanguage();
  initReveal();
  initScrollProgress();
  initCustomCursor();
  initMagneticButtons();
  initRipple();
  initParallax();
  initHeroLetters();
  bindProductActions();
});

/* ========== THEME ========== */
function initTheme() {
  const saved = localStorage.getItem('pw_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  setTheme(theme);

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pw_theme', theme);
  // Update meta theme-color
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = theme === 'dark' ? '#0f1419' : '#FDF8F3';
}

/* ========== NAVBAR ========== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ========== MOBILE MENU ========== */
function initMobileMenu() {
  const menuBtn = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeMenu = document.querySelector('.close-menu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.hidden = false;
    mobileMenu.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
  });
  if (closeMenu) closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => { mobileMenu.hidden = true; }, 400);
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      setTimeout(() => { mobileMenu.hidden = true; }, 400);
    });
  });
}

/* ========== LANGUAGE ========== */
function initLanguage() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
}

/* ========== REVEAL ON SCROLL ========== */
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children, .clip-reveal');
  if (!els.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    els.forEach(el => observer.observe(el));
  } else {
    els.forEach(el => el.classList.add('visible'));
  }
}

/* ========== SCROLL PROGRESS ========== */
function initScrollProgress() {
  let bar = document.querySelector('.scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.prepend(bar);
  }
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ========== CUSTOM CURSOR ========== */
function initCustomCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .card, .btn, [data-add-cart], [data-wishlist]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('hover');
      ring.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('hover');
      ring.classList.remove('hover');
    });
  });
}

/* ========== MAGNETIC BUTTONS ========== */
function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.btn-primary, .btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ========== RIPPLE ON CLICK ========== */
function initRipple() {
  document.querySelectorAll('.btn-primary, .btn-blue').forEach(btn => {
    btn.classList.add('ripple-container');
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ========== PARALLAX ========== */
function initParallax() {
  const layers = document.querySelectorAll('.parallax-slow, .hero-bg');
  if (!layers.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    layers.forEach(layer => {
      if (layer.classList.contains('hero-bg')) {
        layer.style.transform = `scale(1.08) translateY(${scrolled * 0.25}px)`;
      } else {
        layer.style.transform = `translateY(${scrolled * 0.15}px)`;
      }
    });
  }, { passive: true });
}

/* ========== HERO LETTER ANIMATION ========== */
function initHeroLetters() {
  const title = document.querySelector('.hero-title[data-split]');
  if (!title) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const text = title.textContent;
  title.textContent = '';
  title.setAttribute('aria-label', text);

  [...text].forEach((char, i) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = char === ' ' ? '\u00A0' : char;
    span.style.animationDelay = (0.3 + i * 0.03) + 's';
    title.appendChild(span);
  });
}

/* ========== PRODUCT / FILTER ACTIONS ========== */
function bindProductActions() {
  document.querySelectorAll('[data-add-cart]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      addToCart(btn.dataset.addCart);
    });
  });

  document.querySelectorAll('[data-wishlist]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(btn.dataset.wishlist);
    });
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      const container = btn.closest('section') || document;
      btn.parentElement.querySelectorAll('[data-filter]').forEach(b => {
        b.classList.remove('active', 'btn-primary');
        b.classList.add('btn-secondary');
      });
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-secondary');

      container.querySelectorAll('[data-category]').forEach(card => {
        const cats = (card.dataset.category || '').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          card.style.display = '';
          card.classList.add('reveal', 'visible');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ========== CARD HELPERS (used by pages) ========== */
function createProductCard(product) {
  const name = getProductName(product);
  const inWish = typeof isInWishlist === 'function' ? isInWishlist(product.id) : false;
  return `
    <article class="card product-card reveal" data-category="${product.category}" role="listitem">
      <figure class="relative img-zoom m-0">
        <a href="pages/product-details.html?id=${product.id}">
          <img src="${product.image}" alt="${name}" class="card-img" loading="lazy">
        </a>
        <button type="button" class="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow ${inWish ? 'text-orange' : ''}" data-wishlist="${product.id}" aria-label="Add to wishlist" aria-pressed="${inWish}">
          <svg width="20" height="20" fill="${inWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        ${product.new ? '<span class="absolute top-3 left-3 badge badge-orange">New</span>' : ''}
      </figure>
      <div class="p-5">
        <p class="text-sm mb-1 capitalize" style="color:var(--text-muted)">${product.category}</p>
        <h3 class="font-serif font-bold text-lg mb-2">
          <a href="pages/product-details.html?id=${product.id}" class="hover:text-orange transition" style="color:var(--text-primary)">${name}</a>
        </h3>
        <div class="flex items-center justify-between mt-3">
          <p class="m-0">
            ${product.originalPrice ? `<span class="price-old">${formatPrice(product.originalPrice)}</span>` : ''}
            <span class="price text-xl">${formatPrice(product.price)}</span>
          </p>
          <button type="button" class="btn btn-primary btn-sm" data-add-cart="${product.id}" aria-label="Add ${name} to cart">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function createDestinationCard(dest) {
  const name = getDestName(dest);
  const short = getDestShort(dest);
  return `
    <article class="card dest-card reveal" data-category="${dest.category.join(' ')}" role="listitem">
      <a href="pages/destination-details.html?id=${dest.id}" class="block">
        <figure class="img-zoom m-0">
          <img src="${dest.image}" alt="${name}" class="card-img" loading="lazy">
        </figure>
        <div class="p-5">
          <ul class="flex gap-2 mb-2 flex-wrap list-none m-0 p-0">
            ${dest.category.slice(0,2).map(c => `<li><span class="badge badge-blue">${c}</span></li>`).join('')}
          </ul>
          <h3 class="font-serif font-bold text-xl mb-2" style="color:var(--text-primary)">${name}</h3>
          <p class="text-sm mb-3 line-clamp-2" style="color:var(--text-secondary)">${short}</p>
          <div class="flex items-center justify-between">
            <span class="text-sm" style="color:var(--text-muted)">${dest.duration}</span>
            <span class="price">${typeof t === 'function' ? t('from') : 'From'} ${formatPrice(dest.priceFrom)}</span>
          </div>
        </div>
      </a>
    </article>
  `;
}
