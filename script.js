/* =========================================================
   Vallari Hastkala — Site Configuration & Interactivity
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

  // 2. Product card "Order this ->" quick-select buttons
  const giftSelect = document.getElementById('gift-type');
  const orderSection = document.getElementById('custom-order');
  const detailsField = document.getElementById('order-details');

  document.querySelectorAll('[data-select-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedGift = btn.getAttribute('data-select-gift');
      if (giftSelect && selectedGift) {
        giftSelect.value = selectedGift;
      }
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (detailsField) {
        setTimeout(() => detailsField.focus({ preventScroll: true }), 450);
      }
    });
  });

  // 3. Custom order form submission -> Formatted WhatsApp message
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

  // 4. Copy message helper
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
