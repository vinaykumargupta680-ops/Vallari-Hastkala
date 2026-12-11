/* =========================================================
   Vallari Hastkala — Site Configuration, Cart, Likes & Motion
   =========================================================
   Update your WhatsApp number and Instagram handle here:
   (Include country code without +, e.g. "919876543210")
   ========================================================= */
const SITE_CONFIG = {
  whatsappNumber: '916391409332',
  instagramUrl: 'https://www.instagram.com/vallari_hastkala?avpt=NnNkY2licDM3azli',
  defaultGreeting:
    'Hi Vallari Hastkala, I would like to enquire about a custom handmade order.',
};

const STORAGE_KEYS = {
  cart: 'vallari_cart_v1',
  likes: 'vallari_likes_v1',
  reviews: 'vallari_reviews_v1',
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sync direct WhatsApp & Instagram links from SITE_CONFIG
  const directWhatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.defaultGreeting
  )}`;

  document.querySelectorAll('.js-whatsapp-direct').forEach((link) => {
    link.setAttribute('href', directWhatsappUrl);
  });

  document.querySelectorAll('.js-instagram-link').forEach((link) => {
    link.setAttribute('href', SITE_CONFIG.instagramUrl);
  });

  document.querySelectorAll('.js-seller-phone').forEach((el) => {
    const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
    if (digits.length >= 10) {
      el.textContent = `+${digits.slice(0, digits.length - 10)} ${digits.slice(-10, -5)} ${digits.slice(-5)}`;
    }
  });

  // 2. Scroll Progress Bar
  const progressBar = document.getElementById('scroll-progress-bar');
  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${percent.toFixed(1)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 2b. Back-to-Top Button
  const backToTopBtn = document.getElementById('back-to-top');
  function updateBackToTop() {
    if (!backToTopBtn) return;
    backToTopBtn.hidden = window.scrollY < 420;
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2c. Hero Frame Parallax & Card 3D Tilt / Spotlight (pointer devices only)
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsHover =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!prefersReducedMotion && supportsHover) {
    const heroStack = document.querySelector('.hero-frame-stack');
    const heroSection = document.querySelector('.hero-section');
    if (heroSection && heroStack) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroStack.style.transform = `perspective(1000px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(
          -y * 5
        ).toFixed(2)}deg)`;
      });
      heroSection.addEventListener('mouseleave', () => {
        heroStack.style.transform = '';
      });
    }

    document.querySelectorAll('.product-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.setProperty('--rx', `${((0.5 - py) * 6).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * 6).toFixed(2)}deg`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });

    // Smooth Pointer Cursor Aura
    const cursorAura = document.createElement('div');
    cursorAura.className = 'cursor-aura';
    cursorAura.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursorAura);

    let auraTargetX = -200;
    let auraTargetY = -200;
    let auraX = -200;
    let auraY = -200;
    let auraLoopActive = false;

    function tickCursorAura() {
      auraX += (auraTargetX - auraX) * 0.15;
      auraY += (auraTargetY - auraY) * 0.15;
      cursorAura.style.left = `${auraX.toFixed(1)}px`;
      cursorAura.style.top = `${auraY.toFixed(1)}px`;
      if (Math.abs(auraTargetX - auraX) > 0.3 || Math.abs(auraTargetY - auraY) > 0.3) {
        window.requestAnimationFrame(tickCursorAura);
      } else {
        auraLoopActive = false;
      }
    }

    document.addEventListener(
      'mousemove',
      (e) => {
        auraTargetX = e.clientX;
        auraTargetY = e.clientY;
        cursorAura.classList.add('is-active');
        if (!auraLoopActive) {
          auraLoopActive = true;
          window.requestAnimationFrame(tickCursorAura);
        }
      },
      { passive: true }
    );
    document.addEventListener('mouseleave', () => {
      cursorAura.classList.remove('is-active');
    });

    // Subtle Magnetic Pull on Key Interactive Buttons
    document
      .querySelectorAll('.btn-primary, .floating-whatsapp, .back-to-top-btn')
      .forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          btn.style.transform = `translate3d(${(dx * 4).toFixed(1)}px, ${(dy * 3 - 2).toFixed(1)}px, 0)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
  }

  // 2e. Dynamic Scroll-Driven Parallax & Velocity Motion
  if (!prefersReducedMotion) {
    let smoothScroll = window.scrollY || 0;
    let scrollVelocity = 0;
    let lastRawScroll = smoothScroll;
    let scrollMotionActive = false;

    function tickDynamicScroll() {
      const targetScroll = window.scrollY || 0;
      const delta = targetScroll - lastRawScroll;
      lastRawScroll = targetScroll;
      scrollVelocity = scrollVelocity * 0.82 + delta * 0.35;
      smoothScroll += (targetScroll - smoothScroll) * 0.14;

      const root = document.documentElement;
      root.style.setProperty('--scroll-y', `${Math.min(smoothScroll, 1400).toFixed(1)}px`);
      root.style.setProperty('--hero-scroll', `${Math.min(smoothScroll, 420).toFixed(1)}px`);
      root.style.setProperty(
        '--marquee-scroll-shift',
        `${Math.max(-90, Math.min(90, -scrollVelocity * 1.4)).toFixed(1)}px`
      );

      if (Math.abs(targetScroll - smoothScroll) > 0.35 || Math.abs(scrollVelocity) > 0.25) {
        window.requestAnimationFrame(tickDynamicScroll);
      } else {
        scrollVelocity = 0;
        root.style.setProperty('--marquee-scroll-shift', '0px');
        scrollMotionActive = false;
      }
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!scrollMotionActive) {
          scrollMotionActive = true;
          window.requestAnimationFrame(tickDynamicScroll);
        }
      },
      { passive: true }
    );
  }

  // 2f. Fly-to-Cart Product Image Arc
  function flyToCart(sourceImgEl) {
    if (prefersReducedMotion || !sourceImgEl) return;
    const isMobile = window.innerWidth <= 900;
    const targetBtn = document.querySelector(
      isMobile
        ? '.mobile-header .js-open-drawer[data-drawer-tab="cart"]'
        : '.side-quick-bar .js-open-drawer[data-drawer-tab="cart"]'
    );
    if (!targetBtn) return;

    const srcRect = sourceImgEl.getBoundingClientRect();
    const dstRect = targetBtn.getBoundingClientRect();
    if (srcRect.width === 0 || dstRect.width === 0) return;

    const clone = document.createElement('img');
    clone.src = sourceImgEl.currentSrc || sourceImgEl.src;
    clone.alt = '';
    clone.className = 'fly-cart-clone';
    const startX = srcRect.left + srcRect.width / 2 - 26;
    const startY = srcRect.top + srcRect.height / 2 - 26;
    clone.style.left = `${startX}px`;
    clone.style.top = `${startY}px`;
    document.body.appendChild(clone);

    const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
    const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        clone.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(0.32) rotate(12deg)`;
        clone.style.opacity = '0.2';
      });
    });

    setTimeout(() => clone.remove(), 700);
  }

  // 2g. Sequential Active Step Highlight Wave ("How ordering works")
  const stepCards = Array.from(document.querySelectorAll('.steps-grid .step-card'));
  if (!prefersReducedMotion && stepCards.length > 0) {
    let activeStepIdx = 0;
    setInterval(() => {
      const gridRect = stepCards[0].parentElement.getBoundingClientRect();
      if (gridRect.bottom < 0 || gridRect.top > window.innerHeight) return;
      stepCards.forEach((sc, idx) => {
        sc.classList.toggle('is-step-active', idx === activeStepIdx);
      });
      activeStepIdx = (activeStepIdx + 1) % stepCards.length;
    }, 1500);
  }

  // 2d. Tactile Floral Micro-Burst on Likes, Cart & Studio Taps
  const burstSymbols = ['✿', '❀', '❁'];
  function spawnFloralBurst(originEl, customColor) {
    if (prefersReducedMotion || !originEl) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const palette = customColor
      ? [customColor, '#4F6B4F', '#D98E7E']
      : ['#4F6B4F', '#9CAF88', '#D98E7E', '#D8A45C'];

    for (let i = 0; i < 6; i += 1) {
      const petal = document.createElement('span');
      petal.className = 'floral-burst-petal';
      petal.textContent = burstSymbols[i % burstSymbols.length];
      petal.style.left = `${cx}px`;
      petal.style.top = `${cy}px`;
      petal.style.color = palette[i % palette.length];
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4 - 0.2);
      const dist = 26 + Math.random() * 18;
      petal.style.setProperty('--bx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      petal.style.setProperty('--by', `${(Math.sin(angle) * dist - 10).toFixed(1)}px`);
      petal.style.setProperty('--brot', `${Math.round(Math.random() * 180 - 90)}deg`);
      document.body.appendChild(petal);
      setTimeout(() => petal.remove(), 680);
    }
  }

  // 3. Repeatable Top-to-Bottom & Bottom-to-Top Scroll-Reveal Animations
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const heroSectionEl = document.querySelector('.hero-section');

  revealElements.forEach((el) => {
    if (el.style.getPropertyValue('--delay')) {
      el.dataset.hasStaticDelay = '1';
    }
  });

  function updateScrollReveals() {
    if (prefersReducedMotion) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      if (heroSectionEl) heroSectionEl.classList.remove('is-hero-away');
      return;
    }

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight;
    const atBottom = scrollTop + vh >= docHeight - 12;

    if (heroSectionEl) {
      const heroRect = heroSectionEl.getBoundingClientRect();
      if (heroRect.bottom <= -45) {
        heroSectionEl.classList.add('is-hero-away');
      } else if (heroRect.bottom > 80) {
        heroSectionEl.classList.remove('is-hero-away');
      }
    }

    let batchIdx = 0;
    revealElements.forEach((el) => {
      if (el.classList.contains('is-hidden')) return;
      const rect = el.getBoundingClientRect();
      const shouldEnter =
        (rect.top <= vh * 0.94 && rect.bottom >= 36) ||
        (atBottom && rect.top < vh);
      const shouldExit = rect.top >= vh + 45 || rect.bottom <= -45;

      if (shouldEnter) {
        if (!el.classList.contains('is-visible')) {
          if (!el.dataset.hasStaticDelay && batchIdx > 0) {
            el.style.setProperty('--delay', `${Math.min(batchIdx * 65, 260)}ms`);
          }
          batchIdx += 1;
          el.classList.add('is-visible');
        }
      } else if (shouldExit && el.classList.contains('is-visible')) {
        el.classList.remove('is-visible');
        if (!el.dataset.hasStaticDelay) {
          el.style.removeProperty('--delay');
        }
      }
    });
  }

  let revealRafPending = false;
  function scheduleScrollReveals() {
    if (revealRafPending) return;
    revealRafPending = true;
    window.requestAnimationFrame(() => {
      revealRafPending = false;
      updateScrollReveals();
    });
  }

  window.addEventListener('scroll', scheduleScrollReveals, { passive: true });
  window.addEventListener('resize', scheduleScrollReveals, { passive: true });
  updateScrollReveals();

  // 3b. Smooth Image Shimmer -> Fade-in Loader while scrolling down
  document.querySelectorAll('.product-image-wrap img').forEach((img) => {
    const wrap = img.closest('.product-image-wrap');
    if (!wrap) return;
    const markReady = () => wrap.classList.add('is-img-ready');
    if (img.complete && img.naturalWidth > 0) {
      markReady();
    } else {
      img.addEventListener('load', markReady, { once: true });
      img.addEventListener('error', markReady, { once: true });
    }
  });

  // 4. Mobile Side Navigation Drawer Toggle
  const sideNav = document.getElementById('side-nav');
  const toggleBtn = document.getElementById('sidebar-toggle');
  const closeBtn = document.getElementById('sidebar-close');
  const backdrop = document.getElementById('sidebar-backdrop');

  function syncBodyScrollLock() {
    const hasOpenSidebar = Boolean(sideNav && sideNav.classList.contains('is-open'));
    const hasOpenDrawer = Boolean(bagDrawer && bagDrawer.classList.contains('is-open'));
    const hasOpenLightbox = Boolean(lightbox && !lightbox.hidden);
    document.body.classList.toggle(
      'no-scroll',
      hasOpenSidebar || hasOpenDrawer || hasOpenLightbox
    );
  }

  function openSidebar() {
    if (!sideNav) return;
    sideNav.classList.add('is-open');
    if (backdrop) backdrop.hidden = false;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    syncBodyScrollLock();
  }

  function closeSidebar() {
    if (!sideNav) return;
    sideNav.classList.remove('is-open');
    if (backdrop) backdrop.hidden = true;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    syncBodyScrollLock();
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && sideNav && sideNav.classList.contains('is-open')) {
      closeSidebar();
    }
  });

  if (toggleBtn) toggleBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  // Close drawer when clicking any navigation link on mobile
  document.querySelectorAll('.side-link, .side-cta-btn').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) closeSidebar();
    });
  });

  // 5. Category Filtering & Item Selector with Smooth Motion
  const categoryButtons = document.querySelectorAll('[data-filter-category]');
  const filterableCards = document.querySelectorAll('.product-card[data-category]');
  const productsSection = document.getElementById('products');
  const categorySelect = document.getElementById('product-category-select');
  const resetCategoryBtn = document.getElementById('reset-category-btn');
  const statusTextEl = document.getElementById('products-status-text');

  const categoryLabels = {
    all: 'All items',
    keychains: 'Key Chain',
    'hair-clips': 'Hair Clip',
    'hair-claws': 'Hair Claws',
    bouquets: 'Flower Bouquet',
    'table-lamps': 'Table Lamp',
    'pen-stands': 'Pen Stand',
    teddies: 'Teddy',
  };

  function setCategoryFilter(category, shouldScroll = false) {
    categoryButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter-category') === category;
      btn.classList.toggle('is-active', isMatch);
    });

    if (categorySelect && categorySelect.value !== category) {
      categorySelect.value = category;
    }

    if (resetCategoryBtn) {
      resetCategoryBtn.hidden = category === 'all';
    }

    let visibleCount = 0;
    filterableCards.forEach((card) => {
      const cardCat = card.getAttribute('data-category');
      const visible = category === 'all' || cardCat === category;
      card.classList.toggle('is-hidden', !visible);

      if (visible) {
        visibleCount += 1;
        card.classList.remove('is-switching');
        void card.offsetWidth;
        card.classList.add('is-switching');
        card.classList.add('is-visible');
      }
    });

    if (statusTextEl) {
      if (category === 'all') {
        statusTextEl.textContent = `Showing all ${visibleCount} handmade items`;
      } else {
        const label = categoryLabels[category] || category;
        statusTextEl.textContent = `Showing: ${label}`;
      }
    }

    if (shouldScroll && productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
    scheduleScrollReveals();
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenCategory = btn.getAttribute('data-filter-category') || 'all';
      const isSidebarBtn = btn.classList.contains('side-cat-btn');
      setCategoryFilter(chosenCategory, isSidebarBtn);
      if (isSidebarBtn && window.innerWidth <= 900) {
        closeSidebar();
      }
    });
  });

  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      setCategoryFilter(categorySelect.value, false);
    });
  }

  if (resetCategoryBtn) {
    resetCategoryBtn.addEventListener('click', () => {
      setCategoryFilter('all', false);
    });
  }

  // 6. Scroll-Spy for Side Navigation Section Links
  const sectionLinks = document.querySelectorAll('.side-link[data-section-link]');
  const trackedSections = ['top', 'products', 'how-ordering-works', 'about', 'custom-order', 'reviews']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            sectionLinks.forEach((link) => {
              link.classList.toggle(
                'is-active',
                link.getAttribute('data-section-link') === activeId
              );
            });
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    trackedSections.forEach((sec) => observer.observe(sec));
  }

  // 7. Like & Add to Cart System
  const productCards = Array.from(document.querySelectorAll('.product-card[data-product-id]'));
  const catalogMap = new Map();

  productCards.forEach((card) => {
    const id = card.getAttribute('data-product-id');
    if (!id) return;
    catalogMap.set(id, {
      id,
      name: card.getAttribute('data-product-name') || 'Handmade Item',
      category: card.getAttribute('data-product-category') || 'Craft',
      price: Number(card.getAttribute('data-product-price') || 0),
      image: card.getAttribute('data-product-image') || '',
      giftType: card.getAttribute('data-gift-type') || 'Something else',
    });
  });

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  let cartItems = loadJson(STORAGE_KEYS.cart, []); // [{ id, qty }]
  let likedIds = loadJson(STORAGE_KEYS.likes, []); // [id, ...]

  const toastBanner = document.getElementById('toast-banner');
  let toastTimer = null;

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.hidden = true;
    }, 2200);
  }

  function bumpBadges(selector) {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.remove('is-bumped');
      void el.offsetWidth;
      el.classList.add('is-bumped');
    });
  }

  function syncCardsAndBadges() {
    const totalCartQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const totalLikes = likedIds.length;

    document.querySelectorAll('.js-cart-count').forEach((el) => {
      el.textContent = String(totalCartQty);
    });
    document.querySelectorAll('.js-like-count').forEach((el) => {
      el.textContent = String(totalLikes);
    });

    productCards.forEach((card) => {
      const id = card.getAttribute('data-product-id');
      const likeBtn = card.querySelector('.like-btn');
      const cartBtn = card.querySelector('.add-cart-btn');
      const cartLabel = card.querySelector('.add-cart-label');

      const isLiked = likedIds.includes(id);
      if (likeBtn) {
        likeBtn.classList.toggle('is-liked', isLiked);
        likeBtn.setAttribute('aria-pressed', isLiked ? 'true' : 'false');
      }

      const cartEntry = cartItems.find((c) => c.id === id);
      if (cartBtn && cartLabel) {
        cartBtn.classList.toggle('is-in-cart', Boolean(cartEntry));
        cartLabel.textContent = cartEntry ? `In cart (${cartEntry.qty})` : 'Add to cart';
      }
    });
  }

  // Card Like & Add-to-Cart event handlers
  productCards.forEach((card) => {
    const id = card.getAttribute('data-product-id');
    const item = catalogMap.get(id);
    if (!item) return;

    const likeBtn = card.querySelector('.like-btn');
    const cartBtn = card.querySelector('.add-cart-btn');

    if (likeBtn) {
      likeBtn.addEventListener('click', () => {
        if (likedIds.includes(id)) {
          likedIds = likedIds.filter((likedId) => likedId !== id);
          showToast(`Removed ${item.name} from liked`);
        } else {
          likedIds.push(id);
          showToast(`Liked ${item.name}`);
          spawnFloralBurst(likeBtn, '#C96B7E');
        }
        saveJson(STORAGE_KEYS.likes, likedIds);
        syncCardsAndBadges();
        bumpBadges('.js-like-count');
        if (bagDrawer && bagDrawer.classList.contains('is-open')) renderDrawer();
      });
    }

    if (cartBtn) {
      cartBtn.addEventListener('click', () => {
        const existing = cartItems.find((c) => c.id === id);
        if (existing) {
          existing.qty += 1;
        } else {
          cartItems.push({ id, qty: 1 });
        }
        saveJson(STORAGE_KEYS.cart, cartItems);
        syncCardsAndBadges();
        bumpBadges('.js-cart-count');
        showToast(`Added ${item.name} to cart`);
        spawnFloralBurst(cartBtn);
        flyToCart(card.querySelector('.product-image-wrap img'));
        if (bagDrawer && bagDrawer.classList.contains('is-open')) renderDrawer();
      });
    }
  });

  // 8. Slide-over Cart & Liked Drawer
  const bagDrawer = document.getElementById('bag-drawer');
  const bagBackdrop = document.getElementById('bag-backdrop');
  const bagCloseBtn = document.getElementById('bag-close');
  const bagBody = document.getElementById('bag-body');
  const bagFooter = document.getElementById('bag-footer');
  const bagWhatsappBtn = document.getElementById('bag-whatsapp-order');
  const bagFillFormBtn = document.getElementById('bag-fill-form');
  const bagSubtotalVal = document.getElementById('bag-subtotal-val');
  const drawerTabBtns = document.querySelectorAll('[data-drawer-tab-btn]');
  let activeDrawerTab = 'cart';

  function getCartSubtotal() {
    return cartItems.reduce((sum, entry) => {
      const product = catalogMap.get(entry.id);
      return product ? sum + product.price * entry.qty : sum;
    }, 0);
  }

  function buildCartSummaryText() {
    const lines = cartItems
      .map((entry, index) => {
        const product = catalogMap.get(entry.id);
        if (!product) return null;
        const lineTotal = product.price * entry.qty;
        return `${index + 1}. ${product.name} (₹${product.price} x ${entry.qty} = ₹${lineTotal})`;
      })
      .filter(Boolean);
    const total = getCartSubtotal();
    if (total > 0) {
      lines.push(`\nEstimated Total: ₹${total}`);
    }
    return lines.join('\n');
  }

  function renderDrawer() {
    if (!bagBody || !bagFooter) return;

    drawerTabBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-drawer-tab-btn') === activeDrawerTab;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    bagBody.innerHTML = '';

    if (activeDrawerTab === 'cart') {
      const validCart = cartItems.filter((c) => catalogMap.has(c.id));
      if (validCart.length === 0) {
        bagFooter.hidden = true;
        bagBody.innerHTML = `
          <div class="bag-empty">
            <div class="bag-empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
                <path d="M2.5 3.5h2.7l2.2 11.2a1.5 1.5 0 0 0 1.47 1.2h9.55a1.5 1.5 0 0 0 1.46-1.15L21.5 7.5H6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <p class="bag-empty-title">Your cart is empty</p>
            <p>Tap "Add to cart" on any product to build your custom order.</p>
          </div>
        `;
        return;
      }

      validCart.forEach((entry) => {
        const product = catalogMap.get(entry.id);
        const lineTotal = product.price * entry.qty;
        const cardEl = document.createElement('div');
        cardEl.className = 'bag-item-card';
        cardEl.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="bag-item-thumb" />
          <div class="bag-item-info">
            <div>
              <span class="bag-item-cat">${product.category}</span>
              <p class="bag-item-name">${product.name}</p>
              <p class="bag-item-price">₹${product.price} each &middot; Total: ₹${lineTotal}</p>
            </div>
            <div class="bag-item-controls">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-qty-action="dec" data-id="${product.id}" aria-label="Decrease quantity">&minus;</button>
                <span class="qty-val">${entry.qty}</span>
                <button type="button" class="qty-btn" data-qty-action="inc" data-id="${product.id}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="bag-remove-btn" data-remove-cart="${product.id}">Remove</button>
            </div>
          </div>
        `;
        bagBody.appendChild(cardEl);
      });

      if (bagSubtotalVal) {
        bagSubtotalVal.textContent = `₹${getCartSubtotal()}`;
      }
      const cartSummary = buildCartSummaryText();
      const whatsappMsg = `Hello Vallari Hastkala!\nI would like to order the following items:\n\n${cartSummary}`;
      if (bagWhatsappBtn) {
        bagWhatsappBtn.setAttribute(
          'href',
          `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`
        );
      }
      bagFooter.hidden = false;
    } else {
      bagFooter.hidden = true;
      const validLikes = likedIds.filter((id) => catalogMap.has(id));
      if (validLikes.length === 0) {
        bagBody.innerHTML = `
          <div class="bag-empty">
            <div class="bag-empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M12 21s-7-4.35-9.33-8.36C.78 9.4 2.4 5.5 6.2 5.1c2.2-.23 4.2.9 5.8 2.7 1.6-1.8 3.6-2.93 5.8-2.7 3.8.4 5.42 4.3 3.53 7.54C19 16.65 12 21 12 21Z" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <p class="bag-empty-title">No liked items yet</p>
            <p>Tap the heart icon on any product photo to save your favourites here.</p>
          </div>
        `;
        return;
      }

      validLikes.forEach((id) => {
        const product = catalogMap.get(id);
        const cardEl = document.createElement('div');
        cardEl.className = 'bag-item-card';
        cardEl.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="bag-item-thumb" />
          <div class="bag-item-info">
            <div>
              <span class="bag-item-cat">${product.category}</span>
              <p class="bag-item-name">${product.name}</p>
              <p class="bag-item-price">Starting ₹${product.price}</p>
            </div>
            <div class="bag-item-controls">
              <button type="button" class="bag-move-btn" data-move-to-cart="${product.id}">+ Add to cart</button>
              <button type="button" class="bag-remove-btn" data-remove-like="${product.id}">Unlike</button>
            </div>
          </div>
        `;
        bagBody.appendChild(cardEl);
      });
    }
  }

  function openBagDrawer(tab = 'cart') {
    activeDrawerTab = tab;
    renderDrawer();
    if (bagDrawer) {
      bagDrawer.classList.add('is-open');
      bagDrawer.setAttribute('aria-hidden', 'false');
    }
    if (bagBackdrop) bagBackdrop.hidden = false;
    closeSidebar();
    syncBodyScrollLock();
  }

  function closeBagDrawer() {
    if (bagDrawer) {
      bagDrawer.classList.remove('is-open');
      bagDrawer.setAttribute('aria-hidden', 'true');
    }
    if (bagBackdrop) bagBackdrop.hidden = true;
    syncBodyScrollLock();
  }

  document.querySelectorAll('.js-open-drawer').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-drawer-tab') || 'cart';
      openBagDrawer(tab);
    });
  });

  drawerTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDrawerTab = btn.getAttribute('data-drawer-tab-btn') || 'cart';
      renderDrawer();
    });
  });

  if (bagCloseBtn) bagCloseBtn.addEventListener('click', closeBagDrawer);
  if (bagBackdrop) bagBackdrop.addEventListener('click', closeBagDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSidebar();
      closeBagDrawer();
    }
  });

  if (bagBody) {
    bagBody.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;

      const qtyBtn = target.closest('[data-qty-action]');
      if (qtyBtn) {
        const id = qtyBtn.getAttribute('data-id');
        const action = qtyBtn.getAttribute('data-qty-action');
        const entry = cartItems.find((c) => c.id === id);
        if (!entry) return;
        if (action === 'inc') entry.qty += 1;
        if (action === 'dec') {
          entry.qty -= 1;
          if (entry.qty <= 0) cartItems = cartItems.filter((c) => c.id !== id);
        }
        saveJson(STORAGE_KEYS.cart, cartItems);
        syncCardsAndBadges();
        renderDrawer();
        return;
      }

      const removeCartBtn = target.closest('[data-remove-cart]');
      if (removeCartBtn) {
        const id = removeCartBtn.getAttribute('data-remove-cart');
        cartItems = cartItems.filter((c) => c.id !== id);
        saveJson(STORAGE_KEYS.cart, cartItems);
        syncCardsAndBadges();
        renderDrawer();
        return;
      }

      const moveBtn = target.closest('[data-move-to-cart]');
      if (moveBtn) {
        const id = moveBtn.getAttribute('data-move-to-cart');
        const existing = cartItems.find((c) => c.id === id);
        if (existing) existing.qty += 1;
        else cartItems.push({ id, qty: 1 });
        saveJson(STORAGE_KEYS.cart, cartItems);
        syncCardsAndBadges();
        bumpBadges('.js-cart-count');
        showToast('Moved to cart');
        activeDrawerTab = 'cart';
        renderDrawer();
        return;
      }

      const unlikeBtn = target.closest('[data-remove-like]');
      if (unlikeBtn) {
        const id = unlikeBtn.getAttribute('data-remove-like');
        likedIds = likedIds.filter((likedId) => likedId !== id);
        saveJson(STORAGE_KEYS.likes, likedIds);
        syncCardsAndBadges();
        renderDrawer();
      }
    });
  }

  // Initial sync of cards & badges on load
  syncCardsAndBadges();

  // 8b. Product Quick-View Lightbox Modal
  const lightbox = document.getElementById('product-lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImgWrap = document.querySelector('.lightbox-image-wrap');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCat = document.getElementById('lightbox-cat');
  const lightboxPrice = document.getElementById('lightbox-price');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxAddCart = document.getElementById('lightbox-add-cart');
  const lightboxOrderNow = document.getElementById('lightbox-order-now');
  let activeLightboxProduct = null;
  let lightboxCloseTimer = null;

  function openLightbox(card) {
    if (!lightbox || !card) return;
    const id = card.getAttribute('data-product-id');
    const product = catalogMap.get(id);
    if (!product) return;

    clearTimeout(lightboxCloseTimer);
    const descEl = card.querySelector('.product-desc');
    activeLightboxProduct = product;

    if (lightboxImg) {
      lightboxImg.src = product.image;
      lightboxImg.alt = product.name;
    }
    if (lightboxCat) lightboxCat.textContent = product.category;
    if (lightboxPrice) lightboxPrice.textContent = `₹${product.price}`;
    if (lightboxTitle) lightboxTitle.textContent = product.name;
    if (lightboxDesc) lightboxDesc.textContent = descEl ? descEl.textContent.trim() : '';

    lightbox.classList.remove('is-open', 'is-closing');
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    void lightbox.offsetWidth;
    lightbox.classList.add('is-open');
    syncBodyScrollLock();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    lightbox.classList.add('is-closing');
    lightbox.setAttribute('aria-hidden', 'true');
    activeLightboxProduct = null;

    if (prefersReducedMotion) {
      lightbox.classList.remove('is-closing');
      lightbox.hidden = true;
      syncBodyScrollLock();
      return;
    }

    clearTimeout(lightboxCloseTimer);
    lightboxCloseTimer = setTimeout(() => {
      lightbox.classList.remove('is-closing');
      lightbox.hidden = true;
      syncBodyScrollLock();
    }, 210);
  }

  if (lightboxImgWrap && lightboxImg && !prefersReducedMotion && supportsHover) {
    lightboxImgWrap.addEventListener('mousemove', (e) => {
      const rect = lightboxImgWrap.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      lightboxImg.style.setProperty('--lb-rx', `${(-py * 8).toFixed(2)}deg`);
      lightboxImg.style.setProperty('--lb-ry', `${(px * 8).toFixed(2)}deg`);
    });
    lightboxImgWrap.addEventListener('mouseleave', () => {
      lightboxImg.style.removeProperty('--lb-rx');
      lightboxImg.style.removeProperty('--lb-ry');
    });
  }

  productCards.forEach((card) => {
    const imgWrap = card.querySelector('.product-image-wrap');
    if (!imgWrap) return;
    imgWrap.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('.like-btn')) return;
      openLightbox(card);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  if (lightboxAddCart) {
    lightboxAddCart.addEventListener('click', () => {
      if (!activeLightboxProduct) return;
      const existing = cartItems.find((c) => c.id === activeLightboxProduct.id);
      if (existing) existing.qty += 1;
      else cartItems.push({ id: activeLightboxProduct.id, qty: 1 });
      saveJson(STORAGE_KEYS.cart, cartItems);
      syncCardsAndBadges();
      bumpBadges('.js-cart-count');
      showToast(`Added ${activeLightboxProduct.name} to cart`);
      spawnFloralBurst(lightboxAddCart);
      flyToCart(lightboxImg);
    });
  }

  if (lightboxOrderNow) {
    lightboxOrderNow.addEventListener('click', () => {
      if (!activeLightboxProduct) return;
      const prod = activeLightboxProduct;
      closeLightbox();
      focusOrderForm(prod.giftType, `Interested in: ${prod.name} (₹${prod.price})\n`);
    });
  }

  // 9. Product card "Order ->" & Cart -> Custom Order Form integration
  const giftSelect = document.getElementById('gift-type');
  const orderSection = document.getElementById('custom-order');
  const orderCard = document.querySelector('.order-card');
  const detailsField = document.getElementById('order-details');

  function focusOrderForm(giftType, detailsText) {
    if (giftSelect && giftType) {
      giftSelect.value = giftType;
    }
    if (detailsField && detailsText) {
      detailsField.value = detailsText;
    }
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (orderCard) {
      orderCard.classList.add('is-highlighted');
      setTimeout(() => orderCard.classList.remove('is-highlighted'), 1200);
    }
    if (detailsField) {
      setTimeout(() => detailsField.focus({ preventScroll: true }), 450);
    }
  }

  if (bagFillFormBtn) {
    bagFillFormBtn.addEventListener('click', () => {
      const summary = buildCartSummaryText();
      closeBagDrawer();
      const firstItem = cartItems.length > 0 ? catalogMap.get(cartItems[0].id) : null;
      const selectValue =
        cartItems.length > 1
          ? 'Custom Combo / Something else'
          : firstItem
          ? firstItem.giftType
          : 'Custom Combo / Something else';
      focusOrderForm(selectValue, `Cart Items:\n${summary}\n\nColours / Name / Occasion: `);
    });
  }

  document.querySelectorAll('[data-select-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedGift = btn.getAttribute('data-select-gift');
      const itemName = btn.getAttribute('data-item-name');
      const currentText = detailsField ? detailsField.value.trim() : '';
      const nextText =
        !currentText || currentText.startsWith('Interested in:')
          ? `Interested in: ${itemName}\n`
          : null;
      focusOrderForm(selectedGift, nextText);
    });
  });

  // 10. Custom order form submission -> Formatted WhatsApp message
  const orderForm = document.getElementById('custom-order-form');
  const errorBox = document.getElementById('form-error');
  const previewBox = document.getElementById('order-preview');
  const previewText = document.getElementById('preview-text');
  const openWhatsappLink = document.getElementById('open-whatsapp-link');
  const copyMessageBtn = document.getElementById('copy-message-btn');

  if (orderForm) {
    orderForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('customer-name').value.trim();
      const phone = document.getElementById('customer-phone').value.trim();
      const giftType = giftSelect ? giftSelect.value : 'Handmade keychain';
      const details = detailsField ? detailsField.value.trim() : '';

      if (!name || !details) {
        errorBox.textContent =
          'Please enter your name and order details so we can prepare your WhatsApp message.';
        errorBox.hidden = false;
        previewBox.hidden = true;
        if (!name) {
          document.getElementById('customer-name').focus();
        } else {
          detailsField.focus();
        }
        return;
      }

      errorBox.hidden = true;

      const messageLines = [
        'Hello Vallari Hastkala!',
        'I would like to place a custom order:',
        '',
        `Name: ${name}`,
        `Item: ${giftType}`,
      ];

      if (phone) {
        messageLines.push(`Phone: ${phone}`);
      }

      messageLines.push(`Details: ${details}`);

      const formattedMessage = messageLines.join('\n');
      const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        formattedMessage
      )}`;

      previewText.textContent = formattedMessage;
      openWhatsappLink.setAttribute('href', whatsappUrl);
      previewBox.hidden = false;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 11. Copy message helper
  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', async () => {
      const textToCopy = previewText.textContent;
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = copyMessageBtn.textContent;
        copyMessageBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyMessageBtn.textContent = originalText;
        }, 2000);
      } catch {
        copyMessageBtn.textContent = 'Copy manually above';
      }
    });
  }

  // 12. Customer Reviews & Write a Review
  const toggleReviewBtn = document.getElementById('toggle-review-form-btn');
  const closeReviewBtn = document.getElementById('close-review-form-btn');
  const cancelReviewBtn = document.getElementById('cancel-review-btn');
  const reviewFormCard = document.getElementById('review-form-card');
  const writeReviewForm = document.getElementById('write-review-form');
  const reviewAuthorInput = document.getElementById('review-author');
  const reviewItemSelect = document.getElementById('review-item');
  const reviewMessageInput = document.getElementById('review-message');
  const reviewErrorBox = document.getElementById('review-error');
  const reviewSuccessBox = document.getElementById('review-success-box');
  const reviewWhatsappShare = document.getElementById('review-whatsapp-share');
  const reviewsGrid = document.getElementById('reviews-grid');
  const reviewsAvgScore = document.getElementById('reviews-avg-score');
  const reviewsCountText = document.getElementById('reviews-count-text');
  const starButtons = Array.from(document.querySelectorAll('.star-pick-btn[data-star]'));
  const starCaption = document.getElementById('star-rating-caption');

  let savedReviews = loadJson(STORAGE_KEYS.reviews, []);
  if (!Array.isArray(savedReviews)) savedReviews = [];
  let selectedRating = 5;

  const ratingLabels = {
    1: '1 / 5 · Needs improvement',
    2: '2 / 5 · Fair',
    3: '3 / 5 · Good',
    4: '4 / 5 · Really liked it!',
    5: '5 / 5 · Loved it!',
  };

  function paintStars(activeCount, hoverCount = 0) {
    const highlightUpTo = hoverCount || activeCount;
    starButtons.forEach((btn) => {
      const val = Number(btn.getAttribute('data-star') || 0);
      btn.classList.toggle('is-active', val <= activeCount);
      btn.classList.toggle('is-hover', hoverCount > 0 && val <= hoverCount);
    });
    if (starCaption) {
      starCaption.textContent = ratingLabels[highlightUpTo] || `${highlightUpTo} / 5`;
    }
  }

  starButtons.forEach((btn) => {
    const val = Number(btn.getAttribute('data-star') || 5);
    btn.addEventListener('mouseenter', () => paintStars(selectedRating, val));
    btn.addEventListener('mouseleave', () => paintStars(selectedRating, 0));
    btn.addEventListener('click', () => {
      selectedRating = val;
      paintStars(selectedRating, 0);
      spawnFloralBurst(btn, '#D89A32');
    });
  });

  function openReviewComposer() {
    if (!reviewFormCard) return;
    reviewFormCard.hidden = false;
    if (toggleReviewBtn) toggleReviewBtn.textContent = 'Hide Review Form';
    reviewFormCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (reviewAuthorInput) {
      setTimeout(() => reviewAuthorInput.focus({ preventScroll: true }), 260);
    }
  }

  function closeReviewComposer() {
    if (!reviewFormCard) return;
    reviewFormCard.hidden = true;
    if (toggleReviewBtn) toggleReviewBtn.textContent = '✎ Write a Review';
    if (reviewErrorBox) reviewErrorBox.hidden = true;
  }

  if (toggleReviewBtn) {
    toggleReviewBtn.addEventListener('click', () => {
      if (reviewFormCard && reviewFormCard.hidden) {
        openReviewComposer();
      } else {
        closeReviewComposer();
      }
    });
  }
  if (closeReviewBtn) closeReviewBtn.addEventListener('click', closeReviewComposer);
  if (cancelReviewBtn) cancelReviewBtn.addEventListener('click', closeReviewComposer);

  function renderReviews() {
    if (!reviewsGrid) return;
    reviewsGrid.innerHTML = '';

    if (savedReviews.length === 0) {
      if (reviewsAvgScore) reviewsAvgScore.textContent = '5.0 ★';
      if (reviewsCountText) reviewsCountText.textContent = 'No reviews yet';

      const emptyCard = document.createElement('div');
      emptyCard.className = 'review-empty-card';

      const emptyTitle = document.createElement('p');
      emptyTitle.className = 'review-empty-title';
      emptyTitle.textContent = 'No reviews posted yet';

      const emptySub = document.createElement('p');
      emptySub.className = 'review-empty-sub';
      emptySub.textContent =
        'Ordered a keychain, hair clip, bouquet, or lamp from Vallari Hastkala? Share your thoughts with us!';

      const emptyBtn = document.createElement('button');
      emptyBtn.type = 'button';
      emptyBtn.className = 'btn btn-secondary';
      emptyBtn.textContent = 'Write the first review';
      emptyBtn.addEventListener('click', openReviewComposer);

      emptyCard.append(emptyTitle, emptySub, emptyBtn);
      reviewsGrid.appendChild(emptyCard);
      return;
    }

    const totalScore = savedReviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0);
    const avg = (totalScore / savedReviews.length).toFixed(1);
    if (reviewsAvgScore) reviewsAvgScore.textContent = `${avg} ★`;
    if (reviewsCountText) {
      reviewsCountText.textContent = `${savedReviews.length} customer ${
        savedReviews.length === 1 ? 'review' : 'reviews'
      }`;
    }

    savedReviews.forEach((rev) => {
      const card = document.createElement('article');
      card.className = 'review-card';

      const top = document.createElement('div');
      top.className = 'review-card-top';

      const starsEl = document.createElement('span');
      starsEl.className = 'review-stars';
      const starCount = Math.max(1, Math.min(5, Number(rev.rating) || 5));
      starsEl.setAttribute('aria-label', `${starCount} out of 5 stars`);
      starsEl.textContent = '★'.repeat(starCount) + '☆'.repeat(5 - starCount);

      const itemEl = document.createElement('span');
      itemEl.className = 'review-item-pill';
      itemEl.textContent = rev.item || 'Handmade Gift';

      top.append(starsEl, itemEl);

      const msgEl = document.createElement('p');
      msgEl.className = 'review-card-text';
      msgEl.textContent = `"${rev.message}"`;

      const footer = document.createElement('div');
      footer.className = 'review-card-footer';

      const metaLeft = document.createElement('div');
      const authorEl = document.createElement('span');
      authorEl.className = 'review-author-name';
      authorEl.textContent = rev.author || 'Customer';

      const dateEl = document.createElement('span');
      dateEl.className = 'review-date';
      dateEl.textContent = rev.date ? ` · ${rev.date}` : '';

      metaLeft.append(authorEl, dateEl);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'review-delete-btn';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => {
        savedReviews = savedReviews.filter((r) => r.id !== rev.id);
        saveJson(STORAGE_KEYS.reviews, savedReviews);
        renderReviews();
        showToast('Review removed');
      });

      footer.append(metaLeft, delBtn);
      card.append(top, msgEl, footer);
      reviewsGrid.appendChild(card);
    });
  }

  if (writeReviewForm) {
    writeReviewForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const author = reviewAuthorInput ? reviewAuthorInput.value.trim() : '';
      const item = reviewItemSelect ? reviewItemSelect.value : 'Handmade Gift';
      const message = reviewMessageInput ? reviewMessageInput.value.trim() : '';

      if (!author || !message) {
        if (reviewErrorBox) {
          reviewErrorBox.textContent = 'Please enter your name and write a short review before posting.';
          reviewErrorBox.hidden = false;
        }
        if (!author && reviewAuthorInput) reviewAuthorInput.focus();
        else if (reviewMessageInput) reviewMessageInput.focus();
        return;
      }

      if (reviewErrorBox) reviewErrorBox.hidden = true;

      const todayStr = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      const newReview = {
        id: `rev-${Date.now()}`,
        author,
        item,
        rating: selectedRating,
        message,
        date: todayStr,
      };

      savedReviews.unshift(newReview);
      saveJson(STORAGE_KEYS.reviews, savedReviews);
      renderReviews();
      scheduleScrollReveals();

      const submitBtn = writeReviewForm.querySelector('button[type="submit"]');
      spawnFloralBurst(submitBtn || toggleReviewBtn, '#D89A32');
      showToast('Thank you! Your review has been posted.');

      if (reviewWhatsappShare && reviewSuccessBox) {
        const waReviewMsg = `Hello Vallari Hastkala!\nHere is my ${selectedRating}/5 review for ${item}:\n"${message}"\n- ${author}`;
        reviewWhatsappShare.setAttribute(
          'href',
          `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waReviewMsg)}`
        );
        reviewSuccessBox.hidden = false;
      }

      writeReviewForm.reset();
      selectedRating = 5;
      paintStars(5, 0);
      closeReviewComposer();
    });
  }

  paintStars(selectedRating, 0);
  renderReviews();
});
