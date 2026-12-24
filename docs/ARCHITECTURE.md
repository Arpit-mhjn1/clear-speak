# System Architecture — ClearSpeak

## 1. High-Level Architecture

ClearSpeak uses a **zero-backend static client-first architecture** deployed on Vercel Edge CDN, paired with an **offline Python data extraction pipeline** that builds the 3D gesture dictionary committed to the repository.

```mermaid
flowchart LR
    subgraph Offline["Offline Data Pipeline"]
        VID["Dictionary/*.mp4 (ISL Videos)"] --> EXT["extract.py (OpenCV + MediaPipe HandLandmarker)"]
        EXT --> DICT["isl_dictionary.json (575 Signs x 15 Frames x 21 Landmarks)"]
    end

    subgraph Hosting["Vercel Edge CDN (vercel.json)"]
        STATIC["Static HTML / CSS / JS / Assets"]
    end

    subgraph Client["User Browser Runtime"]
        INDEX["index.html (Hero SVG Beam + Three.js 90k Particle Footer)"]
        APP["app.html (Live Dual-Hand Translator)"]
        TTS["tts.html (Text-to-Speech Utility)"]
        T2S["text-to-sign.html (Generative AI Sign Avatar)"]
        SHELL["Shared App Shell (theme.css + sidebar.js)"]
        LS["Browser localStorage (groqApiKey)"]
    end

    subgraph External["External APIs & CDNs"]
        MP["jsDelivr: @mediapipe/hands, camera_utils, drawing_utils"]
        THREE["jsDelivr / unpkg: three@0.160.0 WebGL"]
        GROQ["Groq API: llama3-8b-8192 (/openai/v1/chat/completions)"]
        SPEECH["Native Web Speech API (window.speechSynthesis)"]
    end

    DICT --> Hosting
    Hosting --> Client
    SHELL --> APP
    SHELL --> TTS
    SHELL --> T2S
    INDEX --> THREE
    APP --> MP
    APP --> SPEECH
    TTS --> SPEECH
    T2S --> MP
    T2S --> GROQ
    T2S --> LS
```

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Markup & Logic** | HTML5, Vanilla ES6+ JavaScript | Page structure, DOM control, canvas/WebGL loops, gesture matching without framework bundle overhead |
| **Styling & Layout** | CSS3 (`theme.css`, Custom Properties, `clamp()`, Flexbox, CSS Grid) | Oceanic dark-mode design system, glassmorphism panels, responsive layouts across desktop and mobile |
| **Typography** | Google Fonts (`Plus Jakarta Sans`, `Playfair Display`) | Clean geometric UI sans-serif paired with editorial italic serif accents |
| **3D & Vector Motion** | `three@0.160.0` (GLSL `ShaderMaterial`), inline SVG (`stroke-dashoffset`, `getPointAtLength`) | ~90,310-particle interactive WebGL footer bust and crimson-thread optical beam animation |
| **Computer Vision (Live)** | `@mediapipe/hands`, `@mediapipe/camera_utils`, `@mediapipe/drawing_utils` | Dual-hand (`maxNumHands: 2`) 21-landmark 3D webcam tracking and wireframe overlay rendering |
| **Generative NLP** | Groq REST API (`llama3-8b-8192`) | English-to-ISL Subject-Object-Verb gloss sequence generation constrained to dictionary keys |
| **Speech Output** | Browser Native Web Speech API (`window.speechSynthesis`) | On-device zero-latency spoken readout for recognized signs and typed text |
| **Offline Data Pipeline** | Python 3.14, OpenCV (`cv2`), MediaPipe Tasks (`HandLandmarker`), NumPy | Concurrent MP4 video frame sampling and wrist-normalized 3D JSON coordinate extraction |
| **Database / State** | Static JSON (`isl_dictionary.json`), Browser `localStorage` | Precomputed gesture dictionary storage and user Groq API key persistence (no live DB server) |
| **Hosting & Delivery** | Vercel Static Hosting (`vercel.json` with `cleanUrls` & immutable JS headers), GitHub (`main`) | Global edge CDN deployment triggered automatically on Git push |

---

## 3. Folder Structure

```text
clear-speak/
├── docs/                       # Single source of truth documentation
│   ├── PRD.md                  # Product Requirements Document
│   ├── ARCHITECTURE.md         # System & data architecture (this file)
│   ├── DESIGN.md               # Visual design system & component specs
│   ├── RULES.md                # AI & human development guardrails
│   ├── TASKS.md                # Phased development tracker
│   └── MEMORY.md               # Living session context & handoff memory
├── index.html                  # Editorial landing page, hero beam SVG, scroll transit & Three.js footer
├── app.html                    # Real-time dual-hand ISL translator + manual TTS panel
├── text-to-sign.html           # Groq AI English-to-ISL gloss translator + wireframe canvas player
├── tts.html                    # Dedicated Text-to-Speech workspace
├── theme.css                   # Shared oceanic CSS variables, navbar, sidebar drawer & glass panels
├── sidebar.js                  # Shared responsive sidebar drawer & mobile backdrop controller
├── footer-bust-data.js         # Lazy-loaded base64 WebP fallback for file:// footer particle sampling
├── isl_dictionary.json         # Extracted 3D ISL coordinate dictionary (575 signs x 15 frames x 21 pts)
├── extract.py                  # Offline OpenCV + MediaPipe Tasks dictionary extractor script
├── add_two_hands.py            # Dataset/feature helper script
├── fix.py / fix_tts.py         # Historical refactor utilities (excluded from Vercel via .vercelignore)
├── config.js                   # Local-only optional GROQ_API_KEY (gitignored & vercelignored)
├── vercel.json                 # Vercel cleanUrls, trailingSlash, and immutable JS Cache-Control config
├── .gitignore                  # Excludes config.js, .vercel, Dictionary/, *.task, *.pptx, temp assets
├── .vercelignore               # Excludes Dictionary/, *.py, *.task, config.js from Vercel deploys
├── hero-hands.jpg              # 1344x756 hero artwork of two etched hands connected by red thread
├── footer-bust.png             # 241x416 RGBA classical marble sculpture with floral crown
├── logo.png                    # ClearSpeak brand icon
├── Screenshot.png              # Original repository preview screenshot
├── Screenshot 2026-12-11 165939.png # Updated UI design screenshot referenced in README.md
└── README.md                   # Public project overview & local setup guide
```

---

## 4. Data Flow

### 4.1 Real-Time Dual-Hand Sign Translation (`app.html`)
1. User clicks `#startButton`; `Camera` (`@mediapipe/camera_utils`) requests webcam access (`640x480`) and streams frames to `hands.send()`.
2. MediaPipe Hands detects up to 2 hands (`multiHandLandmarks`, `multiHandedness`).
3. For each detected hand (`Left` / `Right`), `onResults()` draws `HAND_CONNECTIONS` onto `#canvasElement`, subtracts wrist coordinates (`landmarks[0]`) from all 21 landmarks, and pushes the normalized frame into `frameBuffer[handedness]` (sliding window of `GESTURE_THRESHOLD / 2 = 15` frames).
4. `matchDynamicGesture()` computes average 3D Euclidean distance across the 15-frame window against all 575 entries in `isl_dictionary.json` (accepting `bestScore < 0.15`); if none match, `recognizeStaticGesture()` evaluates finger-joint thresholds (`Good`, `Hello`, `Stop`).
5. Holding a matched gesture for `GESTURE_THRESHOLD` (30 consecutive frames) invokes `triggerAction()`, appending the formatted sign text to `#transcript` and speaking it via `window.speechSynthesis`.

### 4.2 Generative Text-to-Sign (`text-to-sign.html`)
1. Page loads `isl_dictionary.json` and constructs a lowercase lookup map (`window.lowerDict`).
2. User enters English prose in `#textInput` and clicks `#generateBtn`.
3. Client resolves API key from `GROQ_API_KEY` (`config.js`) or `localStorage.getItem('groqApiKey')` (prompting once if missing), then calls `POST https://api.groq.com/openai/v1/chat/completions` (`model: "llama3-8b-8192"`, `temperature: 0.2`) with the full list of dictionary keys embedded in the system prompt.
4. Returned gloss words are tokenized; exact matches queue 15 landmark frames from `window.lowerDict`, while `[WORD]` or unknown tokens queue individual letter animations (`A–Z`).
5. Animation loop renders normalized coordinates scaled `1.5x` centered on `#avatarCanvas` (`640x480`) at `60ms` per frame with `300ms` gaps between words.

### 4.3 Interactive Three.js Footer Bust (`index.html`)
1. Inline footer script evaluates capability guards (`innerWidth <= 820`, `(hover: none) and (pointer: coarse)`, `hardwareConcurrency <= 2`, `deviceMemory <= 1`, `saveData`, `prefers-reduced-motion: reduce`) and probes WebGL support on a throwaway canvas.
2. If capable, dynamically injects `three@0.160.0` (`cdn.jsdelivr.net`, fallback `unpkg.com`).
3. `sampleBustPixels()` draws `footer-bust.png` onto a `314x542` offscreen 2D canvas and reads RGBA pixels. On `file://` `SecurityError`, it dynamically injects `footer-bust-data.js` and reads from a clean canvas.
4. Opaque pixels (`alpha > 20`, ~90,310 particles) populate `Float32Array` position, color, alpha, seed, and swirl buffers rendered via `THREE.ShaderMaterial` inside an aspect-true orthographic camera padded by `56px` bleed.
5. `IntersectionObserver` triggers a one-time assembly settle when scrolled into view, then sleeps `requestAnimationFrame` (`rafId = null`) until `pointermove`, `pointerenter`, or `resize` wakes it.

---

## 5. Database Schema Overview

ClearSpeak **does not currently use a live backend database or user authentication**. Application state is split between a static JSON asset and browser storage:

### 5.1 Gesture Dictionary JSON Schema (`isl_dictionary.json`)
- **Format:** Key-value JSON dictionary (`575` top-level sign keys, e.g., `"Hello"`, `"Adjustable_Wrench"`, `"A"`).
- **Value Structure:** `Array<Frame>` where `Frame` count = `15`, and each `Frame` = `Array<Landmark>` (`21` objects):
  ```json
  {
    "Sign_Name": [
      [
        { "x": 0.0, "y": 0.0, "z": 0.0 },
        { "x": -0.041, "y": -0.082, "z": -0.015 }
      ]
    ]
  }
  ```
- Coordinates `(x, y, z)` are wrist-relative offsets (`lm - landmarks[0]`).

### 5.2 Client Browser Storage (`localStorage`)
| Key | Type | Scope | Purpose |
| :--- | :--- | :--- | :--- |
| `groqApiKey` | `string` | Origin (`text-to-sign.html`) | Stores user-entered Groq API key when local `config.js` is absent |

*(Post-MVP database/auth plans are documented in Section 8.)*

---

## 6. Key Architectural Decisions

| Decision | Rationale |
| :--- | :--- |
| **Zero-Build Static HTML/CSS/JS** | Eliminates bundler complexity and deploys instantaneously on Vercel with native browser ES modules/CDN scripts |
| **Wrist-Normalized 15-Frame Templates** | Makes recognition translation-invariant regardless of where the user's hands appear in the camera frame |
| **Client-Side Groq Calls with Local Fallback** | Enables fast hackathon/MVP prototyping without hosting backend servers; reversible cleanly via a Vercel Serverless proxy later |
| **Separate Throwaway Canvas for WebGL Probing** | Prevents locking `footerBustCanvas` context attributes before `THREE.WebGLRenderer` initializes with `{ alpha: true, antialias: false }` |
| **Lazy `footer-bust-data.js` Script Fallback** | Keeps HTTP/Vercel loads lean (`footer-bust-data.js` is never requested online) while guaranteeing full particle functionality when opened directly via `file://` |

---

## 7. Security Considerations

- **API Key Hygiene:** `config.js` is listed in both `.gitignore` and `.vercelignore` so local developer keys are never deployed publicly on Vercel or committed to Git. Public users enter their own key into `localStorage`.
- **XSS / DOM Safety:** UI output uses `.innerText` rather than `.innerHTML` for transcripts (`#transcript`) and recognized sign titles (`#currentWordDisplay`), preventing HTML injection from model responses or gesture labels.
- **External Script Subresource & Links:** External `target="_blank"` links include `rel="noopener noreferrer"`.
- **Planned Hardening:** Production scaling requires moving `https://api.groq.com/openai/v1/chat/completions` into a Vercel Serverless Function (`/api/translate`) using server-side `process.env.GROQ_API_KEY` + rate limiting.

---

## 8. Scalability & Future Plans

- **Vercel Edge + Compression:** `vercel.json` serves clean URLs (`cleanUrls: true`, `trailingSlash: false`) and immutable 1-year `Cache-Control` headers for `.js` assets.
- **Dictionary Partitioning (Future):** Split `isl_dictionary.json` (14.7 MB) into lightweight metadata + quantized/gzipped binary buffers or IndexedDB caching to reduce repeat load times.
- **Optional Auth & Database Layer (Future):** Introduce Supabase Auth + Postgres (`users`, `saved_phrases`, `custom_signs`) and a `/api/translate` Serverless Function when personalized accounts are prioritized.

---

## 9. External Services & Integrations

| Service / CDN | Endpoint / Package | Usage |
| :--- | :--- | :--- |
| **Vercel** | `https://clear-speak-iota.vercel.app` | Static hosting & automatic Git deploy pipeline |
| **GitHub** | `https://github.com/Arpit-mhjn1/clear-speak` | Source control (`main` branch) |
| **jsDelivr CDN** | `@mediapipe/hands`, `camera_utils`, `control_utils`, `drawing_utils`, `three@0.160.0` | Live hand tracking & Three.js WebGL engine |
| **unpkg CDN** | `three@0.160.0/build/three.min.js` | Automatic runtime fallback if jsDelivr fails for footer particles |
| **Groq Cloud API** | `https://api.groq.com/openai/v1/chat/completions` | English-to-ISL gloss generation (`llama3-8b-8192`) |
| **Google Fonts** | `Playfair Display`, `Plus Jakarta Sans` | Web typography |
| **Google Drive** | Public shared ISL dataset folder | External browseable video dataset linked from landing cards & sidebar |

---

## 10. Environment Setup

### 10.1 Running Locally (Web App)
No build step or package installation is required for the web application:
```bash
git clone https://github.com/Arpit-mhjn1/clear-speak.git
cd clear-speak
python -m http.server 8000
# Open http://localhost:8000 in Google Chrome or Edge
```
*(Note: Opening `index.html` directly via `file://` works for the landing page and Three.js footer particle bust thanks to `footer-bust-data.js`, but `fetch('isl_dictionary.json')` in `app.html` and `text-to-sign.html` requires serving over `http://localhost`.)*

### 10.2 Local Groq Key (Optional)
Create `config.js` in the project root (automatically ignored by Git and Vercel):
```js
const GROQ_API_KEY = "your_groq_api_key_here";
```
If omitted, `text-to-sign.html` prompts the user and persists their key in `localStorage`.

### 10.3 Planned Future `.env` Variables (When Migrating to Serverless Proxy)
```env
GROQ_API_KEY=gsk_...
```

### 10.4 Running the Offline Dictionary Extractor (Optional)
Requires Python with `opencv-python`, `mediapipe`, `numpy`, and `hand_landmarker.task` plus video files in `Dictionary/`:
```bash
python extract.py
```

---

## 11. Summary

ClearSpeak combines zero-build browser-native AI (`MediaPipe Hands`, `Web Speech API`, `Three.js`), a lightweight Groq LLM grammar layer (`llama3-8b-8192`), and a distilled 575-sign 3D spatial dictionary (`isl_dictionary.json`) on Vercel Edge hosting—delivering fast, bidirectional ISL translation and visual craft with minimal infrastructure complexity.
