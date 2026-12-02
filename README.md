# FOREVER ✦ Premium Cinematic Birthday Surprise Website

An ultra-premium, romantic, interactive birthday surprise website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

Inspired by the reference experience with 3D flapping butterflies, interactive memory garden, dodging playful buttons, interactive love trivia, 3D gift box unwrap, typewriter letter animation, fireworks celebration, and dedicated music player.

---

## 🌟 Features & Sequence

1. **Screen 1 – Cinematic Intro**: Deep galaxy background with twinkling stars, drifting sakura petals, floating hearts, glowing typography, and enter CTA.
2. **Screen 2 – Birthday Countdown**: Real-time live countdown calculating days, hours, minutes, and seconds to the birthday date with celebratory state handling.
3. **Screen 3 – Birthday Welcome Greeting**: Cursive greeting popup with neon heart pulse and staggered heartfelt message reveal.
4. **Screen 4 – Special Messages (Memory Garden)**: 5 interactive 3D butterflies with realistic flapping wings fluttering across the screen. Clicking or catching butterflies unlocks heartfelt memory cards into a glassmorphism display with an "I LOVE YOU 💖" transition.
5. **Screen 5 – Interactive Surprise & Love Trivia**:
   - Evasive "No 😏" button that playfully dodges cursor and touch with teasing phrases ("Hehe, Nope! 😜", "Think again! 😉", "Only YES allowed! 🥰").
   - "Yes, Forever! 💖" victory card with cute bear sticker and confetti.
   - 5-question interactive trivia with instant cute sticker reactions ("Correct Answer! 💖" / "Answer Wrong! 😭").
6. **Screen 6 – Photo Memories**: Responsive photo carousel with polaroid card styling, memory timestamps, zoomable lightbox modal, and an easy "+ Add Your Photos" feature.
7. **Screen 7 – 3D Gift Box / Surprise Unwrapping**: Interactive 3D gift box with golden ribbon. Clicking triggers an untying animation, particle explosion, and reveals a personal surprise message.
8. **Screen 8 – Personal Letter & Grand Finale**:
   - Magical glass jar holding a secret letter. Tapping opens the parchment with real-time typewriter text animation and a SKIP button.
   - "Love Loop 💖" button launches grand multi-cannon fireworks, confetti showers, and celebratory greeting with replay experience.
9. **Dedicated Floating Music Player**:
   - Play/pause toggle, volume slider, mute option, scrubbable progress bar, dancing neon visualizer bars, and a custom audio file selector.
   - Built-in Web Audio API romantic chime synthesizer fallback if an audio file is unavailable.
   - Follows browser autoplay best practices (starts music only after user clicks "Enter Surprise").

---

## ⚙️ How to Personalize (`src/config/birthday.ts`)

All personal details, photos, dates, questions, and letters are centralized in **one single configuration file**:

```typescript
// Edit: src/config/birthday.ts

export const birthdayConfig = {
  personName: "My Special One",
  birthdayDate: "2026-12-15T00:00:00", // Format: YYYY-MM-DDTHH:mm:ss
  
  // Custom intro, greeting & countdown
  intro: { ... },
  countdown: { ... },
  welcome: { ... },

  // 5 memories for the Memory Garden
  memoryGarden: { ... },

  // Interactive Question & Love Quiz
  interactiveSurprise: { ... },
  quiz: { ... },

  // Photo memories
  gallery: { ... },

  // Personal Letter
  letter: { ... },

  // Music & Theme
  music: {
    defaultAudioPath: "./assets/bgm.mp3",
    trackTitle: "Romantic Piano & Chimes",
  }
};
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deployment (GitHub Pages, Vercel, Netlify)

Vite is configured with `base: './'` in `vite.config.ts`, making this site completely portable. It can be hosted directly on GitHub Pages, Vercel, Netlify, Cloudflare Pages, or any static web server without path issues.

---

Crafted with love and precision.
