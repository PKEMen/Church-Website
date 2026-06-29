/**
 * VBCI Donations — Square Web Payments SDK
 * Supports: Apple Pay, Google Pay, and Credit/Debit Card
 * Backend: Netlify function at /.netlify/functions/process-payment
 */
(function () {
  'use strict';

  // ── State ──────────────────────────────────────────────────────────────────
  let selectedAmount  = 100;
  let isRecurring     = false;

  // Square SDK objects (populated during init)
  let squarePayments      = null;
  let squarePaymentReq    = null;
  let squareCard          = null;
  let squareGooglePay     = null;
  let squareApplePay      = null;

  // ── Public API ─────────────────────────────────────────────────────────────
  window.VBCIDonations = { copyZelleEmail };

  // ── Initialize ─────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initAmountGrid();
    initRecurringToggle();
    initSquare();          // boots card + digital wallets
    initDonateButton();
    initConfirmationPage();
    initGiveTabs();
  });

  // ═══════════════════════════════════════════════════════════════════════════
  //  SQUARE INITIALIZATION
  // ═══════════════════════════════════════════════════════════════════════════

  async function initSquare() {
    if (!document.getElementById('card-container')) {
      return; // Skip initialization if the payment form isn't on the current page
    }

    const cfg = window.VBCI_CONFIG || {};
    const appId      = cfg.SQUARE_APP_ID;
    const locationId = cfg.SQUARE_LOCATION_ID;

    if (!appId || !locationId || appId.includes('YOUR_')) {
      showCardPlaceholder('Add your Square App ID and Location ID to js/config.js to enable payments.');
      return;
    }

    if (!window.Square) {
      showCardPlaceholder('Square SDK failed to load. Please refresh the page.');
      return;
    }

    try {
      squarePayments = window.Square.payments(appId, locationId);

      // Run card form + digital wallets in parallel
      await Promise.all([
        initCard(),
        initDigitalWallets(),
      ]);
    } catch (err) {
      console.error('Square init error:', err);
      showCardPlaceholder('Payment system could not load. Please try again or use Zelle.');
    }
  }

  // ── Card Form ──────────────────────────────────────────────────────────────
  async function initCard() {
    try {
      const card = await squarePayments.card({
        style: {
          '.input-container': {
            borderColor: 'rgba(124, 63, 191, 0.2)',
            borderRadius: '8px',
          },
          '.input-container.is-focus': { borderColor: '#7C3FBF' },
          '.input-container.is-error': { borderColor: '#DC2626' },
          '.message-text':  { color: '#555577' },
          '.message-icon':  { color: '#555577' },
        },
      });
      await card.attach('#card-container');
      squareCard = card;
    } catch (err) {
      console.error('Card form init error:', err);
      showCardPlaceholder('Card entry could not load. Please use Apple Pay, Google Pay, or Zelle.');
    }
  }

  // ── Digital Wallets: Apple Pay + Google Pay ────────────────────────────────
  async function initDigitalWallets() {
    // Build the shared payment request (amount updated dynamically later)
    squarePaymentReq = squarePayments.paymentRequest({
      countryCode: 'US',
      currencyCode: 'USD',
      requestBillingContact: false,
      requestShippingContact: false,
      total: {
        amount: selectedAmount.toFixed(2),
        label: 'VBCI Denver Donation',
      },
    });

    let hasWallet = false;

    // Google Pay
    try {
      const gp = await squarePayments.googlePay(squarePaymentReq);
      await gp.attach('#google-pay-button');
      squareGooglePay = gp;
      hasWallet = true;

      document.getElementById('google-pay-button')
        .addEventListener('click', () => handleWalletPayment(squareGooglePay, 'Google Pay'));
    } catch (err) {
      // Google Pay unavailable in this browser — container auto-hides via :empty CSS
      console.log('Google Pay unavailable:', err.message);
    }

    // Apple Pay (Safari + HTTPS only)
    try {
      const ap = await squarePayments.applePay(squarePaymentReq);
      await ap.attach('#apple-pay-button');
      squareApplePay = ap;
      hasWallet = true;

      document.getElementById('apple-pay-button')
        .addEventListener('click', () => handleWalletPayment(squareApplePay, 'Apple Pay'));
    } catch (err) {
      // Apple Pay unavailable — container auto-hides via :empty CSS
      console.log('Apple Pay unavailable:', err.message);
    }

    // If neither wallet is available, show message and hide divider
    if (!hasWallet) {
      const unavailableMsg = document.getElementById('wallet-unavailable');
      const divider        = document.getElementById('wallet-divider');
      const walletSection  = document.getElementById('wallet-section');
      if (unavailableMsg) unavailableMsg.style.display = 'block';
      if (divider)        divider.style.display = 'none';
      if (walletSection)  walletSection.style.display = 'none';
    }
  }

  // ── Handle Wallet Payment (Apple Pay / Google Pay) ─────────────────────────
  async function handleWalletPayment(wallet, walletName) {
    // Validate amount first
    const custom = document.getElementById('custom-amount');
    if (custom && custom.value) selectedAmount = parseFloat(custom.value) || 0;

    if (!selectedAmount || selectedAmount < 1) {
      window.showToast('Please select or enter a donation amount first.', 'warning');
      return;
    }

    // Update the payment request amount so the wallet sheet shows the right total
    if (squarePaymentReq) {
      squarePaymentReq.update({
        total: {
          amount: selectedAmount.toFixed(2),
          label: `VBCI Denver — ${getFundLabel()}`,
        },
      });
    }

    clearPaymentStatus();

    try {
      // tokenize() opens the native Apple/Google Pay payment sheet
      const result = await wallet.tokenize();

      if (result.status !== 'OK') {
        const msg = result.errors?.map(e => e.message).join(', ') || `${walletName} payment was cancelled.`;
        showPaymentStatus(msg, 'error');
        return;
      }

      await processPayment(result.token, walletName);

    } catch (err) {
      console.error(`${walletName} error:`, err);
      showPaymentStatus(`${walletName} payment was not completed. Please try again.`, 'error');
    }
  }

  // ── Donate Button (Card) ───────────────────────────────────────────────────
  function initDonateButton() {
    const btn = document.getElementById('donate-btn');
    if (!btn) return;
    updateDonateButton();

    btn.addEventListener('click', async () => {
      const custom = document.getElementById('custom-amount');
      if (custom && custom.value) selectedAmount = parseFloat(custom.value) || 0;

      if (!selectedAmount || selectedAmount < 1) {
        window.showToast('Please select or enter a donation amount.', 'warning');
        return;
      }

      // Fallback: no SDK loaded → open checkout link
      if (!squareCard) {
        const cfg = window.VBCI_CONFIG || {};
        if (cfg.SQUARE_CHECKOUT_URL) {
          window.open(cfg.SQUARE_CHECKOUT_URL, '_blank');
          setTimeout(() => { window.location.hash = 'give-thanks'; }, 3000);
        } else {
          window.showToast('Payment system not configured. Please use Zelle.', 'warning');
        }
        return;
      }

      btn.disabled = true;
      const orig = btn.textContent;
      btn.textContent = 'Processing…';
      clearPaymentStatus();

      try {
        const result = await squareCard.tokenize();

        if (result.status !== 'OK') {
          const msg = result.errors?.map(e => e.message).join(', ') || 'Card verification failed.';
          showPaymentStatus(msg, 'error');
          btn.disabled = false;
          btn.textContent = orig;
          return;
        }

        await processPayment(result.token, 'Card');

      } catch (err) {
        console.error('Card payment error:', err);
        showPaymentStatus(err.message || 'Payment failed. Please try again.', 'error');
        btn.disabled = false;
        btn.textContent = orig;
      }
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  SHARED PAYMENT PROCESSING (Card + Digital Wallets)
  // ═══════════════════════════════════════════════════════════════════════════

  async function processPayment(token, method) {
    const donorName  = (document.getElementById('donor-name')?.value  || '').trim();
    const donorEmail = (document.getElementById('donor-email')?.value || '').trim();

    // Save for confirmation page
    try {
      sessionStorage.setItem('vbci_gift_amount',    selectedAmount.toFixed(2));
      sessionStorage.setItem('vbci_gift_fund',      getFundLabel());
      sessionStorage.setItem('vbci_gift_recurring', isRecurring ? 'yes' : 'no');
      sessionStorage.setItem('vbci_gift_method',    method || 'Card');
    } catch (_) {}

    const config = window.VBCI_CONFIG || {};
    const response = await fetch('/.netlify/functions/process-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sourceId:   token,
        locationId: config.SQUARE_LOCATION_ID,
        amount:     selectedAmount.toFixed(2),
        currency:   'USD',
        note:       `VBCI Donation — ${getFundLabel()}${isRecurring ? ' (Recurring)' : ''} via ${method}`,
        donorName:  donorName  || undefined,
        donorEmail: donorEmail || undefined,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Payment could not be completed.');
    }

    // Success!
    window.showToast('Payment successful! Thank you for your generous gift. 🙏', 'success');
    setTimeout(() => {
      window.location.href = 'give-thanks.html';
    }, 1200);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  AMOUNT & FORM HELPERS
  // ═══════════════════════════════════════════════════════════════════════════

  function initAmountGrid() {
    const grid   = document.getElementById('amount-grid');
    const custom = document.getElementById('custom-amount');
    if (!grid) return;

    grid.querySelectorAll('.amount-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        grid.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedAmount = parseFloat(btn.dataset.amount);
        if (custom) custom.value = '';
        updateDonateButton();
        syncPaymentRequest();
      });
    });

    if (custom) {
      custom.addEventListener('input', () => {
        if (custom.value) {
          grid.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('selected'));
          selectedAmount = parseFloat(custom.value) || 0;
        }
        updateDonateButton();
        syncPaymentRequest();
      });
      custom.addEventListener('focus', () => {
        grid.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('selected'));
      });
    }
  }

  // Keep wallet payment sheets in sync with selected amount
  function syncPaymentRequest() {
    if (!squarePaymentReq || !selectedAmount) return;
    squarePaymentReq.update({
      total: {
        amount: selectedAmount.toFixed(2),
        label: `VBCI Denver — ${getFundLabel()}`,
      },
    });
  }

  function initRecurringToggle() {
    const toggle  = document.getElementById('recurring-toggle');
    const track   = document.getElementById('recurring-track');
    const options = document.getElementById('recurring-options');
    if (!toggle || !track) return;

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      isRecurring = !isRecurring;
      track.classList.toggle('active', isRecurring);
      if (options) options.style.display = isRecurring ? 'block' : 'none';
      updateDonateButton();
    });
  }

  function updateDonateButton() {
    const btn = document.getElementById('donate-btn');
    if (!btn) return;
    const amt = selectedAmount > 0 ? `$${selectedAmount.toFixed(2)}` : '';
    const rec = isRecurring ? '/mo' : '';
    btn.textContent = amt ? `Give ${amt}${rec} with Card` : 'Give with Card';
  }

  function getFundLabel() {
    const sel = document.getElementById('giving-fund');
    return sel?.options[sel.selectedIndex]?.text || 'General Giving';
  }

  // ── UI Helpers ──────────────────────────────────────────────────────────────
  function showCardPlaceholder(msg) {
    const el = document.getElementById('card-container');
    if (el) {
      el.innerHTML = `<div style="padding:var(--space-4);text-align:center;color:var(--gray-3);font-size:var(--text-sm);">
        <strong style="display:block;margin-bottom:4px;">Card form unavailable</strong>${msg}</div>`;
    }
  }

  function showPaymentStatus(msg, type) {
    const el = document.getElementById('payment-status-container');
    if (!el) return;
    el.textContent = msg;
    el.className   = 'payment-status' + (type === 'success' ? ' success' : '');
  }

  function clearPaymentStatus() {
    const el = document.getElementById('payment-status-container');
    if (el) { el.textContent = ''; el.className = 'payment-status'; }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  CONFIRMATION PAGE
  // ═══════════════════════════════════════════════════════════════════════════

  function initConfirmationPage() {
    const page = document.getElementById('page-give-thanks');
    if (!page) return;
    new MutationObserver(() => {
      if (page.classList.contains('active')) {
        populateConfirmation();
        spawnParticles();
      }
    }).observe(page, { attributes: true, attributeFilter: ['class'] });
  }

  function populateConfirmation() {
    try {
      const amount    = sessionStorage.getItem('vbci_gift_amount');
      const fund      = sessionStorage.getItem('vbci_gift_fund');
      const recurring = sessionStorage.getItem('vbci_gift_recurring');

      if (amount) {
        const display  = document.getElementById('confirmation-amount-display');
        const amountEl = document.getElementById('conf-amount-value');
        const fundEl   = document.getElementById('conf-fund-label');
        if (display)  display.style.display = 'flex';
        if (amountEl) amountEl.textContent  = `$${parseFloat(amount).toFixed(2)}${recurring === 'yes' ? '/mo' : ''}`;
        if (fundEl && fund) fundEl.textContent = fund;
      }
    } catch (_) {}
  }

  function spawnParticles() {
    const container = document.getElementById('confirmation-particles');
    if (!container) return;
    container.innerHTML = '';
    const symbols = ['+', '✦', '✧', '×', '◆', '◇'];
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('span');
      p.className   = 'conf-particle';
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      p.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random() * 4}s;
        animation-duration:${4 + Math.random() * 4}s;font-size:${0.8 + Math.random() * 1.2}rem;opacity:0;`;
      container.appendChild(p);
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  GIVE TABS (Square / Zelle)
  // ═══════════════════════════════════════════════════════════════════════════

  function initGiveTabs() {
    const tabs = document.querySelectorAll('.give-tab');
    if (!tabs.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        document.querySelectorAll('.give-panel').forEach(panel => { panel.style.display = 'none'; });
        const panel = document.getElementById(`panel-${target}`);
        if (panel) {
          panel.style.display = 'block';
          panel.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.classList.remove('visible');
            setTimeout(() => el.classList.add('visible'), 50);
          });
        }
      });
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  ZELLE
  // ═══════════════════════════════════════════════════════════════════════════

  function copyZelleEmail() {
    const email = 'vbcidenver@gmail.com';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        window.showToast?.('Email copied: ' + email, 'success');
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      window.showToast?.('Email copied: ' + email, 'success');
    }
  }

})();
