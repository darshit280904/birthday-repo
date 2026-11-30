/**
 * main.js — Birthday Surprise Website
 * All logic, animations and interactions.
 *
 * ================================================================
 *   ★  EDIT THIS CONFIG OBJECT TO PERSONALISE THE SITE  ★
 * ================================================================
 */
const CONFIG = {
  // --- Names ---
  HER_NAME: "Shruti",
  MY_NAME:  "Darshit",
  NICKNAME: "my Shrutu",

  // --- Dates ---
  BIRTHDAY_DATE:          "Happy Birthday, My Love", // Display string on hero
  RELATIONSHIP_START_DATE: "2023-01-01",              // ISO format YYYY-MM-DD for counter

  // --- Main birthday message (shown in love letter) ---
  BIRTHDAY_MESSAGE: `My dearest Shruti,

Do you remember when our daily work hours at Pixerfect were done, and we would escape for those long drives together? Those quiet roads, the breeze, the laughter, and you sitting right beside me — those became our golden memories that I hold closest to my heart.

From the very beginning, you weren't just someone special — you became my world. The moment we came into a relationship, my heart made its eternal decision: I want this girl as my wife, as my permanent life partner, forever and always.

Happy Birthday, my love. Thank you for filling my life with so much happiness, warmth, and peace. Today, tomorrow, and through every chapter of our lives, I promise to cherish and love you endlessly.

Forever yours with all my heart,`,

  // --- 13 Reasons I Love You ---
  REASONS: [
    "The way your sweet smile lit up my day back at Pixerfect 🌸",
    "Those unforgettable long drives with you after work hours 🚗✨",
    "The quiet peace I feel whenever you are holding my hand 🕊️",
    "Your pure, caring heart that makes everyone around you happy 💛",
    "The moment I looked into your eyes and knew: she is my future wife 💍",
    "Your genuine laugh that turns any ordinary day into magic 🎵",
    "How supportive and understanding you are in everything I do 💖",
    "The cute, silly little moments only the two of us share 🥰",
    "How we turn simple car rides into our most golden memories 🌟",
    "Your warm hugs that feel like the safest home in the world 🏡",
    "The strength, comfort, and peace you bring into my life 🔥",
    "Knowing that I get you as my permanent life partner forever 💕",
    "Every single little thing about you, Shruti — I love you unconditionally 🩷",
  ],

  // --- Captions for each of the 12 photos + 1 video ---
  CAPTIONS: [
    "Where our story began at Pixerfect ✨",
    "My favourite smile in the world 🌸",
    "Those long drives after work hours 🚗",
    "Golden memories with my girl 🌅",
    "The moment I knew you were the one 💍",
    "Laughing together, always 😂",
    "My safe place, my peace ☕",
    "Every drive with you is my favourite journey 💛",
    "My whole heart, my Shruti 🩷",
    "Peaceful moments with you 🌿",
    "My life partner, my future wife 🌺",
    "Permanent love, forever & always 💕",
    "Our sweet little video moment 🎬",   // ← video slide caption
  ],

  // --- Media: 12 photos + 1 video (auto-detected by extension) ---
  // photo1.jpg … photo12.jpg + video1.mp4 all in assets/images/
  PHOTO_COUNT: 12,
  VIDEO_FILE:  "./assets/images/video1.mp4",

  // --- Timeline milestones ---
  TIMELINE: [
    { date: "At Pixerfect",    desc: "Where our beautiful story began in the office 🏢🌸" },
    { date: "Evening Drives",  desc: "Long drives after work hours — our golden memories 🚗✨" },
    { date: "My Forever Choice", desc: "Decided you are my wife & permanent life partner 💍💕" },
    { date: "Unbreakable Bond", desc: "Every laugh, drive, and conversation making us stronger 🌿" },
    { date: "Today",           desc: "Celebrating my gorgeous Shruti's birthday! 🎂🎉" },
  ],

  // --- Secret message ---
  SECRET_MESSAGE: "Shruti, from our days at Pixerfect and our late evening drives, to this very second — my decision has never wavered. You are my permanent person, my future wife, and my entire universe. I love you endlessly! 💍🩷",

  // --- Music path (fail-gracefully if missing) ---
  MUSIC_PATH: "./assets/music/song.mp3",
};
// ================================================================
//   END CONFIG
// ================================================================


// ---- Globals ----
let lenis;
let howl;
let musicPlaying = false;
let footerHeartTaps = 0;
let footerHeartTimer = null;
let typedInstance = null;

// ================================================================
//   UTILITY HELPERS
// ================================================================

function $(id) { return document.getElementById(id); }

function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }

function lerp(a, b, t) { return a + (b - a) * t; }

function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

/** Animate a number from 0 to target over `duration` ms */
function animateNumber(el, target, duration = 1200, suffix = '') {
  const start = performance.now();
  function update(now) {
    const p = clamp((now - start) / duration, 0, 1);
    el.textContent = Math.round(easeOutCubic(p) * target).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/** Add ripple effect to button on click */
function addRipple(btn) {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top  = (e.clientY - rect.top  - size / 2) + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
}

/** Float an emoji from a point and fade out */
function floatEmoji(emoji, x, y, count = 1) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'floating-emoji';
    el.textContent = emoji;
    el.style.left = (x + (Math.random() - 0.5) * 60) + 'px';
    el.style.top  = (y + (Math.random() - 0.5) * 40) + 'px';
    el.style.fontSize = (20 + Math.random() * 20) + 'px';
    el.style.animationDuration = (1.5 + Math.random()) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }
}

/** Pastel confetti burst */
function launchConfetti(opts = {}) {
  const defaults = {
    particleCount: 90,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#FFD8C2','#F7C6C7','#FFC9B0','#EBD9CC','#D9A38F','#FFFFFF','#FFE4E1'],
    scalar: 1.1,
    ...opts,
  };
  confetti(defaults);
}

// ================================================================
//   PRELOADER
// ================================================================
function runPreloader() {
  const bar = $('preloader-bar');
  const pct = $('preloader-pct');
  const loader = $('preloader');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) { progress = 100; clearInterval(interval); }
    bar.style.width = progress + '%';
    pct.textContent = Math.round(progress) + '%';
    if (progress >= 100) {
      setTimeout(() => {
        loader.classList.add('hidden');
        loader.addEventListener('transitionend', () => loader.remove(), { once: true });
      }, 400);
    }
  }, 120);
}

// ================================================================
//   LENIS SMOOTH SCROLL
// ================================================================
function initLenis() {
  if (typeof Lenis === 'undefined') return;
  lenis = new Lenis({ lerp: 0.08, smooth: true, smoothTouch: false });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  lenis.on('scroll', updateScrollProgress);
}

function updateScrollProgress() {
  const bar = $('scroll-progress');
  if (!bar) return;
  const max = document.body.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  bar.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });

// ================================================================
//   CUSTOM CURSOR
// ================================================================
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const dot      = $('cursor-dot');
  const follower = $('cursor-follower');
  if (!dot || !follower) return;

  let fx = 0, fy = 0, dx = 0, dy = 0;
  document.addEventListener('mousemove', (e) => { dx = e.clientX; dy = e.clientY; });
  document.querySelectorAll('a, button, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
  });

  function moveCursor() {
    dot.style.left = dx + 'px';
    dot.style.top  = dy + 'px';
    fx = lerp(fx, dx, 0.14);
    fy = lerp(fy, dy, 0.14);
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(moveCursor);
  }
  moveCursor();
}

// ================================================================
//   MUSIC (Howler)
// ================================================================
function initMusic() {
  const btn = $('music-btn');
  if (!btn) return;

  // Try to load
  if (typeof Howl !== 'undefined') {
    howl = new Howl({
      src: [CONFIG.MUSIC_PATH],
      loop: true,
      volume: 0,
      onloaderror: () => { howl = null; },
    });
  }

  btn.addEventListener('click', () => {
    if (!howl) return; // no music file, button still shows but does nothing audible
    if (musicPlaying) {
      howl.fade(howl.volume(), 0, 600);
      setTimeout(() => howl.pause(), 650);
      musicPlaying = false;
      btn.classList.remove('playing');
    } else {
      howl.play();
      howl.fade(0, 0.55, 800);
      musicPlaying = true;
      btn.classList.add('playing');
    }
  });
}

function startMusicOnInteraction() {
  if (!howl || musicPlaying) return;
  howl.play();
  howl.fade(0, 0.55, 1000);
  musicPlaying = true;
  const btn = $('music-btn');
  if (btn) btn.classList.add('playing');
}

// ================================================================
//   SECTION 0 — INTRO OVERLAY
// ================================================================
function initIntroOverlay() {
  const overlay = $('intro-overlay');
  const btn     = $('intro-btn');
  if (!overlay || !btn) return;

  btn.addEventListener('click', () => {
    startMusicOnInteraction();
    if (window.gsap) {
      gsap.to(overlay, {
        opacity: 0, duration: 0.9, ease: 'power2.inOut',
        onComplete: () => { overlay.style.display = 'none'; }
      });
    } else {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.9s ease';
      setTimeout(() => { overlay.style.display = 'none'; }, 900);
    }
  });
}

// ================================================================
//   SECTION 1 — HERO (GSAP text reveal)
// ================================================================
function initHero() {
  // Inject text
  const title    = $('hero-title');
  const subtitle = $('hero-subtitle');
  const dateEl   = $('hero-date');
  const eyebrow  = $('hero-eyebrow');
  const hint     = $('scroll-hint');

  if (title) {
    const text = `Happy Birthday,\n${CONFIG.HER_NAME}`;
    title.setAttribute('aria-label', text);
    title.innerHTML = text.split('').map(ch => {
      if (ch === '\n') return '<br>';
      const space = ch === ' ' ? ' style="display:inline-block;width:0.3em"' : '';
      return `<span class="char"${space}>${ch}</span>`;
    }).join('');
  }
  if (subtitle) subtitle.textContent = `✨ ${CONFIG.NICKNAME} ✨`;
  if (dateEl)   dateEl.textContent   = CONFIG.BIRTHDAY_DATE;

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ delay: 0.5 });
    tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .from('.char', { opacity: 0, y: 60, rotation: 10, stagger: 0.04, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.3')
      .to(subtitle, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2')
      .to(dateEl,   { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      .to(hint,     { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.1');
  }

  // Init 3D scene
  if (window.initHeroScene) initHeroScene();

  // tsParticles
  initParticles();
}

// ================================================================
//   TSPARTICLES (petals / hearts)
// ================================================================
function initParticles() {
  if (typeof tsParticles === 'undefined') return;
  tsParticles.load("tsparticles", {
    fullScreen: { enable: true, zIndex: 1 },
    particles: {
      number: { value: 18, density: { enable: true, area: 900 } },
      color:  { value: ["#FFD8C2","#F7C6C7","#FFC9B0","#EBD9CC","#D9A38F"] },
      shape:  { type: ["heart","circle"] },
      opacity: { value: 0.55, random: true },
      size:    { value: { min: 5, max: 12 } },
      move: {
        enable: true, speed: 0.6, direction: "none",
        outModes: "out", random: true,
        attract: { enable: false },
      },
      rotate: { value: { min: 0, max: 360 }, direction: "random", animation: { enable: true, speed: 3 } },
    },
    interactivity: {
      events: { onHover: { enable: true, mode: "repulse" } },
      modes:  { repulse: { distance: 80, duration: 0.4 } },
    },
    detectRetina: true,
  });
}

// ================================================================
//   SECTION 2 — GIFT BOX
// ================================================================
function initGiftBox() {
  if (window.initGiftScene) {
    initGiftScene(onGiftOpened);
  }
  const btn = $('gift-btn');
  if (btn) {
    addRipple(btn);
    btn.addEventListener('click', () => {
      if (window.openGiftBox) window.openGiftBox();
    });
  }
  const canvas = $('gift-canvas');
  if (canvas) {
    canvas.addEventListener('click', () => { if (window.openGiftBox) window.openGiftBox(); });
  }
}

function onGiftOpened() {
  launchConfetti({ particleCount: 120, spread: 100, origin: { y: 0.5 } });
  // Float hearts
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      floatEmoji(['🩷','💕','✨','💫'][Math.floor(Math.random()*4)],
        window.innerWidth * 0.5 + (Math.random()-0.5)*200,
        window.innerHeight * 0.5,
        1);
    }, i * 120);
  }
  const btn = $('gift-btn');
  if (btn) {
    btn.textContent = '🎉 Surprise!';
    btn.style.pointerEvents = 'none';
  }
  // Scroll to next section after a beat
  setTimeout(() => {
    if (lenis) lenis.scrollTo($('cake-section'), { duration: 1.4 });
    else $('cake-section')?.scrollIntoView({ behavior: 'smooth' });
  }, 2200);
}

// ================================================================
//   SECTION 3 — BIRTHDAY CAKE
// ================================================================
function initCake() {
  buildCakeSVG();
  const wishBtn = $('wish-btn');
  const blowBtn = $('blow-btn');
  const wishText = $('wish-text');

  if (!wishBtn || !blowBtn) return;

  wishBtn.addEventListener('click', () => {
    addRipple(wishBtn);
    wishText.textContent = '🌟 Close your eyes and make a wish…';
    if (window.gsap) {
      gsap.from(wishText, { opacity: 0, y: 10, duration: 0.5, ease: 'power2.out' });
    }
    wishBtn.style.display = 'none';
    blowBtn.style.display = 'inline-flex';
  });

  blowBtn.addEventListener('click', () => {
    blowCandles();
  });

  // Microphone blow detection
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = ctx.createAnalyser();
        const source   = ctx.createMediaStreamSource(stream);
        source.connect(analyser);
        analyser.fftSize = 256;
        const data = new Uint8Array(analyser.frequencyBinCount);
        let blown = false;
        function detectBlow() {
          if (blown) return;
          analyser.getByteFrequencyData(data);
          const vol = data.reduce((a, b) => a + b) / data.length;
          if (vol > 42) { blown = true; blowCandles(); }
          else requestAnimationFrame(detectBlow);
        }
        // Start listening when wish is made
        wishBtn.addEventListener('click', detectBlow, { once: true });
        blowBtn.addEventListener('click', () => { blown = true; }, { once: true });
      })
      .catch(() => {}); // Silently fail if mic not available
  }
}

function buildCakeSVG() {
  const wrap = $('cake-wrap');
  if (!wrap) return;
  wrap.innerHTML = `
<svg class="cake-svg" viewBox="0 0 320 300" fill="none" xmlns="http://www.w3.org/2000/svg"
     role="img" aria-label="Birthday cake with candles">
  <!-- Plate -->
  <ellipse cx="160" cy="250" rx="130" ry="16" fill="#EBD9CC" opacity="0.5"/>

  <!-- Cake base layer -->
  <rect x="50" y="190" width="220" height="60" rx="12" fill="#FFD8C2"/>
  <rect x="50" y="184" width="220" height="20" rx="8" fill="#FFC9B0"/>
  <!-- Frosting drips base -->
  <path d="M50 194 Q75 182 100 194 Q125 206 150 194 Q175 182 200 194 Q225 206 250 194 Q265 188 270 194 L270 204 Q265 198 250 204 Q225 216 200 204 Q175 192 150 204 Q125 216 100 204 Q75 192 50 204 Z"
        fill="white" opacity="0.6"/>

  <!-- Middle layer -->
  <rect x="70" y="150" width="180" height="44" rx="10" fill="#FFBEA4"/>
  <rect x="70" y="144" width="180" height="18" rx="7" fill="#FFC9B0"/>
  <!-- Frosting drips mid -->
  <path d="M70 154 Q90 143 112 154 Q134 165 158 154 Q180 143 202 154 Q222 165 240 154 Q248 149 250 154 L250 162 Q244 157 232 162 Q218 169 202 162 Q180 155 158 162 Q134 169 112 162 Q90 155 70 162 Z"
        fill="white" opacity="0.55"/>

  <!-- Top layer -->
  <rect x="90" y="118" width="140" height="36" rx="8" fill="#FFD8C2"/>
  <rect x="90" y="112" width="140" height="16" rx="6" fill="#FFC9B0"/>
  <!-- Frosting drips top -->
  <path d="M90 120 Q108 112 128 120 Q148 128 168 120 Q188 112 208 120 Q222 128 230 120 L230 128 Q222 134 208 128 Q188 122 168 128 Q148 134 128 128 Q108 122 90 128 Z"
        fill="white" opacity="0.6"/>

  <!-- Sprinkles -->
  <rect x="110" y="162" width="8" height="3" rx="1.5" fill="#F7C6C7" transform="rotate(-30 110 162)"/>
  <rect x="145" y="168" width="6" height="3" rx="1.5" fill="#D9A38F" transform="rotate(15 145 168)"/>
  <rect x="175" y="160" width="8" height="3" rx="1.5" fill="#FFC9B0" transform="rotate(-45 175 160)"/>
  <rect x="200" y="170" width="7" height="3" rx="1.5" fill="#F7C6C7" transform="rotate(20 200 170)"/>
  <rect x="120" y="195" width="8" height="3" rx="1.5" fill="#D9A38F" transform="rotate(10 120 195)"/>
  <rect x="195" y="200" width="6" height="3" rx="1.5" fill="#F7C6C7" transform="rotate(-20 195 200)"/>
  <rect x="155" y="205" width="7" height="3" rx="1.5" fill="#FFC9B0" transform="rotate(35 155 205)"/>

  <!-- Star decorations -->
  <text x="98" y="145" font-size="12" fill="#D9A38F" opacity="0.8">★</text>
  <text x="210" y="148" font-size="10" fill="#F7C6C7" opacity="0.9">★</text>
  <text x="155" y="142" font-size="8"  fill="#FFD8C2" opacity="0.9">✦</text>

  <!-- Candles -->
  <!-- Candle 1 -->
  <rect x="122" y="82" width="12" height="32" rx="4" fill="#FFC9B0"/>
  <rect x="122" y="82" width="12" height="10" rx="3" fill="#F7C6C7" opacity="0.5"/>
  <line x1="128" y1="82" x2="128" y2="78" stroke="#8C6B61" stroke-width="1.5" stroke-linecap="round"/>
  <!-- Flame 1 -->
  <ellipse class="flame" cx="128" cy="72" rx="5" ry="8" fill="url(#flame1)" opacity="0.95"/>
  <!-- Smoke 1 -->
  <path class="smoke" d="M128 70 Q131 60 128 50 Q125 40 128 30" stroke="rgba(100,80,70,0.3)" stroke-width="2" fill="none" stroke-linecap="round"/>

  <!-- Candle 2 -->
  <rect x="154" y="78" width="12" height="36" rx="4" fill="#FFD8C2"/>
  <rect x="154" y="78" width="12" height="10" rx="3" fill="#FFC9B0" opacity="0.5"/>
  <line x1="160" y1="78" x2="160" y2="74" stroke="#8C6B61" stroke-width="1.5" stroke-linecap="round"/>
  <ellipse class="flame" cx="160" cy="68" rx="5" ry="8" fill="url(#flame2)" opacity="0.95"/>
  <path class="smoke" d="M160 66 Q163 56 160 46 Q157 36 160 26" stroke="rgba(100,80,70,0.3)" stroke-width="2" fill="none" stroke-linecap="round"/>

  <!-- Candle 3 -->
  <rect x="186" y="82" width="12" height="32" rx="4" fill="#EBD9CC"/>
  <rect x="186" y="82" width="12" height="10" rx="3" fill="#D9A38F" opacity="0.5"/>
  <line x1="192" y1="82" x2="192" y2="78" stroke="#8C6B61" stroke-width="1.5" stroke-linecap="round"/>
  <ellipse class="flame" cx="192" cy="72" rx="5" ry="8" fill="url(#flame3)" opacity="0.95"/>
  <path class="smoke" d="M192 70 Q195 60 192 50 Q189 40 192 30" stroke="rgba(100,80,70,0.3)" stroke-width="2" fill="none" stroke-linecap="round"/>

  <!-- Happy Birthday text on cake -->
  <text x="160" y="178" text-anchor="middle" font-family="'Dancing Script',cursive" font-size="13"
        fill="#8C6B61" opacity="0.8">Happy Birthday!</text>

  <!-- Gradient defs -->
  <defs>
    <radialGradient id="flame1" cx="50%" cy="80%">
      <stop offset="0%"   stop-color="#FFE066"/>
      <stop offset="45%"  stop-color="#FFAA44"/>
      <stop offset="100%" stop-color="#FF6B35" stop-opacity="0.3"/>
    </radialGradient>
    <radialGradient id="flame2" cx="50%" cy="80%">
      <stop offset="0%"   stop-color="#FFF066"/>
      <stop offset="40%"  stop-color="#FFB444"/>
      <stop offset="100%" stop-color="#FF7B45" stop-opacity="0.2"/>
    </radialGradient>
    <radialGradient id="flame3" cx="50%" cy="80%">
      <stop offset="0%"   stop-color="#FFE066"/>
      <stop offset="45%"  stop-color="#FFAA44"/>
      <stop offset="100%" stop-color="#FF6B35" stop-opacity="0.3"/>
    </radialGradient>
  </defs>
</svg>`;
}

function blowCandles() {
  const wrap    = $('cake-wrap');
  const blowBtn = $('blow-btn');
  const wishText = $('wish-text');
  if (!wrap) return;

  wrap.classList.add('candles-out');
  if (blowBtn) blowBtn.style.display = 'none';
  if (wishText) {
    wishText.textContent = '🎂 Happy Birthday, beautiful! 🎉';
    if (window.gsap) gsap.from(wishText, { opacity: 0, scale: 0.8, duration: 0.6, ease: 'back.out(1.5)' });
  }

  // Confetti burst
  launchConfetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
  setTimeout(() => launchConfetti({ particleCount: 80, spread: 60, angle: 110, origin: { x: 0.1, y: 0.6 } }), 300);
  setTimeout(() => launchConfetti({ particleCount: 80, spread: 60, angle: 70,  origin: { x: 0.9, y: 0.6 } }), 500);
}

// ================================================================
//   SECTION 4 — MEMORIES GALLERY
// ================================================================
function initGallery() {
  buildSwiperSlides();
  buildMarquee();

  // Init Swiper
  setTimeout(() => {
    if (typeof Swiper === 'undefined') return;
    new Swiper('#memories-swiper', {
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      loop: true,
      coverflowEffect: {
        rotate: 30, stretch: 0, depth: 100, modifier: 1, slideShadows: false,
      },
      pagination: { el: '.swiper-pagination', clickable: true },
      a11y: { prevSlideMessage: 'Previous memory', nextSlideMessage: 'Next memory' },
    });

    // vanilla-tilt on polaroids
    if (typeof VanillaTilt !== 'undefined') {
      VanillaTilt.init(document.querySelectorAll('.polaroid-card'), {
        max: 10, speed: 400, glare: false,
      });
    }
  }, 200);

  // Lightbox
  initLightbox();
}

function buildSwiperSlides() {
  const wrapper = $('swiper-wrapper');
  if (!wrapper) return;
  const rotations = [-3, 2, -1.5, 3, -2, 1, -3, 2.5, -1, 3.5, -2.5, 1.5, -1];
  const total = CONFIG.PHOTO_COUNT || 12;

  // ---- 12 photo slides ----
  for (let i = 1; i <= total; i++) {
    const rot = rotations[(i - 1) % rotations.length];
    const src = `./assets/images/photo${i}.jpg`;
    const cap = CONFIG.CAPTIONS[i - 1] || `Memory #${i} 🩷`;

    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.innerHTML = `
      <div class="polaroid-card" style="--rot:${rot}deg;"
           role="button" tabindex="0"
           aria-label="Photo ${i}: ${cap}"
           data-src="${src}" data-caption="${cap}">
        <img class="polaroid-img"
             src="${src}"
             alt="${cap}"
             loading="lazy"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
        <div class="polaroid-img-placeholder" style="display:none;" aria-hidden="true">🩷</div>
        <p class="polaroid-caption">${cap}</p>
      </div>`;
    wrapper.appendChild(slide);

    slide.querySelector('.polaroid-card').addEventListener('click', () => {
      openLightbox(src, cap);
    });
  }

  // ---- 1 video slide (last slot) ----
  if (CONFIG.VIDEO_FILE) {
    const rot = rotations[total % rotations.length];
    const cap = CONFIG.CAPTIONS[total] || 'A little moment we captured 🎬';
    const videoSlide = document.createElement('div');
    videoSlide.className = 'swiper-slide';
    videoSlide.innerHTML = `
      <div class="polaroid-card video-polaroid" style="--rot:${rot}deg;"
           role="button" tabindex="0"
           aria-label="Video: ${cap}">
        <div class="polaroid-video-wrap">
          <video class="polaroid-img"
                 src="${CONFIG.VIDEO_FILE}"
                 muted playsinline preload="metadata"
                 poster=""
                 style="object-fit:cover;width:100%;aspect-ratio:1;border-radius:2px;display:block;"
                 onerror="this.parentElement.innerHTML='<div class=\\'polaroid-img-placeholder\\'style=\\'display:flex\\'>🎬</div>'">
          </video>
          <div class="video-play-icon" aria-hidden="true">▶</div>
        </div>
        <p class="polaroid-caption">${cap}</p>
      </div>`;
    wrapper.appendChild(videoSlide);

    // Tap = toggle play/pause inline
    videoSlide.querySelector('.polaroid-card').addEventListener('click', () => {
      const vid = videoSlide.querySelector('video');
      const icon = videoSlide.querySelector('.video-play-icon');
      if (!vid) return;
      if (vid.paused) {
        vid.muted = false;
        vid.play();
        if (icon) icon.style.opacity = '0';
      } else {
        vid.pause();
        if (icon) icon.style.opacity = '1';
      }
    });
  }
}

function buildMarquee() {
  const track = $('marquee-track');
  if (!track) return;
  const total = CONFIG.PHOTO_COUNT || 12;

  // Build double set for seamless loop
  for (let pass = 0; pass < 2; pass++) {
    // Photos
    for (let i = 1; i <= total; i++) {
      const src = `./assets/images/photo${i}.jpg`;
      const img = document.createElement('img');
      img.src = src;
      img.alt = CONFIG.CAPTIONS[i - 1] || `Photo ${i}`;
      img.loading = 'lazy';
      img.onerror = function () {
        const ph = document.createElement('div');
        ph.className = 'marquee-ph';
        ph.textContent = '🩷';
        ph.setAttribute('aria-hidden', 'true');
        this.parentNode?.replaceChild(ph, this);
      };
      track.appendChild(img);
    }

    // Video thumbnail in marquee
    if (CONFIG.VIDEO_FILE) {
      const vidThumb = document.createElement('div');
      vidThumb.className = 'marquee-ph';
      vidThumb.style.cssText = 'position:relative; cursor:pointer;';
      vidThumb.innerHTML = `
        <video src="${CONFIG.VIDEO_FILE}" muted preload="metadata" playsinline
               style="width:100%;height:100%;object-fit:cover;border-radius:12px;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
                    background:rgba(90,64,56,0.18);border-radius:12px;font-size:22px;color:white;">▶</div>`;
      vidThumb.setAttribute('aria-hidden', 'true');
      track.appendChild(vidThumb);
    }
  }
}

// ================================================================
//   LIGHTBOX
// ================================================================
function initLightbox() {
  const lb    = $('lightbox');
  const close = $('lb-close');
  if (!lb || !close) return;

  close.addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
}

function openLightbox(src, caption, isVideo = false) {
  const lb    = $('lightbox');
  const img   = $('lb-img');
  const cap   = $('lb-caption');
  if (!lb) return;

  // Remove any existing video in lightbox
  const existingVid = lb.querySelector('.lb-video');
  if (existingVid) existingVid.remove();

  if (isVideo) {
    if (img) img.style.display = 'none';
    const vid = document.createElement('video');
    vid.className = 'lb-video';
    vid.src = src;
    vid.controls = true;
    vid.autoplay = true;
    vid.playsInline = true;
    vid.style.borderRadius = '16px';
    lb.querySelector('.lightbox-img-wrap').insertBefore(vid, img);
  } else {
    if (img) { img.style.display = 'block'; img.src = src; img.alt = caption; }
  }

  if (cap) cap.textContent = caption;
  lb.classList.add('open');

  if (window.gsap) {
    gsap.from('.lightbox-img-wrap', { scale: 0.85, opacity: 0, duration: 0.5, ease: 'back.out(1.4)' });
  }
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = $('lightbox');
  if (!lb) return;

  // Pause any playing video
  const vid = lb.querySelector('.lb-video');
  if (vid) vid.pause();

  if (window.gsap) {
    gsap.to('.lightbox-img-wrap', {
      scale: 0.85, opacity: 0, duration: 0.35, ease: 'power2.in',
      onComplete: () => {
        lb.classList.remove('open');
        document.body.style.overflow = '';
        if (vid) vid.remove();
        const img = $('lb-img');
        if (img) img.style.display = 'block';
      }
    });
  } else {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    if (vid) vid.remove();
  }
}

// ================================================================
//   SECTION 5 — LOVE LETTER
// ================================================================
function initLoveLetter() {
  const btn      = $('open-letter-btn');
  const scene    = $('envelope-scene');
  const envelope = $('envelope');
  const full     = $('full-letter');

  [btn, scene].forEach(el => {
    if (!el) return;
    el.addEventListener('click', openLetter);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') openLetter(); });
  });
}

let letterOpened = false;
function openLetter() {
  if (letterOpened) return;
  letterOpened = true;

  const envelope = $('envelope');
  const full     = $('full-letter');
  const btn      = $('open-letter-btn');
  const scene    = $('envelope-scene');
  const signEl   = $('letter-sign');

  if (envelope) envelope.classList.add('open');
  if (btn) {
    btn.style.opacity = '0';
    btn.style.pointerEvents = 'none';
  }

  setTimeout(() => {
    if (full) full.style.display = 'block';

    // Set signature before typed
    if (signEl) signEl.textContent = `${CONFIG.MY_NAME} 🩷`;

    // Fade in
    if (window.gsap) {
      if (scene) gsap.to(scene, { opacity: 0, y: -20, duration: 0.6, delay: 0.2 });
      gsap.from(full, { opacity: 0, y: 30, duration: 0.8, ease: 'power2.out', delay: 0.4 });
    }

    // Typed.js
    if (typeof Typed !== 'undefined') {
      const lines = CONFIG.BIRTHDAY_MESSAGE.trim().replace(/\n/g, '<br>');
      typedInstance = new Typed('#typed-letter', {
        strings: [lines],
        typeSpeed: 22,
        showCursor: true,
        cursorChar: '|',
        contentType: 'html',
      });
    } else {
      const el = $('typed-letter');
      if (el) el.innerHTML = CONFIG.BIRTHDAY_MESSAGE.replace(/\n/g, '<br>');
    }
  }, 900);
}

// ================================================================
//   SECTION 6 — 13 REASONS
// ================================================================
function initReasons() {
  const grid = $('reasons-grid');
  if (!grid) return;

  for (let i = 0; i < 13; i++) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Reason ${i + 1} — tap to reveal`);
    card.innerHTML = `
      <div class="reason-inner">
        <div class="reason-front">
          <div class="num">${String(i + 1).padStart(2, '0')}</div>
          <div class="tap-hint">TAP TO REVEAL</div>
        </div>
        <div class="reason-back">
          <div class="heart-icon">🩷</div>
          <div class="reason-text">${CONFIG.REASONS[i] || `I love you because you are you 🩷`}</div>
        </div>
      </div>`;

    card.addEventListener('click', () => card.classList.toggle('flipped'));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') card.classList.toggle('flipped');
    });
    grid.appendChild(card);
  }

  // Scroll-reveal stagger
  if (window.gsap && window.ScrollTrigger) {
    gsap.from('.reason-card', {
      scrollTrigger: {
        trigger: '#reasons-section',
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
      opacity: 0, y: 50, rotation: 5, stagger: 0.08, duration: 0.65, ease: 'back.out(1.3)',
    });
  }
}

// ================================================================
//   SECTION 7 — COUNTER & TIMELINE
// ================================================================
function initCounter() {
  const startDate = new Date(CONFIG.RELATIONSHIP_START_DATE);
  const heading   = $('counter-heading');
  if (heading) heading.textContent = `Every day with you is a gift`;

  function update() {
    const now   = new Date();
    const diff  = now - startDate;
    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000)  / 60000);
    const secs  = Math.floor((diff % 60000)    / 1000);

    const dEl = $('cnt-days'), hEl = $('cnt-hours'), mEl = $('cnt-minutes'), sEl = $('cnt-seconds');
    if (dEl) dEl.textContent = days.toLocaleString();
    if (hEl) hEl.textContent = hours;
    if (mEl) mEl.textContent = mins;
    if (sEl) sEl.textContent = String(secs).padStart(2, '0');
  }

  // Animate on scroll into view, then tick
  if (window.gsap && window.ScrollTrigger) {
    ScrollTrigger.create({
      trigger: '#counter-section',
      start: 'top 70%',
      once: true,
      onEnter: () => {
        update();
        setInterval(update, 1000);
        // Animate numbers up
        const now = new Date(), diff = now - startDate;
        const days = Math.floor(diff / 86400000);
        animateNumber($('cnt-days'), days, 1500);
      }
    });
  } else {
    update();
    setInterval(update, 1000);
  }

  buildTimeline();
}

function buildTimeline() {
  const tl = $('timeline');
  if (!tl) return;
  CONFIG.TIMELINE.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.setAttribute('role', 'listitem');
    div.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-date">${item.date}</div>
        <div class="timeline-desc">${item.desc}</div>
      </div>`;
    tl.appendChild(div);
  });

  if (window.gsap && window.ScrollTrigger) {
    gsap.from('.timeline-item', {
      scrollTrigger: { trigger: '#counter-section', start: 'top 65%' },
      opacity: 0, x: -30, stagger: 0.15, duration: 0.6, ease: 'power2.out',
    });
  }
}

// ================================================================
//   SECTION 8 — SURPRISE BUTTONS
// ================================================================
function initSurpriseButtons() {
  document.querySelectorAll('.surprise-btn').forEach(addRipple);

  // ---- Hug ----
  $('btn-hug')?.addEventListener('click', (e) => {
    launchConfetti({ particleCount: 60, spread: 100, shapes: ['heart'],
      colors: ['#FFD8C2','#F7C6C7','#FFC9B0'] });
    floatEmoji('🤗', e.clientX, e.clientY, 6);
    floatEmoji('💕', e.clientX, e.clientY, 4);
    if (navigator.vibrate) navigator.vibrate([80, 40, 80, 40, 120]);
    heartburstAnim(e.clientX, e.clientY);
  });

  // ---- Kiss ----
  $('btn-kiss')?.addEventListener('click', (e) => {
    floatEmoji('💋', e.clientX, e.clientY, 8);
    floatEmoji('💕', e.clientX, e.clientY, 6);
    floatEmoji('🩷', e.clientX, e.clientY, 4);
    if (navigator.vibrate) navigator.vibrate([60]);
  });

  // ---- Star ----
  $('btn-star')?.addEventListener('click', (e) => {
    shootingStarAnim();
    floatEmoji('⭐', e.clientX, e.clientY, 3);
    setTimeout(() => {
      showToast('✨ I wish for all your dreams to come true, always 🌟', 4000);
    }, 1200);
  });

  // ---- Coupon ----
  $('btn-coupon')?.addEventListener('click', () => {
    const modal = $('coupon-modal');
    if (modal) {
      modal.classList.add('open');
      if (window.gsap) {
        gsap.from('.coupon-card', { scale: 0.75, opacity: 0, rotation: -5, duration: 0.6, ease: 'back.out(1.6)' });
      }
    }
  });
  $('coupon-close')?.addEventListener('click', () => {
    const modal = $('coupon-modal');
    if (!modal) return;
    if (window.gsap) {
      gsap.to('.coupon-card', { scale: 0.75, opacity: 0, duration: 0.4, ease: 'power2.in',
        onComplete: () => modal.classList.remove('open') });
    } else modal.classList.remove('open');
  });
  $('coupon-modal')?.addEventListener('click', (e) => {
    if (e.target === $('coupon-modal')) $('coupon-modal').classList.remove('open');
  });

  // ---- Secret ----
  let secretShown = false;
  $('btn-secret')?.addEventListener('click', (e) => {
    const reveal = $('secret-reveal');
    const textEl = $('secret-text');
    if (!reveal || !textEl) return;
    if (!secretShown) {
      reveal.style.display = 'block';
      textEl.textContent   = '';
      secretShown = true;
      if (window.gsap) {
        gsap.from(reveal, { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' });
      }
      if (typeof Typed !== 'undefined') {
        new Typed('#secret-text', {
          strings: [CONFIG.SECRET_MESSAGE],
          typeSpeed: 40, showCursor: false,
        });
      } else {
        textEl.textContent = CONFIG.SECRET_MESSAGE;
      }
    } else {
      if (window.gsap) {
        gsap.to(reveal, { opacity: 0, duration: 0.4, onComplete: () => { reveal.style.display = 'none'; secretShown = false; } });
      } else { reveal.style.display = 'none'; secretShown = false; }
    }
  });
}

// ---- Heart burst animation ----
function heartburstAnim(x, y) {
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.textContent = '🩷';
    el.style.cssText = `
      position:fixed; left:${x}px; top:${y}px; font-size:${18+Math.random()*14}px;
      pointer-events:none; z-index:400; transform:translate(-50%,-50%);
      animation: floatUp ${1.2+Math.random()}s ease-out forwards;
      animation-delay: ${Math.random()*0.3}s;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }
}

// ---- Shooting star animation ----
function shootingStarAnim() {
  const star = document.createElement('div');
  star.className = 'shooting-star';
  const startX = window.innerWidth * 0.9;
  const startY = window.innerHeight * 0.1;
  star.style.cssText = `left:${startX}px; top:${startY}px;`;
  document.body.appendChild(star);

  if (window.gsap) {
    gsap.to(star, {
      x: -window.innerWidth * 0.9,
      y:  window.innerHeight * 0.5,
      duration: 1.4, ease: 'power2.in',
      onComplete: () => star.remove(),
    });
  } else {
    star.style.transition = 'transform 1.4s ease-in, opacity 1.4s ease-in';
    star.style.transform = `translate(-${window.innerWidth}px, ${window.innerHeight * 0.5}px)`;
    star.style.opacity = '0';
    setTimeout(() => star.remove(), 1500);
  }
}

// ---- Simple toast ----
function showToast(msg, duration = 3000) {
  const el = document.createElement('div');
  el.textContent = msg;
  el.style.cssText = `
    position:fixed; bottom:100px; left:50%; transform:translateX(-50%);
    background:rgba(255,255,255,0.75); border:1px solid rgba(255,255,255,0.9);
    backdrop-filter:blur(16px); border-radius:100px; padding:14px 28px;
    font-family:var(--font-script); font-size:1rem; color:var(--deep-brown);
    box-shadow:var(--glass-shadow); z-index:600; white-space:nowrap;
    max-width:90vw; text-align:center;`;
  document.body.appendChild(el);
  if (window.gsap) {
    gsap.from(el, { opacity: 0, y: 20, duration: 0.5, ease: 'back.out(1.4)' });
    gsap.to(el,   { opacity: 0, y: -10, duration: 0.5, delay: duration/1000 - 0.5,
      onComplete: () => el.remove() });
  } else {
    setTimeout(() => el.remove(), duration);
  }
}

// ================================================================
//   SECTION 9 — FINAL SCENE
// ================================================================
function initFinalScene() {
  const title = $('final-title');
  const sub   = $('final-sub');
  const sign  = $('final-sign');
  if (title) title.textContent = `I love you, ${CONFIG.NICKNAME}`;
  if (sub)   sub.textContent   = `You are my everything, today and always.`;
  if (sign)  sign.textContent  = `Forever yours, ${CONFIG.MY_NAME} 🩷`;

  // Trigger confetti when section enters view
  if (window.gsap && window.ScrollTrigger) {
    ScrollTrigger.create({
      trigger: '#final-section',
      start: 'top 60%',
      once: true,
      onEnter: () => {
        setTimeout(() => launchConfetti({ particleCount: 100, spread: 90 }), 400);
        setTimeout(() => launchConfetti({ particleCount: 60, spread: 70, angle: 60, origin: {x:0.1} }), 900);
        setTimeout(() => launchConfetti({ particleCount: 60, spread: 70, angle: 120, origin: {x:0.9} }), 1200);
      }
    });
  }

  $('final-confetti-btn')?.addEventListener('click', () => {
    launchFireworks();
  });

  $('replay-btn')?.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.8 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ================================================================
//   FOOTER EASTER EGG (5 taps → fireworks)
// ================================================================
function initEasterEgg() {
  const heart = $('footer-heart');
  if (!heart) return;
  heart.addEventListener('click', () => {
    footerHeartTaps++;
    if (footerHeartTaps >= 5) {
      footerHeartTaps = 0;
      launchFireworks();
    }
    // Visual feedback
    if (window.gsap) {
      gsap.to(heart, { scale: 1.5, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' });
    }
    // Reset count after 3s of inactivity
    clearTimeout(footerHeartTimer);
    footerHeartTimer = setTimeout(() => { footerHeartTaps = 0; }, 3000);
  });
}

function launchFireworks() {
  const count = 6;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 70,
        startVelocity: 45,
        origin: { x: Math.random(), y: Math.random() * 0.5 + 0.1 },
        colors: ['#FFD8C2','#F7C6C7','#FFC9B0','#EBD9CC','#D9A38F','#FFFFFF','#FFB6C1'],
        shapes: ['star', 'circle'],
        scalar: 1.2,
      });
    }, i * 300);
  }
}

// ================================================================
//   SCROLL REVEAL (GSAP ScrollTrigger for all sections)
// ================================================================
function initScrollReveal() {
  if (!window.gsap || !window.ScrollTrigger) return;

  // Fade-in sections
  const sections = document.querySelectorAll('.section');
  sections.forEach((sec) => {
    gsap.from(sec.querySelectorAll('.eyebrow, .heading-lg, .heading-md, p'), {
      scrollTrigger: {
        trigger: sec,
        start: 'top 72%',
        toggleActions: 'play none none none',
      },
      opacity: 0, y: 32, stagger: 0.1, duration: 0.65, ease: 'power2.out',
    });
  });

  // Counter boxes
  gsap.from('.counter-box', {
    scrollTrigger: { trigger: '#counter-section', start: 'top 70%' },
    opacity: 0, scale: 0.85, stagger: 0.1, duration: 0.6, ease: 'back.out(1.3)',
  });
}

// ================================================================
//   INIT — DOMContentLoaded
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  runPreloader();

  setTimeout(() => {
    initLenis();
    initCursor();
    initMusic();
    initIntroOverlay();
    initHero();
    initGiftBox();
    initCake();
    initGallery();
    initLoveLetter();
    initReasons();
    initCounter();
    initSurpriseButtons();
    initFinalScene();
    initEasterEgg();
    initScrollReveal();

    // Lucide icons
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }, 200);
});
