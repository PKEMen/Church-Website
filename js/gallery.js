/**
 * VBCI Gallery — Preview Mosaic, Pixiset CTA, and Instagram Feed
 * Shows a preview of church photos + pulls recent posts from Instagram.
 */
(function () {
  'use strict';

  // Preview photos from assets (a curated selection)
  const previewPhotos = [
    { src: 'assets/images/DSC07014.jpg', alt: 'Sunday Worship', size: 'tall' },
    { src: 'assets/images/IMG_6101.JPEG', alt: 'Church Family', size: 'normal' },
    { src: 'assets/images/IMG_6106.JPEG', alt: 'Fellowship', size: 'normal' },
    { src: 'assets/images/IMG_5972.JPEG', alt: 'Praise & Worship', size: 'wide' },
    { src: 'assets/images/DSC07023.jpg', alt: 'Community', size: 'normal' },
    { src: 'assets/images/IMG_6124.JPEG', alt: 'Service Moments', size: 'normal' },
    { src: 'assets/images/IMG_6233.JPEG', alt: 'Church Life', size: 'tall' },
    { src: 'assets/images/DSC07016.jpg', alt: 'Worship Night', size: 'normal' },
    { src: 'assets/images/IMG_6241.JPEG', alt: 'Choir Ministry', size: 'normal' },
    { src: 'assets/images/IMG_6253.JPEG', alt: 'Youth Ministry', size: 'wide' },
    { src: 'assets/images/DSC07025.jpg', alt: 'Prayer Time', size: 'normal' },
    { src: 'assets/images/IMG_6268.JPEG', alt: 'Church Events', size: 'normal' },
  ];

  // ---- Instagram Configuration ----
  const INSTAGRAM_HANDLE = 'vbci_christtherock';
  const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

  // Instagram post URLs to embed (update these with your latest posts!)
  // To get a post URL: Open Instagram → click on a post → copy the URL
  const INSTAGRAM_POSTS = [
    'https://www.instagram.com/p/C8example1/',
    'https://www.instagram.com/p/C8example2/',
    'https://www.instagram.com/p/C8example3/',
    'https://www.instagram.com/p/C8example4/',
    'https://www.instagram.com/p/C8example5/',
    'https://www.instagram.com/p/C8example6/',
  ];

  // External gallery URL (Adobe Lightroom Shared Album)
  const PIXISET_URL = 'https://adobe.ly/4b0PGly';

  // ---- Render Local Photo Preview ----
  function renderGalleryPreview() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = previewPhotos.map(photo => {
      let sizeClass = '';
      if (photo.size === 'tall') sizeClass = 'gallery-preview__item--tall';
      if (photo.size === 'wide') sizeClass = 'gallery-preview__item--wide';

      return `
        <div class="gallery-preview__item ${sizeClass}">
          <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
          <div class="gallery-preview__overlay">
            <span class="gallery-preview__caption">${photo.alt}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // ---- Render Instagram Feed ----
  function renderInstagramFeed() {
    const grid = document.getElementById('instagram-grid');
    if (!grid) return;

    // Method 1: Try using Instagram oEmbed API to embed real posts
    // Each post URL is fetched via oEmbed and rendered as a native Instagram embed
    const hasRealPosts = INSTAGRAM_POSTS.some(url => !url.includes('example'));

    if (hasRealPosts) {
      // Render real Instagram embeds
      grid.innerHTML = INSTAGRAM_POSTS
        .filter(url => !url.includes('example'))
        .map(url => `
          <div class="instagram-embed-wrapper">
            <blockquote class="instagram-media"
              data-instgrm-captioned
              data-instgrm-permalink="${url}"
              data-instgrm-version="14"
              style="background: var(--dark-3); border: 1px solid var(--glass-border); border-radius: var(--radius-xl); max-width: 400px; width: 100%;">
            </blockquote>
          </div>
        `).join('');

      // Load Instagram embed.js to process the blockquotes
      loadInstagramEmbed();
    } else {
      // Method 2: Fallback — show a beautiful grid using local assets as Instagram-style cards
      // with the Instagram branding, since real post URLs haven't been configured yet
      renderInstagramStyleGrid(grid);
    }
  }

  // ---- Instagram-style grid using local photos as fallback ----
  function renderInstagramStyleGrid(grid) {
    const igPhotos = [
      { src: 'assets/images/IMG_7276.JPEG', caption: 'Sunday service moments' },
      { src: 'assets/images/IMG_6522.JPEG', caption: 'Worship night' },
      { src: 'assets/images/IMG_6576.JPEG', caption: 'Fellowship and love' },
      { src: 'assets/images/IMG_7422.JPEG', caption: 'Church family' },
      { src: 'assets/images/IMG_6731.JPEG', caption: 'Prayer and praise' },
      { src: 'assets/images/IMG_6841.JPEG', caption: 'Youth gathering' },
      { src: 'assets/images/DSC07109.JPEG', caption: 'Blessed moments' },
      { src: 'assets/images/IMG_7438.JPEG', caption: 'Community service' },
      { src: 'assets/images/IMG_6846.JPEG', caption: 'Choir ministry' },
    ];

    grid.innerHTML = igPhotos.map(photo => `
      <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener" class="instagram-card">
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
        <div class="instagram-card__overlay">
          <span class="instagram-card__icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></span>
          <p class="instagram-card__caption">${photo.caption}</p>
        </div>
      </a>
    `).join('');
  }

  // ---- Load Instagram embed.js dynamically ----
  function loadInstagramEmbed() {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    };
    document.body.appendChild(script);
  }

  // ---- Public API ----
  window.VBCIGallery = {
    openExternal() {
      window.open(PIXISET_URL, '_blank', 'noopener');
    },
    refreshInstagram() {
      renderInstagramFeed();
    }
  };

  // ---- Initialize ----
  document.addEventListener('DOMContentLoaded', () => {
    renderGalleryPreview();
    renderInstagramFeed();
  });
})();
