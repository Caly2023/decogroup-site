// ============================================
// THEME TOGGLE
// ============================================
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.querySelector('.theme-icon-sun');
  const moonIcon = document.querySelector('.theme-icon-moon');
  
  // Check for saved theme preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateIcons(true);
  } else {
    updateIcons(false);
  }
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        updateIcons(false);
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateIcons(true);
      }
    });
  }
  
  function updateIcons(isDark) {
    if (sunIcon && moonIcon) {
      if (isDark) {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
      } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
      }
    }
  }
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeBtn = document.querySelector('.mobile-menu-close');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ============================================
// HERO CAROUSEL
// ============================================
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.querySelector('.hero-nav-prev');
  const nextBtn = document.querySelector('.hero-nav-next');
  
  if (slides.length === 0) return;

  let currentSlide = 0;
  let autoSlideInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }

  function goToSlide(index) {
    showSlide(index);
    resetAutoSlide();
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 6000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
  });

  startAutoSlide();
}

// ============================================
// ANIMATED COUNTERS
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '-100px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        animateCounter(entry.target);
        entry.target.dataset.animated = 'true';
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    observer.observe(counter);
  });
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target) || 0;
  const suffix = element.dataset.suffix || '';
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(easeOutQuart * target);
    
    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ============================================
// PRODUCTS FILTER
// ============================================
function initProductsFilter() {
  const filters = document.querySelectorAll('.category-filter, .boutique-category');
  const grid = document.getElementById('productsGrid');
  
  if (!grid || filters.length === 0) return;

  // Get category from URL
  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get('category') || 'all';

  // Update active filter button state
  if (activeCategory !== 'all') {
    filters.forEach(f => {
      if (f.dataset.category === activeCategory) {
        f.classList.add('active');
      } else {
        f.classList.remove('active');
      }
    });
  }

  function renderProducts(category) {
    const filtered = category === 'all' 
      ? products 
      : products.filter(p => p.category === category);

    grid.innerHTML = filtered.map((product, index) => `
      <div class="product-card" style="animation-delay: ${index * 0.05}s">
        <a href="#" onclick="openProductDrawer(event, '${product.id}')">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
          </div>
          <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-materials">${product.materials.join(', ')}</p>
            <div class="product-footer">
              <span class="product-price">${product.price.toLocaleString()} FCFA</span>
              <div class="product-add-btn" aria-label="Acheter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </div>
            </div>
          </div>
        </a>
      </div>
    `).join('');

    // Add fade-in animation
    const cards = grid.querySelectorAll('.product-card');
    cards.forEach((card, i) => {
      setTimeout(() => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 10);
      }, i * 50);
    });
  }

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');
      activeCategory = filter.dataset.category;
      renderProducts(activeCategory);
    });
  });

  // Initial render
  renderProducts(activeCategory);
}

// ============================================
// HOMEPAGE PRODUCTS
// ============================================
function initHomepageProducts() {
  const container = document.getElementById('homepageProductsContainer');
  if (!container) return;

  const categories = [
    { id: 'mode', title: 'Mode', filterPath: 'mode' },
    { id: 'mobilier', title: 'Mobilier', filterPath: 'mobilier' },
    { id: 'decor', title: 'Art & décor', filterPath: 'decor' }
  ];

  let html = '';

  categories.forEach(cat => {
    const catProducts = products.filter(p => p.category === cat.id).slice(0, 4);
    if(catProducts.length === 0) return;

    const cardsHtml = catProducts.map((product, index) => `
      <div class="product-card" style="animation-delay: ${index * 0.05}s">
        <a href="#" onclick="openProductDrawer(event, '${product.id}')">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
          </div>
          <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-materials">${product.materials.join(', ')}</p>
            <div class="product-footer">
              <span class="product-price">${product.price.toLocaleString()} FCFA</span>
              <div class="product-add-btn" aria-label="Acheter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </div>
            </div>
          </div>
        </a>
      </div>
    `).join('');

    html += `
      <div class="homepage-category-section">
        <div class="homepage-category-header">
          <h3 class="homepage-category-title">${cat.title}</h3>
          <a href="boutique.html?category=${cat.filterPath}" class="btn-view-more">Voir plus &rarr;</a>
        </div>
        <div class="homepage-products-row">
          ${cardsHtml}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================
function initTestimonialsCarousel() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  
  if (slides.length === 0) return;

  let currentIndex = 0;

  function showTestimonial(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentIndex = index;
  }

  function next() {
    const next = (currentIndex + 1) % slides.length;
    showTestimonial(next);
  }

  function prev() {
    const prev = (currentIndex - 1 + slides.length) % slides.length;
    showTestimonial(prev);
  }

  if (nextBtn) nextBtn.addEventListener('click', next);
  if (prevBtn) prevBtn.addEventListener('click', prev);
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showTestimonial(index));
  });

  // Auto-advance
  setInterval(next, 5000);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('founder-section')) {
          entry.target.classList.add('active');
        } else {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      }
    });
  }, observerOptions);

  // Observe elements that should animate on scroll
  const animateElements = document.querySelectorAll('.stat-card, .process-card, .b2b-content, .b2b-card, .blog-card, .founder-section');
  
  animateElements.forEach(el => {
    if (!el.classList.contains('founder-section')) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    }
    observer.observe(el);
  });
}

// ============================================
// NEWSLETTER FORM
// ============================================
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.newsletter-input');
    const email = input.value;
    
    // Simulate API call
    console.log('Newsletter subscription:', email);
    alert('Merci pour votre abonnement !');
    input.value = '';
  });
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Simulate API call
    console.log('Form submission:', data);
    
    // Show success message
    const successMsg = document.createElement('div');
    successMsg.className = 'form-success';
    successMsg.innerHTML = `
      <div style="text-align: center; padding: 2rem; background: white; border-radius: 1rem; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">✓</div>
        <h3 style="font-size: 1.5rem; font-weight: 700; color: var(--deco-charcoal); margin-bottom: 0.5rem;">Message envoyé !</h3>
        <p style="color: rgba(44,44,44,0.7);">Nous vous répondrons dans les plus brefs délais.</p>
      </div>
    `;
    
    form.parentNode.replaceChild(successMsg, form);
    
    setTimeout(() => {
      location.reload();
    }, 3000);
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
// ============================================
// WHATSAPP INTEGRATION
// ============================================
const WHATSAPP_PHONE = '221778110990';

function getWhatsAppLink(message) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
}

function openWhatsAppProduct(event, productName) {
  event.preventDefault();
  const message = `Bonjour, je suis intéressé par le produit "${productName}" vu sur votre site web.`;
  window.open(getWhatsAppLink(message), '_blank');
}

// Product Drawer Logic
function openProductDrawer(event, productId) {
  event.preventDefault();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const drawer = document.getElementById('productDrawer');
  const overlay = document.getElementById('productDrawerOverlay');
  
  if (!drawer || !overlay) return;

  // Fill content
  document.getElementById('drawerImage').src = product.image;
  document.getElementById('drawerTitle').textContent = product.name;
  document.getElementById('drawerPrice').textContent = `${product.price.toLocaleString()} FCFA`;
  document.getElementById('drawerMaterials').textContent = product.materials.join(', ');
  
  const colorsWrapper = document.getElementById('drawerColorsWrapper');
  const colorsContainer = document.getElementById('drawerColors');
  if (product.colors && product.colors.length) {
    colorsWrapper.style.display = 'block';
    colorsContainer.innerHTML = product.colors.map(c => `<span class="drawer-chip">${c}</span>`).join('');
  } else {
    colorsWrapper.style.display = 'none';
  }

  const sizesWrapper = document.getElementById('drawerSizesWrapper');
  const sizesContainer = document.getElementById('drawerSizes');
  if (product.sizes && product.sizes.length) {
    sizesWrapper.style.display = 'block';
    sizesContainer.innerHTML = product.sizes.map(s => `<span class="drawer-chip">${s}</span>`).join('');
  } else {
    sizesWrapper.style.display = 'none';
  }

  // Set WhatsApp button action
  const whatsappBtn = document.getElementById('drawerWhatsAppBtn');
  whatsappBtn.onclick = () => {
    const message = `Bonjour, je souhaite commander ce produit :\n\n📦 Produit : ${product.name}\n💰 Prix : ${product.price.toLocaleString()} FCFA\n\nPouvez-vous me donner plus d'informations ?`;
    window.open(getWhatsAppLink(message), '_blank');
  };

  // Show Drawer
  document.body.style.overflow = 'hidden';
  overlay.classList.add('active');
  drawer.classList.add('active');
}

function initProductDrawer() {
  const drawer = document.getElementById('productDrawer');
  const overlay = document.getElementById('productDrawerOverlay');
  
  if (!drawer || !overlay) return;

  const closeBtn = drawer.querySelector('.drawer-close');
  
  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
}

function initWhatsAppButtons() {
  // Collect buttons
  const collectButtons = document.querySelectorAll('a[href="contact.html?type=collecte"]');
  collectButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const message = "Bonjour, je souhaite proposer des produits à recycler.";
      window.open(getWhatsAppLink(message), '_blank');
    });
  });

  // B2B Quote buttons
  const quoteButtons = document.querySelectorAll('a[href="contact.html?type=devis"]');
  quoteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const message = "Bonjour, je souhaite obtenir un devis pour des matières premières (B2B).";
      window.open(getWhatsAppLink(message), '_blank');
    });
  });
}

function setCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// ============================================
// FOUNDER TABS
// ============================================
function initFounderTabs() {
  const tabBtns = document.querySelectorAll('.founder-tab-btn');
  const tabContents = document.querySelectorAll('.founder-tab-content');

  if (tabBtns.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;

      // Update buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update contents
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === tabId) {
          content.classList.add('active');
        }
      });
    });
  });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHeaderScroll();
  initMobileMenu();
  initHeroCarousel();
  initCounters();
  initProductsFilter();
  initHomepageProducts();
  initTestimonialsCarousel();
  initScrollAnimations();
  initNewsletterForm();
  initContactForm();
  initWhatsAppButtons();
  initProductDrawer();
  initFounderTabs();
  setCurrentYear();
});

