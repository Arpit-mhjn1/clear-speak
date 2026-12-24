# Product Requirements Document (PRD) — ClearSpeak

| Field | Value |
| :--- | :--- |
| **Version** | `2.4.0` |
| **Date** | `2026-12-24` |
| **Author** | Team Logic Lords (Arpit Mahajan, Mannat Sharma, Devanshu Thakur, Akshita) |
| **Status** | Live in Production (Active Iteration) |
| **Target Launch** | Initial MVP: October 2026 · Editorial & WebGL Refresh: December 2026 · Production URL: `https://clear-speak-iota.vercel.app` |

---

## 1. Product Overview

**ClearSpeak** is a browser-native, bidirectional Indian Sign Language (ISL) communication suite. It uses real-time computer vision, pre-extracted 3D spatial sign dictionaries, generative AI grammar translation, and on-device speech synthesis to let signers and non-signers converse seamlessly using nothing more than a standard web browser and webcam.

By running hand landmark tracking (`@mediapipe/hands`), WebGL graphics (`three@0.160.0`), and voice synthesis (`window.speechSynthesis`) directly in the client browser—paired with a lightweight Groq LLM (`llama3-8b-8192`) integration for English-to-ISL Subject-Object-Verb (SOV) grammar conversion—ClearSpeak eliminates specialized hardware requirements and installation friction.

---

## 2. Problem Statement

Over **430 million people worldwide** experience disabling hearing loss, yet everyday interactions between Deaf/Hard-of-Hearing individuals who use Indian Sign Language (ISL) and hearing speakers face severe friction:

- Human ISL interpreters are scarce and impractical for spontaneous daily conversations.
- Static text typing slows down in-person dialogue and lacks natural vocal or visual expression.
- Existing sign-translation prototypes often operate in only one direction, fail to handle both hands simultaneously, require heavy local Python/GPU installations, or fail to convert English sentences into natural ISL word order (SOV without stop words).

ClearSpeak solves this by unifying **Sign-to-Speech**, **Text-to-Sign Avatar**, **Text-to-Speech**, and an annotated **ISL Dictionary dataset** inside a single zero-install responsive web application.

---

## 3. Goals

- **Bidirectional Accessibility:** Enable both real-time webcam gesture recognition (`app.html`) and generative sign language animation from typed text (`text-to-sign.html`) in one cohesive suite.
- **Zero-Install Browser Execution:** Run dual-hand 21-landmark detection, wireframe avatar rendering, and Web Speech synthesis directly in Chrome/Edge/Safari on desktop and mobile devices.
- **Authentic ISL Grammar Translation:** Convert English sentences into ISL Subject-Object-Verb gloss sequences using Groq (`llama3-8b-8192`) constrained strictly to verified signs in `isl_dictionary.json` (with automatic fingerspelling fallback).
- **Sub-Second Responsiveness & Fluid Design:** Deliver clean real-time visual feedback, relative `clamp()` responsiveness across viewports, and hardware-aware fallback modes for mobile/low-power devices.
- **Cohesive Brand & Craft:** Present an editorial oceanic aesthetic (`index.html`, `theme.css`) featuring the etched reaching-hands hero with red-thread optical beam animation and an interactive ~90,000-particle Three.js footer sculpture.

---

## 4. Target Users

| Segment | Demographics & Context | Tech Familiarity | Core Needs |
| :--- | :--- | :--- | :--- |
| **Deaf & Hard-of-Hearing ISL Users** | Individuals using Indian Sign Language in classrooms, clinics, public counters, and workplaces | Low to high (everyday smartphone/laptop browser users) | Reliable dual-hand recognition, quick visual feedback on landmarks, clear spoken output for hearing listeners |
| **Hearing Family, Educators & Peers** | Teachers, classmates, service staff, and family members unfamiliar with ISL signs | Low to moderate | Type ordinary English sentences and immediately see animated ISL gestures, plus quick manual speech playback |
| **ISL Learners & Researchers** | Students and accessibility developers studying ISL vocabulary and 3D hand poses | Moderate to high | Access to the underlying multi-hundred-sign video dataset and clean distilled 3D coordinate library (`isl_dictionary.json`) |

---

## 5. Core Features (MVP)

All 6 core features below are currently **implemented and live**:

1. **Real-Time Dual-Hand ISL Translator (`app.html`)**
   - Uses Google MediaPipe Hands (`maxNumHands: 2`, 21 3D landmarks per hand) over live webcam streams (`640x480`).
   - Normalizes coordinates relative to the wrist (`landmarks[0]`), buffers 15-frame temporal sequences per hand (`GESTURE_THRESHOLD / 2`), and matches against `isl_dictionary.json` (575 signs) alongside fast static heuristics (`Good`, `Hello`, `Stop`).
   - Outputs matched phrases into a live transcript panel and reads them aloud automatically via `window.speechSynthesis`, plus includes an inline Manual Text-to-Speech input card.

2. **Generative AI Text-to-Sign Avatar (`text-to-sign.html`)**
   - Accepts English text and sends it to the Groq Chat Completions API (`llama3-8b-8192`) with an ISL SOV grammar prompt constrained to available keys in `isl_dictionary.json`.
   - Plays back 15-frame animated wireframe hand trajectories per gloss at ~16 fps (`60ms` frame interval, `300ms` inter-word pause), falling back cleanly to letter-by-letter fingerspelling for out-of-vocabulary words.
   - Supports local developer keys (`config.js`) and user-editable browser keys stored in `localStorage` (`groqApiKey`).

3. **Dedicated Text-to-Speech Utility (`tts.html`)**
   - Focused distraction-free workspace powered by `window.speechSynthesis` (`volume: 1.0`, `rate: 1.0`, `pitch: 1.0`) with `Ctrl+Enter` / `Cmd+Enter` keyboard shortcut and quick clear controls.

4. **Editorial Landing Showcase & Red-Thread Hero (`index.html`)**
   - Showcases `hero-hands.jpg` at full desktop height (`clamp(540px, 82vh, 960px)`, pinned via `position: sticky`) overlaid with pixel-extracted SVG cubic-Bezier crimson-thread optical beam animations and glowing spark tracking (`1344x756` SVG viewBox).
   - Pairs a staggered upward scroll-driven text transition (`heroCopyBand` + `.hero-anim`) on desktop (`> 820px`) with a 4-card Connected Suite grid, Pre-Footer CTA banner, and structured Site Footer.

5. **Interactive Three.js Particle Footer Sculpture (`index.html`, `footer-bust-data.js`)**
   - Converts `footer-bust.png` into an interactive ~90,000-particle (`sampleW = 314`, ~90,310 opaque pixels) WebGL point field using `three@0.160.0` and custom GLSL shaders.
   - Provides circular cursor scatter with swirl, swipe momentum, 3D z-depth boost, and smooth spring-back rest sleep via `IntersectionObserver`.
   - Automatically preserves the static `footer-bust.png` fallback on mobile (`<= 820px`), touch-only devices, low-powered hardware, Data Saver mode, or `prefers-reduced-motion: reduce`, and resolves `file://` canvas-taint restrictions via `footer-bust-data.js`.

6. **Shared Responsive App Shell & Dictionary Access (`theme.css`, `sidebar.js`, `extract.py`)**
   - Unified collapsible left sidebar drawer with mobile slide-over backdrop (`<= 820px`) across workspace views (`app.html`, `tts.html`, `text-to-sign.html`) and direct linking to the Google Drive ISL dataset.
   - Offline Python/OpenCV/MediaPipe batch extractor (`extract.py`) that compiled 575 ISL signs into `isl_dictionary.json`.

---

## 6. Out of Scope (for MVP)

- Server-side user accounts, login/authentication, or cloud-saved conversation history.
- Server-side API proxy for Groq keys (currently client-managed via `config.js` / `localStorage`).
- Full 3D skinned humanoid body avatar (`Three.js`/Mixamo rig with facial expressions and torso kinematics).
- Bidirectional continuous sentence-level neural sign recognition (beyond 15-frame buffered word matching and static hand heuristics).
- Native iOS/Android mobile apps or offline PWA service worker caching of `isl_dictionary.json` (14.7 MB).

---

## 7. Success Metrics

| Metric | Target | Current Baseline / Verification |
| :--- | :--- | :--- |
| **Gesture Recognition Latency** | < 1.0 s per buffered sign (`15` frames / `30` stability frames) | Client-side MediaPipe + O(N) dictionary distance loop runs per animation frame |
| **Dictionary Coverage** | >= 500 extracted ISL signs | **575 signs** verified in `isl_dictionary.json` |
| **Translation Accuracy Fallback** | 100% playable output for any English input | Covered via Groq synonym mapping + letter-by-letter fingerspelling fallback |
| **Landing Footer Particle Density** | ~90,000 smooth particles on desktop, 0% idle loop CPU | **90,310 particles** sampled at `314x542`; `rAF` sleeps cleanly at rest |
| **Cross-Device Stability** | Zero console/network errors on desktop (`1280x800`) and mobile (`390x844`) | Verified on local server and deployed to Vercel (`clear-speak-iota.vercel.app`) |

---

## 8. Future Enhancements

- **Serverless Groq Proxy (`/api/translate`)**: Move Groq API calls behind a Vercel Serverless Function backed by Vercel Environment Variables so visitors never need to enter an API key.
- **Full 3D / Skinned Sign Avatar**: Upgrade `text-to-sign.html` from 2D wireframe `canvas` landmarks to a stylized 3D bust/upper-body rig capable of dual-hand + non-manual facial markers.
- **2.5D / 3D Hero Hands Upgrade**: Convert `hero-hands.jpg` into a depth-displaced Three.js relief or 3D hand-mesh scene with volumetric red thread.
- **Custom User Sign Recording & Auth**: Allow educators and community contributors to record new signs and store personal phrasebooks in a database (e.g., Supabase Postgres + Auth).
- **Lightweight Mobile Particle Mode**: Optional reduced-density (`~8,000` particles) touch/scroll animation for mobile footer.

---

## 9. Assumptions

- End users run a modern WebGL- and WebRTC-capable browser (Chrome, Edge, Safari, Firefox) with webcam and microphone/speaker access when using `app.html`.
- Internet access is available on initial page load to fetch CDN scripts (`@mediapipe/*`, `three@0.160.0`, Google Fonts) and invoke Groq inference (`api.groq.com`).
- `isl_dictionary.json` (14.7 MB) remains small enough to stream over CDN on desktop broadband without requiring server-side pagination in MVP.

---

## 10. Risks & Mitigations

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| **Client-side Groq API Key Exposure / Rate Limits** | Unauthorized key usage or HTTP 429 failures during demos | Keep `config.js` in `.gitignore` and `.vercelignore`; support user-supplied `localStorage` keys; preserve key on rate-limit errors; migrate to a Vercel Serverless proxy post-MVP |
| **14.7 MB `isl_dictionary.json` Initial Load** | Slow loading on congested mobile networks | Deferred loading only inside `app.html` and `text-to-sign.html` (landing page `index.html` does not download it) |
| **Low-End Hardware / Mobile WebGL Lag** | Dropped frames or battery drain from 90k particles | Device capability gate (`innerWidth <= 820`, touch-only, `hardwareConcurrency <= 2`, `deviceMemory <= 1`, `saveData`, `prefers-reduced-motion`) swaps cleanly to static `footer-bust.png` |
| **Local `file://` Canvas Taint Errors** | Particle sampler blocked when opened directly from disk | Automatic fallback to same-origin `footer-bust-data.js` (`data:image/webp;base64,...`) on fresh `<canvas>` |

---

## 11. Stakeholders

| Name | Role | Area of Ownership |
| :--- | :--- | :--- |
| **Arpit Mahajan** | Team Logic Lords — Lead Developer & Repository Owner | Full-stack integration, GitHub/Vercel deployment, architecture |
| **Mannat Sharma** | Team Logic Lords — Core Contributor | Feature development, ISL dataset curation & testing |
| **Devanshu Thakur** | Team Logic Lords — Core Contributor | Gesture recognition pipeline & application testing |
| **Akshita** | Team Logic Lords — Core Contributor | UI refinement, dictionary workflows & documentation |

---

## 12. Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-10-08` | Team Logic Lords | Initial ClearSpeak homepage, webcam MediaPipe tracking, TTS, and Vercel setup |
| `1.5.0` | `2026-10-09` | Team Logic Lords | Added dual-hand recognition, Text-to-Sign Groq studio, and 575-sign `isl_dictionary.json` |
| `2.0.0` | `2026-12-10` | Team Logic Lords | Editorial oceanic redesign (`theme.css`), sticky hero hands, SVG red-thread beam animation, upward scroll transit |
| `2.3.0` | `2026-12-11` | Team Logic Lords | Pre-Footer CTA, structured Site Footer, Three.js ~90k-particle bust + `footer-bust-data.js` fallback |
| `2.4.0` | `2026-12-24` | Team Logic Lords | Standardized `docs/` single-source-of-truth specification suite created |
