# 🩷 Birthday Surprise Website

A complete, production-ready, ultra-aesthetic birthday surprise website built with **plain HTML, CSS, and vanilla JavaScript** — no frameworks or build steps required. Features 3D animations, music, photo gallery, interactive gift box, birthday cake, love letter, 13 reasons cards, and more.

---

## 📁 Project Structure

```
/
├── index.html              ← QR code gate page
├── surprise.html           ← Main birthday website
├── css/
│   └── style.css           ← Complete design system + all styles
├── js/
│   ├── qr.js               ← QR code generation logic
│   ├── main.js             ← All website logic + CONFIG object
│   └── three-scene.js      ← Three.js 3D scenes
├── assets/
│   ├── images/
│   │   ├── photo1.jpg      ← Add your 13 photos here
│   │   ├── photo2.jpg
│   │   ├── ...
│   │   └── photo13.jpg
│   └── music/
│       └── song.mp3        ← Add your song here (optional)
└── README.md
```

---

## ✏️ How to Personalise

Open **`js/main.js`** and edit the `CONFIG` object at the very top of the file:

```js
const CONFIG = {
  HER_NAME:  "Mia",          // ← Her first name
  MY_NAME:   "Alex",         // ← Your name (shown in letter signature)
  NICKNAME:  "my love",      // ← Sweet nickname

  BIRTHDAY_DATE:          "1 January 2000",   // ← Display string on hero
  RELATIONSHIP_START_DATE: "2022-06-15",       // ← ISO format for counter (YYYY-MM-DD)

  BIRTHDAY_MESSAGE: `...`,   // ← 3–5 line heartfelt message shown in love letter

  REASONS: [                 // ← 13 reasons you love her (one per card)
    "...",
    // ...
  ],

  CAPTIONS: [                // ← One caption per photo (13 total)
    "...",
    // ...
  ],

  TIMELINE: [                // ← Relationship milestones
    { date: "June 2022", desc: "The day we first met 🌸" },
    // ...
  ],

  SECRET_MESSAGE: "...",     // ← Hidden message revealed by surprise button

  MUSIC_PATH: "./assets/music/song.mp3",  // ← Path to your song
};
```

> **That's it!** All text, dates, and content are controlled from this one object.

---

## 🖼️ Adding Photos

1. Place your photos in `/assets/images/`
2. Name them exactly: `photo1.jpg`, `photo2.jpg`, … `photo13.jpg`
3. **Recommended size:** 800×800 px square, JPEG, compressed to under 300 KB each for fast mobile loading
4. The site gracefully shows a 🩷 placeholder for any missing photos — no errors

---

## 🎵 Adding Music

1. Place your `.mp3` file at `/assets/music/song.mp3`
2. If the file is missing, the music button still appears but is silent — no errors
3. Music starts when she taps "Open your surprise" (required by browser autoplay policy)

---

## 🚀 Free Deployment Options

### Option A — Netlify Drop (easiest, 2 minutes)

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop your entire project folder onto the page
3. Netlify gives you a URL like `https://amazing-name-123.netlify.app`
4. **Copy the URL**, then paste it into `js/qr.js`:

```js
// In js/qr.js, replace the SURPRISE_URL line:
const SURPRISE_URL = "https://amazing-name-123.netlify.app/surprise.html";
```

5. Re-upload the updated folder to Netlify

### Option B — GitHub Pages

1. Create a new **public** GitHub repository
2. Push all files to the `main` branch
3. Go to repo **Settings → Pages → Source → Deploy from branch → main → /(root)**
4. Your URL will be `https://yourusername.github.io/repo-name`
5. Update `SURPRISE_URL` in `js/qr.js` as above

### Option C — Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project folder
3. Follow the prompts — no config needed for a static site
4. Update `SURPRISE_URL` in `js/qr.js` with your Vercel URL

---

## 📱 Making the QR Code Work on Her Phone

The QR code on `index.html` points to `surprise.html`. For it to work when she scans it on her phone:

1. **Deploy the site** using one of the methods above
2. Open `js/qr.js` and set:

```js
const SURPRISE_URL = "https://YOUR-DEPLOYED-URL/surprise.html";
```

3. Re-deploy with the updated file
4. Print or display `index.html` on your screen/a printed card for her to scan

> **Testing locally:** When running from `localhost`, the QR code will point to your local URL — that's fine for testing on the same Wi-Fi, but won't work from a different network.

---

## 🌐 Running Locally

Just open `index.html` or `surprise.html` directly in your browser — no server needed for most features. For best results (especially for some CDN libraries), serve from a simple HTTP server:

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Then open `http://localhost:8080`

---

## 🎨 Design System

The site uses CSS variables for the entire colour palette. To change the colour scheme, edit the `:root` block in `css/style.css`:

| Variable | Colour | Usage |
|---|---|---|
| `--off-white` | `#FFF8F3` | Page background |
| `--peach` | `#FFD8C2` | Primary accent |
| `--soft-peach` | `#FFC9B0` | Buttons, gradients |
| `--blush-rose` | `#F7C6C7` | Secondary accent |
| `--deep-brown` | `#5A4038` | Headings, body text |
| `--accent-gold` | `#D9A38F` | Rose-gold accents |

---

## ✅ Personalisation Checklist

Before you share the site, make sure you've:

- [ ] Edited **`CONFIG.HER_NAME`** in `main.js`
- [ ] Edited **`CONFIG.MY_NAME`** in `main.js`
- [ ] Edited **`CONFIG.NICKNAME`** in `main.js`
- [ ] Set **`CONFIG.BIRTHDAY_DATE`** (display string)
- [ ] Set **`CONFIG.RELATIONSHIP_START_DATE`** (ISO format for counter)
- [ ] Written your **`CONFIG.BIRTHDAY_MESSAGE`** (love letter text)
- [ ] Written her **`CONFIG.REASONS`** (13 reasons, one per card)
- [ ] Written **`CONFIG.CAPTIONS`** (one caption per photo)
- [ ] Added your **`CONFIG.TIMELINE`** milestones
- [ ] Written **`CONFIG.SECRET_MESSAGE`**
- [ ] Added **13 photos** as `photo1.jpg … photo13.jpg` to `assets/images/`
- [ ] Added **music** as `song.mp3` to `assets/music/` (optional)
- [ ] Deployed the site and updated **`SURPRISE_URL`** in `qr.js`
- [ ] Tested on a real phone 📱

---

## 💡 Tips

- **Performance:** Keep images under 300 KB and use JPEG format for photos
- **Privacy:** Set GitHub repo to **private** if you want to keep it secret until her birthday
- **Custom domain:** Netlify and Vercel both allow free custom domains (e.g., `happybirthdaymia.netlify.app`)
- **Sharing:** You can text her the `surprise.html` URL directly — the QR on `index.html` is just a cute physical delivery method

---

*Made with 🩷 — because she deserves everything beautiful.*
