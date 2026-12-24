# 🌟 ClearSpeak: AI-Powered Indian Sign Language Interpreter

> **Bridging the communication gap with Real-Time Sign Language Translation & Generative Avatar Synthesis.**

[![Vercel Deployment](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)](https://clear-speak-iota.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repo-181717?style=for-the-badge&logo=github)](https://github.com/Arpit-mhjn1/clear-speak)

🔗 **Live Production URL:** [https://clear-speak-iota.vercel.app](https://clear-speak-iota.vercel.app)

---

<p align="center">
  <img src="Screenshot 2026-12-11 165939.png" alt="ClearSpeak Homepage" width="100%">
</p>

---

## 🎯 The Mission
Over **430 million people worldwide** experience disabling hearing loss. Traditional communication requires human interpreters or slow typing. **ClearSpeak** transforms standard webcams into intelligent, bidirectional sign interpreters that run directly in the browser with sub-second latency.

---

## 🚀 Key Features

1. **📹 Real-Time Dual-Hand Sign Translation (`app.html`)**:
   - Leverages **Google MediaPipe** to simultaneously track both hands across 21 distinct 3D landmarks in real time.
   - Normalizes wrist relative coordinates and buffers gesture frames to translate Indian Sign Language (ISL) gestures into real-time spoken voice and text.

2. **✨ Generative AI Avatar (`text-to-sign.html`)**:
   - Converts English sentences into authentic Indian Sign Language (Subject-Object-Verb) gloss sequences using **Groq (Llama-3-8B)**.
   - Smoothly animates hand trajectories from a pre-extracted 3D spatial dictionary on an HTML5 canvas wireframe avatar.

3. **🔊 Dedicated Text-to-Speech Engine (`tts.html`)**:
   - Built using the native **Web Speech API** for crisp, zero-latency, on-device voice readout.

4. **🎨 Editorial Hero & Red-Thread Optical Animation (`index.html`)**:
   - Features a full-bleed sticky hand showcase (`hero-hands.jpg`) with an animated crimson light beam and spark traveling along pixel-extracted SVG cubic-Bezier thread coordinates.
   - Includes a scroll-driven staggered upward text transition on desktop while keeping the hand illustration pinned, followed by a 4-card Connected Suite grid, Pre-Footer CTA banner, and structured site footer.

5. **🌌 Interactive Three.js Particle Footer (`index.html`, `footer-bust-data.js`)**:
   - Transforms the footer marble bust (`footer-bust.png`) into an interactive **~90,000-particle** WebGL field using **Three.js (`r160`)** and custom GLSL shaders.
   - Particles scatter fluidly around the cursor with radial repulsion, swirl, and swipe momentum, then spring smoothly back into place and sleep the render loop via `IntersectionObserver` when idle.
   - Automatically falls back to the static image on mobile (`<= 820px` / touch-only), low-powered devices, or `prefers-reduced-motion: reduce`, and includes a local `file://` pixel-readback fallback (`footer-bust-data.js`).

6. **📱 Fully Relative & Responsive UI**:
   - Fluid typography (`clamp()`), dynamic flexbox/grid panels, and mobile-friendly drawer navigation designed for desktop monitors, laptops, and mobile devices.

---

## 🛠️ Tech Stack & Dependencies

- **Frontend**: HTML5, Vanilla JavaScript, CSS3 (Fluid `clamp()` & CSS custom properties, `Playfair Display` & `Plus Jakarta Sans`).
- **3D & Motion**: Three.js (`three@0.160.0`) WebGL/GLSL particle shaders, SVG cubic-Bezier optical beam animation, `IntersectionObserver`.
- **Vision & Landmark Tracking**: `@mediapipe/camera_utils`, `@mediapipe/hands`, `@mediapipe/drawing_utils`.
- **Generative Language Model**: [Groq API](https://groq.com) running `llama3-8b-8192`.
- **Speech Synthesis**: Browser Native `window.speechSynthesis`.
- **Data Pipeline**: Python 3.14, OpenCV, MediaPipe Tasks (`HandLandmarker`), NumPy.
- **Hosting**: Deployed on **Vercel** with global edge CDN caching.

---

## 📚 Project Documentation

All product specifications, architecture decisions, design tokens, engineering rules, and tracking live in the `docs/` single source of truth:

- **[Product Requirements (`docs/PRD.md`)](./docs/PRD.md)** — Product overview, target users, MVP scope, success metrics, and post-MVP roadmap.
- **[System Architecture (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md)** — Runtime data flows, offline landmark pipeline, JSON schema, and Vercel setup.
- **[Design System (`docs/DESIGN.md`)](./docs/DESIGN.md)** — Oceanic palette tokens, typography scale, glass UI components, and responsive breakpoints.
- **[Development Rules (`docs/RULES.md`)](./docs/RULES.md)** — Human and AI engineering guardrails, accessibility standards, key hygiene, and Definition of Done.
- **[Task Breakdown (`docs/TASKS.md`)](./docs/TASKS.md)** — Phased development tracker (`33 / 39` tasks completed, `100%` of core MVP live).
- **[Project Memory (`docs/MEMORY.md`)](./docs/MEMORY.md)** — Living handoff context, known issues, key architectural decisions, and changelog.

---

## 💻 Local Setup & Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Arpit-mhjn1/clear-speak.git
   cd clear-speak
   ```

2. **Run with any local HTTP server:**
   ```bash
   python -m http.server 8000
   ```
   Open `http://localhost:8000` in Google Chrome or any modern browser.

---

## 👥 Team Logic Lords
Developed by:
- **Arpit Mahajan**
- **Mannat Sharma**
- **Devanshu Thakur**
- **Akshita**
