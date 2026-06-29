/**
 * VBCI Inspiration — Verse of the Day, Devotionals, Past Verses
 */
(function () {
  'use strict';

  // ---- Verses Database ----
  const verses = [
    { text: '"For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, plans to give you hope and a future."', ref: 'Jeremiah 29:11 (NIV)' },
    { text: '"I can do all this through him who gives me strength."', ref: 'Philippians 4:13 (NIV)' },
    { text: '"Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight."', ref: 'Proverbs 3:5-6 (NIV)' },
    { text: '"Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go."', ref: 'Joshua 1:9 (NIV)' },
    { text: '"The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul."', ref: 'Psalm 23:1-3 (NIV)' },
    { text: '"But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint."', ref: 'Isaiah 40:31 (NIV)' },
    { text: '"And we know that in all things God works for the good of those who love him, who have been called according to his purpose."', ref: 'Romans 8:28 (NIV)' },
    { text: '"The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace."', ref: 'Numbers 6:24-26 (NIV)' },
    { text: '"Cast all your anxiety on him because he cares for you."', ref: '1 Peter 5:7 (NIV)' },
    { text: '"But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control."', ref: 'Galatians 5:22-23 (NIV)' },
    { text: '"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God."', ref: 'Philippians 4:6 (NIV)' },
    { text: '"The name of the Lord is a fortified tower; the righteous run to it and are safe."', ref: 'Proverbs 18:10 (NIV)' },
    { text: '"For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."', ref: 'John 3:16 (NIV)' },
    { text: '"No weapon forged against you will prevail, and you will refute every tongue that accuses you."', ref: 'Isaiah 54:17 (NIV)' },
    { text: '"The Lord is close to the brokenhearted and saves those who are crushed in spirit."', ref: 'Psalm 34:18 (NIV)' },
    { text: '"If God is for us, who can be against us?"', ref: 'Romans 8:31 (NIV)' },
    { text: '"Come to me, all you who are weary and burdened, and I will give you rest."', ref: 'Matthew 11:28 (NIV)' },
    { text: '"But thanks be to God! He gives us the victory through our Lord Jesus Christ."', ref: '1 Corinthians 15:57 (NIV)' },
    { text: '"Delight yourself in the Lord, and he will give you the desires of your heart."', ref: 'Psalm 37:4 (NIV)' },
    { text: '"The joy of the Lord is your strength."', ref: 'Nehemiah 8:10 (NIV)' },
    { text: '"Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!"', ref: '2 Corinthians 5:17 (NIV)' },
    { text: '"He heals the brokenhearted and binds up their wounds."', ref: 'Psalm 147:3 (NIV)' },
    { text: '"Wait for the Lord; be strong and take heart and wait for the Lord."', ref: 'Psalm 27:14 (NIV)' },
    { text: '"But seek first his kingdom and his righteousness, and all these things will be given to you as well."', ref: 'Matthew 6:33 (NIV)' },
    { text: '"God is our refuge and strength, an ever-present help in trouble."', ref: 'Psalm 46:1 (NIV)' },
    { text: '"The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing."', ref: 'Zephaniah 3:17 (NIV)' },
    { text: '"For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord."', ref: 'Romans 8:38-39 (NIV)' },
    { text: '"The steadfast love of the Lord never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness."', ref: 'Lamentations 3:22-23 (ESV)' },
    { text: '"Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid."', ref: 'John 14:27 (NIV)' },
    { text: '"I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world."', ref: 'John 16:33 (NIV)' },
    { text: '"And they that shall be of thee shall build the old waste places: thou shalt raise up the foundations of many generations."', ref: 'Isaiah 58:12 (KJV)' }
  ];

  // ---- Devotionals ----
  const devotionals = [
    {
      title: 'Walking in Victory',
      text: 'Victory in Christ is not merely a destination \u2014 it is a daily walk. Every morning we rise with the power of the Holy Spirit within us, equipped to face challenges that once seemed insurmountable. When David stood before Goliath, it was not his own strength that carried him, but the unshakeable confidence in a God who had already won the battle. Today, remember that the same God who parted the Red Sea, who shut the mouths of lions, who raised the dead \u2014 that same God walks with you. Your victory is not in the absence of struggle, but in the presence of an Almighty God who fights for you.'
    },
    {
      title: 'Rooted in Faith',
      text: 'A tree with deep roots can withstand the fiercest storms. In the same way, when our faith is deeply rooted in Christ, no trial or tribulation can uproot us. The Psalmist writes that the blessed person is "like a tree planted by streams of water, which yields its fruit in season and whose leaf does not wither." Take time today to nourish your roots through prayer, worship, and meditation on God\'s Word. The storms of life will come, but your foundation in Christ is unshakeable.'
    },
    {
      title: 'The Power of Prayer',
      text: 'Prayer is not merely a ritual; it is the lifeline that connects us to the heart of God. When we pray, we are invited into a sacred conversation with the Creator of the universe. He bends His ear to hear our whispers, catches every tear, and responds with love beyond measure. James reminds us that "the prayer of a righteous person is powerful and effective." Today, bring your burdens, your joys, your hopes, and your fears to the throne of grace. God is listening, and He is ready to move on your behalf.'
    },
    {
      title: 'Grace Upon Grace',
      text: 'We often try to earn God\'s favor through our actions, forgetting that His grace is a gift freely given. "For it is by grace you have been saved, through faith \u2014 and this is not from yourselves, it is the gift of God." Today, rest in the knowledge that nothing you have done or will do can make God love you any more or any less. His grace is sufficient. His love is unconditional. Receive it, walk in it, and let it overflow to others.'
    },
    {
      title: 'Bold and Courageous',
      text: 'God\'s call upon your life often requires courage that goes beyond human capability. Moses was afraid to speak, David was too young to fight, Peter was too impulsive to lead \u2014 yet God chose each of them for greatness. When God calls you, He also equips you. He does not send you into battle without armor, into the sea without a boat, or into the wilderness without a map. Be bold today. Step out in faith, knowing that the One who called you is faithful to complete the work He has started in you.'
    },
    {
      title: 'A Heart of Worship',
      text: 'Worship is not confined to a Sunday service or a song \u2014 it is a lifestyle. Every breath we take, every moment we live can be an act of worship when we surrender our hearts fully to God. The Apostle Paul urged us to "offer your bodies as a living sacrifice, holy and pleasing to God \u2014 this is your true and proper worship." Today, let everything you do \u2014 from your work to your conversations to your thoughts \u2014 be an offering of praise to the One who is worthy of it all.'
    },
    {
      title: 'United in Love',
      text: 'The body of Christ is strongest when it is unified. Jesus prayed that His followers would be one, "so that the world may believe." Our love for one another is the greatest testimony to the world of God\'s transformative power. Today, reach out to a fellow believer. Encourage someone who is struggling. Celebrate with someone who is rejoicing. In doing so, we reflect the very heart of God and demonstrate the power of community anchored in Christ.'
    }
  ];

  let currentVerseIndex = -1;

  // ---- Get Today's Verse (deterministic based on date) ----
  function getTodaysVerseIndex() {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    return seed % verses.length;
  }

  // ---- Get Today's Devotional ----
  function getTodaysDevotional() {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    return devotionals[seed % devotionals.length];
  }

  // ---- Display Verse ----
  function displayVerse(index) {
    currentVerseIndex = index;
    const verse = verses[index];

    document.querySelectorAll('#verse-text').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      setTimeout(() => {
        el.textContent = verse.text;
        el.style.transition = 'all 0.5s ease-out';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 300);
    });

    document.querySelectorAll('#verse-ref').forEach(el => {
      setTimeout(() => {
        el.textContent = '\u2014 ' + verse.ref;
      }, 300);
    });
  }

  // ---- Display Devotional ----
  function displayDevotional() {
    const devo = getTodaysDevotional();
    const titleEl = document.getElementById('devotional-title');
    const textEl = document.getElementById('devotional-text');

    if (titleEl) titleEl.textContent = devo.title;
    if (textEl) textEl.textContent = devo.text;
  }

  // ---- Past Verses ----
  function renderPastVerses() {
    const container = document.getElementById('past-verses-list');
    if (!container) return;

    const todayIndex = getTodaysVerseIndex();
    const pastIndices = [];
    for (let i = 1; i <= 6; i++) {
      pastIndices.push((todayIndex + i) % verses.length);
    }

    container.innerHTML = pastIndices.map((idx) => {
      const verse = verses[idx];
      return `
        <div class="glass-card past-verse-card" onclick="window.VBCIInspiration.displayVerse(${idx})">
          <p class="past-verse-card__text">${verse.text}</p>
          <p class="past-verse-card__ref">${verse.ref}</p>
        </div>`;
    }).join('');
  }

  // ---- Create Floating Particles ----
  function createParticles() {
    document.querySelectorAll('#verse-particles').forEach(container => {
      for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'verse-showcase__particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 6}s`;
        particle.style.animationDuration = `${4 + Math.random() * 4}s`;
        particle.style.width = `${2 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        container.appendChild(particle);
      }
    });
  }

  // ---- Actions ----
  function copyVerse() {
    const verse = verses[currentVerseIndex];
    const text = `${verse.text}\n\u2014 ${verse.ref}`;

    navigator.clipboard.writeText(text).then(() => {
      window.showToast('Verse copied to clipboard!', 'success');
    }).catch(() => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      window.showToast('Verse copied to clipboard!', 'success');
    });
  }

  function shareVerse() {
    const verse = verses[currentVerseIndex];
    const text = `${verse.text}\n\u2014 ${verse.ref}\n\nShared from VBCI Denver`;

    if (navigator.share) {
      navigator.share({
        title: 'Verse of the Day \u2014 VBCI Denver',
        text: text,
        url: window.location.href
      }).catch(() => { });
    } else {
      copyVerse();
      window.showToast('Verse copied! Paste it to share.', 'info');
    }
  }

  function newVerse() {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * verses.length);
    } while (newIndex === currentVerseIndex && verses.length > 1);

    displayVerse(newIndex);
    window.showToast('New verse loaded!', 'info');
  }

  // ---- Public API ----
  window.VBCIInspiration = {
    copyVerse,
    shareVerse,
    newVerse,
    displayVerse
  };

  // ---- Initialize ----
  document.addEventListener('DOMContentLoaded', () => {
    const todayIndex = getTodaysVerseIndex();
    displayVerse(todayIndex);
    displayDevotional();
    createParticles();
  });
})();
