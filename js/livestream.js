/**
 * VBCI Livestream — YouTube API Integration & Live Stream Detection
 */
(function () {
  'use strict';

  // ---- Config ----
  const DEMO_STREAM_ID = 'jfKfPfyJRdk'; // Lo-fi beats for demo mode
  let isDemoLive = false;
  let cachedChannelId = null;
  let cachedApiKey = null;

  // ---- YouTube API: Auto-Fetch Past Sermons ----
  async function fetchYouTubeSermons() {
    const config = window.VBCI_CONFIG || {};
    const apiKey = config.YOUTUBE_API_KEY;
    const channelHandle = config.YOUTUBE_CHANNEL_HANDLE || '@VBCI-Denver';

    if (!apiKey) {
      renderFallbackSermons();
      updateLiveUI(false);
      return;
    }

    try {
      // Step 1: Get channel ID from handle
      const channelRes = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=id,contentDetails&forHandle=${channelHandle}&key=${apiKey}`
      );
      const channelData = await channelRes.json();

      if (!channelData.items || channelData.items.length === 0) {
        renderFallbackSermons();
        updateLiveUI(false);
        return;
      }

      cachedChannelId = channelData.items[0].id;
      cachedApiKey = apiKey;

      // Start live stream check since we now have the channel ID
      checkLiveStatus();

      const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;

      // Step 2: Get latest videos from uploads playlist
      const videosRes = await fetch(
        `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&playlistId=${uploadsPlaylistId}&maxResults=6&key=${apiKey}`
      );
      const videosData = await videosRes.json();

      if (!videosData.items || videosData.items.length === 0) {
        renderFallbackSermons();
        return;
      }

      renderYouTubeSermons(videosData.items);
    } catch (error) {
      console.warn('YouTube API error:', error);
      renderFallbackSermons();
      updateLiveUI(false);
    }
  }

  // ---- Render YouTube Sermons ----
  function renderYouTubeSermons(items) {
    const grid = document.getElementById('sermons-grid');
    if (!grid) return;

    grid.innerHTML = items.map(item => {
      const snippet = item.snippet;
      const videoId = snippet.resourceId?.videoId || item.contentDetails?.videoId;
      const title = snippet.title || 'Sermon';
      const thumbnail = snippet.thumbnails?.high?.url || snippet.thumbnails?.default?.url || '';
      const publishedAt = new Date(snippet.publishedAt);
      const dateStr = publishedAt.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      const channelTitle = snippet.channelTitle || 'VBCI Denver';

      return `
        <div class="glass-card sermon-card" onclick="window.open('https://www.youtube.com/watch?v=${videoId}', '_blank')">
          <div class="sermon-card__thumbnail">
            <img src="${thumbnail}" alt="${title}" loading="lazy">
            <div class="sermon-card__play">▶</div>
          </div>
          <div class="sermon-card__body">
            <h4 class="sermon-card__title">${title}</h4>
            <p class="sermon-card__meta">
              <span class="sermon-card__speaker">${channelTitle}</span> · ${dateStr}
            </p>
          </div>
        </div>`;
    }).join('');
  }

  // ---- Fallback (no API key) ----
  function renderFallbackSermons() {
    const grid = document.getElementById('sermons-grid');
    if (!grid) return;

    grid.innerHTML = `
      <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: var(--space-12);">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto var(--space-4); opacity: 0.5; display: block;"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <h4 style="margin-bottom: var(--space-2);">Past Sermons</h4>
        <p style="color: var(--gray-3); margin-bottom: var(--space-4);">
          Visit our YouTube channel to watch past sermons and worship sessions.
        </p>
        <a href="https://www.youtube.com/@VBCI-Denver" target="_blank" rel="noopener" class="btn btn-primary">
          Visit YouTube Channel →
        </a>
      </div>`;
  }

  // ---- Live Stream Detection ----
  async function checkLiveStatus() {
    if (cachedChannelId && cachedApiKey) {
      try {
        // Use the YouTube Search API directly. 
        // This is instant and perfectly accurate, but costs 100 quota units per request.
        const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${cachedChannelId}&eventType=live&type=video&key=${cachedApiKey}`;
        const searchRes = await fetch(searchUrl);
        const searchData = await searchRes.json();
        
        if (searchData.items && searchData.items.length > 0) {
          const liveVideo = searchData.items[0];
          updateLiveUI(true, liveVideo.id.videoId);
          return;
        }
        
        updateLiveUI(false);
      } catch (error) {
        console.warn('YouTube live stream check error:', error);
        updateLiveUI(false);
      }
    } else {
      updateLiveUI(isDemoLive);
    }
  }

  function updateLiveUI(isLive, videoId) {
    const offlineEl = document.getElementById('live-player-offline');
    const containerEl = document.getElementById('live-player-container');
    const iframeEl = document.getElementById('live-player-iframe');
    const navIndicator = document.getElementById('nav-live-indicator');

    const streamId = videoId || DEMO_STREAM_ID;
    const originUrl = encodeURIComponent(window.location.origin);

    if (isLive) {
      if (offlineEl) offlineEl.style.display = 'none';
      if (containerEl) {
        containerEl.style.display = 'block';
        if (iframeEl) {
          iframeEl.src = `https://www.youtube.com/embed/${streamId}?autoplay=1&mute=1&origin=${originUrl}&rel=0`;
        }
      }
      if (navIndicator) navIndicator.classList.add('visible');

      // Update events page mini-player
      const eventsIframe = document.getElementById('events-live-iframe');
      const eventBanner = document.getElementById('live-event-banner');
      if (eventsIframe) {
        eventsIframe.src = `https://www.youtube.com/embed/${streamId}?autoplay=0&origin=${originUrl}&rel=0`;
      }
      if (eventBanner) eventBanner.classList.add('visible');
    } else {
      if (offlineEl) offlineEl.style.display = 'flex';
      if (containerEl) containerEl.style.display = 'none';
      if (iframeEl) iframeEl.src = '';
      if (navIndicator) navIndicator.classList.remove('visible');

      const eventsIframe = document.getElementById('events-live-iframe');
      const eventBanner = document.getElementById('live-event-banner');
      if (eventsIframe) eventsIframe.src = '';
      if (eventBanner) eventBanner.classList.remove('visible');
    }
  }

  // ---- Demo Mode ----
  function toggleDemoLive() {
    isDemoLive = !isDemoLive;
    updateLiveUI(isDemoLive);

    if (isDemoLive) {
      window.showToast('Demo live stream activated. Scroll down to see the events section update too.', 'info');
    } else {
      window.showToast('Demo live stream ended.', 'info');
    }
  }

  // ---- Public API ----
  window.VBCILivestream = {
    toggleDemoLive,
    checkLiveStatus
  };

  // ---- Initialize ----
  document.addEventListener('DOMContentLoaded', () => {
    fetchYouTubeSermons();
    checkLiveStatus();
  });
})();
