// DECO GROUP — scripts communs à toutes les pages.
// Le catalogue (const products) est défini dans products.js, chargé avant ce fichier
// sur les pages qui affichent des produits (accueil, boutique).

const WHATSAPP_PHONE = '221778110990';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopQuery = window.matchMedia('(min-width: 768px)');

const CATEGORY_TITLES = [
  { id: 'mode', title: 'Mode' },
  { id: 'mobilier', title: 'Mobilier' },
  { id: 'decor', title: 'Art & Décor' },
];

function getProducts() {
  return typeof products !== 'undefined' ? products : [];
}

function formatPrice(price) {
  return `${price.toLocaleString('fr-FR')} FCFA`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

// Image produit : versions 600 px et 1200 px (WebP)
function productImageSources(product) {
  const base = product.image.replace(/\.webp$/, '');
  return { small: `${base}-600.webp`, large: `${base}.webp` };
}

const ICON_ARROW =
  '<svg class="icon icon-sm" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';

// Éléments focalisables d'un conteneur (piège de focus des tiroirs)
function getFocusable(container) {
  return Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el.getClientRects().length > 0);
}

function trapFocus(event, container) {
  if (event.key !== 'Tab') return;
  const focusable = getFocusable(container);
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function lockScroll(locked) {
  document.documentElement.classList.toggle('is-locked', locked);
}

// Thème clair / sombre (le thème initial est appliqué dans le <head> pour éviter le flash)
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  if (!toggle) return;

  const sync = () => toggle.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
  sync();

  toggle.addEventListener('click', () => {
    if (root.getAttribute('data-theme') === 'dark') {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
    sync();
  });
}

// Ombre de l'en-tête au défilement
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  const update = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// Menu mobile (tiroir latéral)
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const menu = document.getElementById('mobileMenu');
  if (!menuBtn || !menu) return;

  const drawer = menu.querySelector('.mobile-menu-drawer');
  const closeBtn = menu.querySelector('.mobile-menu-close');
  const overlay = menu.querySelector('.mobile-menu-overlay');

  function onKeydown(event) {
    if (event.key === 'Escape') closeMenu();
    trapFocus(event, drawer);
  }

  function openMenu() {
    menu.classList.add('active');
    menuBtn.setAttribute('aria-expanded', 'true');
    lockScroll(true);
    document.addEventListener('keydown', onKeydown);
    closeBtn.focus();
  }

  function closeMenu() {
    if (!menu.classList.contains('active')) return;
    menu.classList.remove('active');
    menuBtn.setAttribute('aria-expanded', 'false');
    lockScroll(false);
    document.removeEventListener('keydown', onKeydown);
    menuBtn.focus();
  }

  menuBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
}

// Compteurs animés (la valeur finale reste affichée sans JS ou si les animations sont réduites)
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length === 0 || prefersReducedMotion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => {
    counter.textContent = `0${counter.dataset.suffix || ''}`;
    observer.observe(counter);
  });
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target, 10) || 0;
  const suffix = element.dataset.suffix || '';
  const duration = 2000;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    element.textContent = Math.floor(eased * target).toLocaleString('fr-FR') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Carte produit : toute la carte ouvre la fiche (nom + prix)
function productCardHtml(product, sizes) {
  const { small, large } = productImageSources(product);
  const name = escapeHtml(product.name);
  return `
    <li>
      <button type="button" class="product-card" data-product-id="${escapeHtml(product.id)}" aria-haspopup="dialog">
        <span class="product-media">
          <img src="${small}" srcset="${small} 600w, ${large} 1200w" sizes="${sizes}" width="600" height="750" alt="${name}" loading="lazy" decoding="async">
          ${product.tag ? `<span class="product-tag">${escapeHtml(product.tag)}</span>` : ''}
        </span>
        <span class="product-content">
          <span class="product-name">${name}</span>
          <span class="product-price">${formatPrice(product.price)}</span>
        </span>
      </button>
    </li>`;
}

// Boutique : filtres de catégorie
function initProductsFilter() {
  const grid = document.getElementById('productsGrid');
  const filters = document.querySelectorAll('.boutique-category');
  if (!grid || filters.length === 0) return;

  const sizes = '(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw';
  const requested = new URLSearchParams(window.location.search).get('category');
  const known = Array.from(filters).map((f) => f.dataset.category);

  function render(category) {
    const list = category === 'all' ? getProducts() : getProducts().filter((p) => p.category === category);
    grid.innerHTML = list.map((product) => productCardHtml(product, sizes)).join('');
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.category === category)));
    // Menu : la catégorie affichée est soulignée, sinon « Boutique »
    const target = category === 'all' ? 'boutique.html' : `boutique.html?category=${category}`;
    document.querySelectorAll('.nav-desktop .nav-link').forEach((link) => {
      if (link.getAttribute('href') === target) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  filters.forEach((filter) => {
    filter.addEventListener('click', () => render(filter.dataset.category));
  });

  render(known.includes(requested) ? requested : 'all');
}

// Accueil : 4 produits par catégorie
function initHomepageProducts() {
  const container = document.getElementById('homepageProductsContainer');
  if (!container) return;

  const sizes = '(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 44vw';
  container.innerHTML = CATEGORY_TITLES.map((cat) => {
    const items = getProducts().filter((p) => p.category === cat.id).slice(0, 4);
    if (items.length === 0) return '';
    return `
      <div class="homepage-category-section">
        <div class="homepage-category-header">
          <h3 class="homepage-category-title">${cat.title}</h3>
          <a href="boutique.html?category=${cat.id}" class="link-arrow">Voir plus ${ICON_ARROW}</a>
        </div>
        <ul class="homepage-products-row" role="list">
          ${items.map((product) => productCardHtml(product, sizes)).join('')}
        </ul>
      </div>`;
  }).join('');
}

// Fiche produit : bottom sheet sur mobile, panneau latéral sur ordinateur
function initProductDrawer() {
  const drawer = document.getElementById('productDrawer');
  const overlay = document.getElementById('productDrawerOverlay');
  if (!drawer || !overlay) return;

  const closeBtn = drawer.querySelector('.drawer-close');
  const content = drawer.querySelector('.drawer-content');
  const handle = drawer.querySelector('.drawer-handle');
  const image = document.getElementById('drawerImage');
  let lastTrigger = null;
  let selectedColor = null;
  const defaultDesc = document.getElementById('drawerDesc')?.textContent.trim() || '';

  function fillChips(wrapperId, containerId, values) {
    const wrapper = document.getElementById(wrapperId);
    const container = document.getElementById(containerId);
    const hasValues = Array.isArray(values) && values.length > 0;
    wrapper.hidden = !hasValues;
    container.innerHTML = hasValues
      ? values.map((v) => `<span class="drawer-chip">${escapeHtml(v)}</span>`).join('')
      : '';
  }

  // Couleurs : choix possible quand il y en a plusieurs ; la photo change
  // seulement si une photo de cette couleur existe (product.colorImages).
  function fillColors(product) {
    const colors = product.colors;
    if (!Array.isArray(colors) || colors.length < 2) {
      fillChips('drawerColorsWrapper', 'drawerColors', colors);
      return;
    }
    const wrapper = document.getElementById('drawerColorsWrapper');
    const container = document.getElementById('drawerColors');
    wrapper.hidden = false;
    container.innerHTML = colors
      .map((c, i) => `<button type="button" class="drawer-chip" aria-pressed="${i === 0}" data-color="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
      .join('');
    container.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        selectedColor = btn.dataset.color;
        const photo = product.colorImages && product.colorImages[selectedColor];
        image.src = photo || productImageSources(product).large;
        updateWhatsApp(product);
      });
    });
    selectedColor = colors[0];
  }

  function updateWhatsApp(product) {
    const colorLine = selectedColor ? `\n🎨 Couleur : ${selectedColor}` : '';
    const message = `Bonjour, je souhaite commander ce produit :\n\n📦 Produit : ${product.name}${colorLine}\n💰 Prix : ${formatPrice(product.price)}\n\nPouvez-vous me donner plus d'informations ?`;
    document.getElementById('drawerWhatsAppBtn').href = getWhatsAppLink(message);
  }

  function onKeydown(event) {
    if (event.key === 'Escape') close();
    trapFocus(event, drawer);
  }

  function open(product, trigger) {
    lastTrigger = trigger || null;

    image.src = productImageSources(product).large;
    image.alt = product.name;
    document.getElementById('drawerTitle').textContent = product.name;
    document.getElementById('drawerPrice').textContent = formatPrice(product.price);
    document.getElementById('drawerMaterials').textContent = product.materials.join(', ');
    const desc = document.getElementById('drawerDesc');
    if (desc) desc.textContent = product.description || defaultDesc;
    selectedColor = null;
    fillColors(product);
    fillChips('drawerSizesWrapper', 'drawerSizes', product.sizes);
    updateWhatsApp(product);

    content.scrollTop = 0;
    drawer.style.transform = '';
    overlay.classList.add('active');
    drawer.classList.add('active');
    lockScroll(true);
    document.addEventListener('keydown', onKeydown);
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    if (!drawer.classList.contains('active')) return;
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    drawer.style.transform = '';
    lockScroll(false);
    document.removeEventListener('keydown', onKeydown);
    if (lastTrigger && document.body.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  }

  // Ouverture : délégation sur toutes les cartes produits de la page
  document.addEventListener('click', (event) => {
    const card = event.target.closest('.product-card[data-product-id]');
    if (!card) return;
    const product = getProducts().find((p) => p.id === card.dataset.productId);
    if (product) open(product, card);
  });

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);

  // Glisser la poignée vers le bas pour fermer (mobile)
  let startY = null;
  handle.addEventListener('pointerdown', (event) => {
    if (desktopQuery.matches) return;
    startY = event.clientY;
    drawer.classList.add('is-dragging');
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', (event) => {
    if (startY === null) return;
    const delta = Math.max(0, event.clientY - startY);
    drawer.style.transform = `translateY(${delta}px)`;
  });
  const endDrag = (event) => {
    if (startY === null) return;
    const delta = event.clientY - startY;
    startY = null;
    drawer.classList.remove('is-dragging');
    if (delta > 80) {
      close();
    } else {
      drawer.style.transform = '';
    }
  };
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);
}

// Témoignages
function initTestimonialsCarousel() {
  const container = document.querySelector('.testimonial-container');
  const slides = document.querySelectorAll('.testimonial-slide');
  if (!container || slides.length === 0) return;

  const dots = container.querySelectorAll('.testimonial-dot');
  let current = 0;
  let timer = null;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
    });
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function start() {
    if (prefersReducedMotion.matches || timer) return;
    timer = setInterval(() => show(current + 1), 5000);
  }

  container.querySelector('.testimonial-next').addEventListener('click', () => show(current + 1));
  container.querySelector('.testimonial-prev').addEventListener('click', () => show(current - 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

  // Pause au survol et au focus
  container.addEventListener('mouseenter', stop);
  container.addEventListener('mouseleave', start);
  container.addEventListener('focusin', stop);
  container.addEventListener('focusout', start);

  show(0);
  start();
}

// Apparition douce au défilement
function initScrollAnimations() {
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) return;
  const elements = document.querySelectorAll('.b2b-content, .b2b-card, .blog-card, .founder-section');
  if (elements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Newsletter (envoi simulé)
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const status = document.getElementById('newsletterStatus');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    if (status) status.textContent = 'Merci pour votre abonnement !';
  });
}

// Page contact : intitulé selon ?type=
function initContactType() {
  const title = document.getElementById('formTitle');
  const description = document.getElementById('formDescription');
  if (!title || !description) return;

  const formTypes = {
    collecte: { title: 'Demander une collecte', description: 'Organisez une collecte de vos matériaux recyclables.' },
    partenariat: { title: 'Devenir partenaire', description: 'Rejoignez notre réseau de partenaires B2B.' },
    devis: { title: 'Demander un devis', description: 'Obtenez un devis personnalisé pour vos besoins.' },
    contact: { title: 'Nous contacter', description: 'Une question ? Un projet ? Contactez-nous.' },
  };

  const type = new URLSearchParams(window.location.search).get('type') || 'contact';
  const current = formTypes[type] || formTypes.contact;
  title.textContent = current.title;
  description.textContent = current.description;

  if (type === 'collecte') {
    document.getElementById('whatsapp-collect-block').hidden = false;
    document.getElementById('contactForm').hidden = true;
  }
}

// Formulaire de contact (envoi simulé)
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const success = document.createElement('div');
    success.className = 'form-success';
    success.setAttribute('role', 'status');
    success.innerHTML = `
      <svg class="icon icon-xl" width="64" height="64" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>
      <h3>Message envoyé !</h3>
      <p>Nous vous répondrons dans les plus brefs délais.</p>`;
    form.replaceWith(success);
    setTimeout(() => window.location.reload(), 3000);
  });
}

// Collecte et devis : ouverture directe de WhatsApp
function initWhatsAppButtons() {
  const routes = {
    'contact.html?type=collecte': 'Bonjour, je souhaite proposer des produits à recycler.',
    'contact.html?type=devis': 'Bonjour, je souhaite obtenir un devis pour des matières premières (B2B).',
  };

  Object.entries(routes).forEach(([href, message]) => {
    document.querySelectorAll(`a[href="${href}"]`).forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        window.open(getWhatsAppLink(message), '_blank', 'noopener');
      });
    });
  });
}

// Onglets du fondateur (page À propos)
function initFounderTabs() {
  const tabs = Array.from(document.querySelectorAll('.founder-tab-btn'));
  if (tabs.length === 0) return;

  function select(tab) {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
}

function setCurrentYear() {
  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHeaderScroll();
  initMobileMenu();
  initCounters();
  initProductsFilter();
  initHomepageProducts();
  initProductDrawer();
  initTestimonialsCarousel();
  initScrollAnimations();
  initNewsletterForm();
  initContactType();
  initContactForm();
  initWhatsAppButtons();
  initFounderTabs();
  setCurrentYear();
});
