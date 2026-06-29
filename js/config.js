/**
 * VBCI Configuration
 * ==================
 * Fill in your API keys and settings below.
 * All service integrations read from this single file.
 */
window.VBCI_CONFIG = {

  // ─── YouTube Data API v3 ───────────────────────────────────
  // Used to auto-fetch past sermons from your channel.
  // 1. Go to https://console.cloud.google.com
  // 2. Create a project → Enable "YouTube Data API v3"
  // 3. Create an API key (restrict to your domain in production)
  YOUTUBE_API_KEY: 'AIzaSyBdIvvjN1c3e76YzBWrCPft48HJk_NFp_s',
  YOUTUBE_CHANNEL_HANDLE: '@VBCI-Denver',

  // ─── Square Web Payments SDK ────────────────────────────────
  // Application ID and Location ID are safe to put here (frontend-visible).
  // ⚠️  NEVER put your Access Token here — it lives in Netlify env vars only.
  SQUARE_APP_ID: 'sq0idp-cVSeabGhg0QVDKUjKlsyBg',
  SQUARE_LOCATION_ID: 'LP8QGVGBS9D5F',

  // ─── EmailJS (Prayer Requests) ─────────────────────────────
  // Used to send prayer requests to your church email.
  // 1. Sign up at https://www.emailjs.com
  // 2. Add Gmail as an Email Service → note the Service ID
  // 3. Create a template with variables:
  //    {{from_name}}, {{category}}, {{message}}, {{is_urgent}}
  // 4. Copy your Public Key from Account → API Keys
  EMAILJS_PUBLIC_KEY: 'giBjRJl61POX3VIkF',
  EMAILJS_SERVICE_ID: 'service_h9k5foe',
  EMAILJS_TEMPLATE_ID: 'template_ef7hw2s',

  // ─── Church Info ───────────────────────────────────────────
  PRAYER_EMAIL: 'vbcidenver@gmail.com',
};
