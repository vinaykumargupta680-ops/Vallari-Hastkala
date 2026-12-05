/* =========================================================
   Vallari Hastkala — Site Configuration & Motion Interactions
   =========================================================
   Apna WhatsApp number aur Instagram handle yahan update karein:
   (Country code ke saath bina + ke, jaise "919876543210")
   ========================================================= */
const SITE_CONFIG = {
  whatsappNumber: '919876543210',
  instagramUrl: 'https://instagram.com/vallarihastkala',
  defaultGreeting:
    'Hi Vallari Hastkala, I would like to enquire about a custom handmade order.',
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

  // 3. Scroll-Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -45px 0px', threshold: 0.08 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Mobile Side Navigation Drawer Toggle
  const sideNav = document.getElementById('side-nav');
  const toggleBtn = document.getElementById('sidebar-toggle');
  const closeBtn = document.getElementById('sidebar-close');
  const backdrop = document.getElementById('sidebar-backdrop');

  function openSidebar() {
    if (!sideNav) return;
    sideNav.classList.add('is-open');
    if (backdrop) backdrop.hidden = false;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    if (!sideNav) return;
    sideNav.classList.remove('is-open');
    if (backdrop) backdrop.hidden = true;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }

  if (toggleBtn) toggleBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  // Close drawer when clicking any navigation link on mobile
  document.querySelectorAll('.side-link, .side-cta-btn').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) closeSidebar();
    });
  });

  // 5. Category Filtering with Smooth Motion (synced between Side Nav + Category Filter Tabs)
  const categoryButtons = document.querySelectorAll('[data-filter-category]');
  const categoryGroups = document.querySelectorAll('.category-group[data-category]');
  const productsSection = document.getElementById('products');

  function setCategoryFilter(category, shouldScroll = false) {
    categoryButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter-category') === category;
      btn.classList.toggle('is-active', isMatch);
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      }
    });

    categoryGroups.forEach((group) => {
      const groupCat = group.getAttribute('data-category');
      const visible = category === 'all' || groupCat === category;
      group.classList.toggle('is-hidden', !visible);

      if (visible) {
        group.classList.remove('is-switching');
        // Force reflow to replay category switch motion cleanly
        void group.offsetWidth;
        group.classList.add('is-switching');
        group.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      }
    });

    if (shouldScroll && productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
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

  // 6. Scroll-Spy for Side Navigation Section Links
  const sectionLinks = document.querySelectorAll('.side-link[data-section-link]');
  const trackedSections = ['top', 'products', 'how-ordering-works', 'custom-order']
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

  // 7. Product card "Order this ->" quick-select buttons + highlight pulse
  const giftSelect = document.getElementById('gift-type');
  const orderSection = document.getElementById('custom-order');
  const orderCard = document.querySelector('.order-card');
  const detailsField = document.getElementById('order-details');

  document.querySelectorAll('[data-select-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedGift = btn.getAttribute('data-select-gift');
      const itemName = btn.getAttribute('data-item-name');

      if (giftSelect && selectedGift) {
        giftSelect.value = selectedGift;
      }
      if (detailsField && itemName) {
        const currentText = detailsField.value.trim();
        if (!currentText || currentText.startsWith('Interested in:')) {
          detailsField.value = `Interested in: ${itemName}\n`;
        }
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
    });
  });

  // 8. Custom order form submission -> Formatted WhatsApp message
  const orderForm = document.getElementById('custom-order-form');
  const errorBox = document.getElementById('form-error');
  const previewBox = document.getElementById('order-preview');
  const previewText = document.getElementById('preview-text');
  const openWhatsappLink = document.getElementById('open-whatsapp-link');
  const copyMessageBtn = document.getElementById('copy-message-btn');

  if (!orderForm) return;

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const giftType = giftSelect ? giftSelect.value : 'Handmade keychain';
    const details = detailsField ? detailsField.value.trim() : '';

    if (!name || !details) {
      errorBox.textContent =
        'Kripya apna naam aur order details zaroor bharein taaki hum aapka message taiyar kar sakein.';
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
      'Namaste Vallari Hastkala!',
      'Main ek custom order dena chahta/chahti hoon:',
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

  // 9. Copy message helper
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
});
