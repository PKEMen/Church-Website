/**
 * VBCI Monthly Theme — Image-Based Theme Showcase
 */
(function () {
  'use strict';

  // ---- Theme Data (Image-Based) ----
  // Update image paths when you add new monthly theme images.
  const themes = [
    {
      month: 'June 2026',
      title: 'Raising the Foundations of Many Generations',
      image: 'assets/images/monthly-theme-june-2026.jpg',
      scripture: 'And they that shall be of thee shall build the old waste places: thou shalt raise up the foundations of many generations; and thou shalt be called, The repairer of the breach, The restorer of paths to dwell in.',
      scriptureRef: 'Isaiah 58:12',
      weeks: [
        {
          week: 'Week 1',
          title: 'Foundations That Last',
          text: 'God calls each of us to raise up foundations — not just buildings, but families, communities, and faith-filled legacies. This week we explore what it means to lay a foundation that will outlast our own generation and bless those who come after us.',
          scripture: 'Isaiah 58:12 — "Thou shalt raise up the foundations of many generations."'
        },
        {
          week: 'Week 2',
          title: 'Building on Waste Places',
          text: 'Wherever there has been devastation, God calls His people to rebuild. This week, we learn that we are called to restore what has been broken — in our own lives, in our families, and in our communities — to the glory of God.',
          scripture: 'Isaiah 58:12 — "Thou shalt build the old waste places."'
        },
        {
          week: 'Week 3',
          title: 'Repairing the Breach',
          text: 'The world is full of broken places — broken families, broken communities, broken hearts. God has called us to be repairers of the breach. This week we step into the gaps with love, faith, and the power of the Holy Spirit.',
          scripture: 'Genesis 18:19 — "For I have known him, in order that he may command his children and his household after him."'
        },
        {
          week: 'Week 4',
          title: 'A Legacy of Faithfulness',
          text: 'As we close this month, we commit to being a generation that faithfully raises up what God has entrusted to us. Our obedience today shapes the destiny of those who come after us. We build for His glory and their blessing.',
          scripture: 'Psalm 78:4 — "We will not hide them from their children, telling to the generation to come the praises of the Lord."'
        }
      ]
    },
    {
      month: 'May 2026',
      title: 'Our Month of Faith',
      image: 'assets/images/monthly-theme-may-2026.jpg',
      scripture: 'Verily, verily, I say unto you, He that believeth on me, the works that I do shall he do also; and greater works than these shall he do; because I go unto my Father.',
      scriptureRef: 'John 14:12 (1 John 5:4; Mark 10:27)',
      weeks: []
    },
    {
      month: 'April 2026',
      title: 'Our Redemptive Heritage',
      image: 'assets/images/monthly-theme-april-2026.jpg',
      scripture: 'Blotting out the handwriting of ordinances that was against us, which was contrary to us, and took it out of the way, nailing it to his cross.',
      scriptureRef: 'Colossians 2:14 KJV (Romans 5:10-11; Revelation 5; Isaiah 57:17; Jeremiah 33:3; Psalm 16:6; Ephesians 1:7-10)',
      weeks: []
    },
    {
      month: 'March 2026',
      title: 'Power to Get Wealth',
      image: 'assets/images/monthly-theme-march-2026.jpg',
      scripture: '"Thus saith the LORD, thy Redeemer, the Holy One of Israel; I am the LORD thy God which teacheth thee to profit, which leadeth thee by the way that thou shouldest go."',
      scriptureRef: 'Isaiah 48:17 KJV (Genesis 26:12-13; Deuteronomy 8:18)',
      weeks: []
    },
    {
      month: 'February 2026',
      title: 'Evangelism & Soul Winning',
      image: 'assets/images/monthly-theme-feb-2026.jpg',
      scripture: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
      scriptureRef: 'John 3:16',
      weeks: []
    },
    {
      month: 'January 2026',
      title: 'Total Salvation',
      image: 'assets/images/monthly-theme-jan-2026.jpg',
      scripture: 'That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.',
      scriptureRef: 'Romans 10:9-10 (Luke 15:4-10; 3 John 1:2)',
      weeks: []
    }
  ];

  function getCurrentTheme() {
    return themes[0];
  }

  // ---- Render Theme Image ----
  function renderThemeShowcase() {
    const theme = getCurrentTheme();
    const imageEl = document.getElementById('theme-image');

    if (imageEl) {
      imageEl.src = theme.image;
      imageEl.alt = `${theme.month} Monthly Theme: ${theme.title}`;

      // Handle missing image gracefully
      imageEl.onerror = function() {
        // If image not found, show a styled fallback
        const showcase = document.getElementById('theme-showcase');
        if (showcase) {
          showcase.innerHTML = `
            <div style="padding: var(--space-16) var(--space-8); text-align: center; background: linear-gradient(135deg, rgba(107, 33, 168, 0.25), rgba(42, 8, 69, 0.35));">
              <p style="font-family: var(--font-heading); font-size: var(--text-xs); color: var(--gold-400); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-4);">${theme.month} \u2014 Monthly Theme</p>
              <h2 style="font-size: var(--text-5xl); margin-bottom: var(--space-4);">${theme.title}</h2>
              <p style="font-family: var(--font-accent); font-style: italic; color: var(--gold-300); max-width: 600px; margin: 0 auto var(--space-2); line-height: 1.8;">${theme.scripture}</p>
              <p style="font-size: var(--text-sm); color: var(--gray-3);">\u2014 ${theme.scriptureRef}</p>
            </div>`;
        }
      };
    }
  }

  // ---- Render Weekly Focus Grid ----
  function renderWeeksGrid() {
    const grid = document.getElementById('theme-weeks-grid');
    if (!grid) return;

    const theme = getCurrentTheme();
    if (!theme.weeks || theme.weeks.length === 0) {
      grid.innerHTML = `
        <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: var(--space-8);">
          <h4 style="margin-bottom: var(--space-2);">Weekly Focus Coming Soon</h4>
          <p style="color: var(--gray-3);">Check back as we release weekly devotionals.</p>
        </div>`;
      return;
    }

    const today = new Date();
    const currentWeekOfMonth = Math.ceil(today.getDate() / 7);

    grid.innerHTML = theme.weeks.map((week, index) => {
      const isCurrent = index + 1 === currentWeekOfMonth;
      const isPast = index + 1 < currentWeekOfMonth;
      const statusBadge = isCurrent
        ? '<span class="badge badge--live" style="margin-left: var(--space-2);"><span class="badge__dot"></span> This Week</span>'
        : isPast
          ? '<span class="badge badge--success" style="margin-left: var(--space-2);">Completed</span>'
          : '';

      return `
        <div class="glass-card theme-week-card ${isCurrent ? 'glass-card--gold' : ''}">
          <p class="theme-week-card__week">${week.week} ${statusBadge}</p>
          <h4 class="theme-week-card__title">${week.title}</h4>
          <p class="theme-week-card__text">${week.text}</p>
          <p class="theme-week-card__scripture">${week.scripture}</p>
        </div>`;
    }).join('');
  }

  // ---- Render Past Themes ----
  function renderPastThemes() {
    const grid = document.getElementById('past-themes-grid');
    if (!grid) return;

    const pastThemes = themes.slice(1);

    grid.innerHTML = pastThemes.map(theme => {
      return `
      <div class="glass-card past-theme-card">
        ${theme.image ? `<img src="${theme.image}" alt="${theme.month} Theme" style="width: 100%; max-width: 200px; height: auto; border-radius: var(--radius-lg); margin: 0 auto var(--space-3); display: block;">` : ''}
        <p class="past-theme-card__month">${theme.month}</p>
        <h4 class="past-theme-card__title">${theme.title}</h4>
        <p style="font-size: var(--text-xs); color: var(--gray-2); margin-top: var(--space-2); font-style: italic;">${theme.scripture}</p>
      </div>`;
    }).join('');
  }

  // ---- Initialize ----
  document.addEventListener('DOMContentLoaded', () => {
    renderThemeShowcase();
    renderPastThemes();
  });
})();
