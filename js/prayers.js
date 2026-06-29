/**
 * VBCI Prayers — EmailJS Integration for Prayer Requests
 */
(function () {
  'use strict';

  let emailjsInitialized = false;

  // ---- Initialize EmailJS ----
  function initEmailJS() {
    const config = window.VBCI_CONFIG || {};
    if (config.EMAILJS_PUBLIC_KEY && typeof emailjs !== 'undefined') {
      emailjs.init(config.EMAILJS_PUBLIC_KEY);
      emailjsInitialized = true;
    }
  }

  // ---- Form Submission ----
  function initPrayerForm() {
    const form = document.getElementById('prayer-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('prayer-name')?.value || 'Anonymous';
      const category = document.getElementById('prayer-category')?.value || 'general';
      const request = document.getElementById('prayer-request')?.value?.trim();
      const isUrgent = document.getElementById('prayer-urgent')?.checked || false;

      // Validation
      if (!request) {
        window.showToast('Please enter your prayer request.', 'warning');
        document.getElementById('prayer-request')?.focus();
        return;
      }

      if (request.length < 10) {
        window.showToast('Please provide a bit more detail in your prayer request.', 'warning');
        return;
      }

      // Show loading state
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      const config = window.VBCI_CONFIG || {};

      if (emailjsInitialized && config.EMAILJS_SERVICE_ID && config.EMAILJS_TEMPLATE_ID) {
        // Send via EmailJS
        emailjs.sendForm(config.EMAILJS_SERVICE_ID, config.EMAILJS_TEMPLATE_ID, form)
          .then(() => {
            onSubmitSuccess(name);
            form.reset();
          })
          .catch((error) => {
            console.error('EmailJS error:', error);
            window.showToast('Failed to send prayer request. Please try again.', 'error');
          })
          .finally(() => {
            resetSubmitBtn(submitBtn);
          });
      } else {
        // Fallback: mailto link if EmailJS not configured
        const urgentText = isUrgent ? ' [URGENT]' : '';
        const subject = encodeURIComponent(`Prayer Request${urgentText}: ${category} — ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nCategory: ${category}\nUrgent: ${isUrgent ? 'Yes' : 'No'}\n\nPrayer Request:\n${request}`
        );
        const email = config.PRAYER_EMAIL || 'vbcidenver@gmail.com';

        window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_self');

        setTimeout(() => {
          onSubmitSuccess(name);
          form.reset();
          resetSubmitBtn(submitBtn);
        }, 1000);
      }
    });
  }

  function resetSubmitBtn(btn) {
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Submit Prayer Request';
    }
  }

  function onSubmitSuccess(name) {
    showConfirmation();
    window.showToast(`Prayer request received. We're praying for you, ${name}.`, 'success');
  }

  // ---- Toggle Form / Confirmation ----
  function showConfirmation() {
    const formContainer = document.getElementById('prayer-form-container');
    const confirmation = document.getElementById('prayer-confirmation');
    if (formContainer) formContainer.style.display = 'none';
    if (confirmation) confirmation.classList.add('visible');
  }

  function showForm() {
    const formContainer = document.getElementById('prayer-form-container');
    const confirmation = document.getElementById('prayer-confirmation');
    if (formContainer) formContainer.style.display = 'block';
    if (confirmation) confirmation.classList.remove('visible');
  }

  // ---- Public API ----
  window.VBCIPrayers = {
    showForm,
    showConfirmation
  };

  // ---- Initialize ----
  document.addEventListener('DOMContentLoaded', () => {
    initEmailJS();
    initPrayerForm();
  });
})();
