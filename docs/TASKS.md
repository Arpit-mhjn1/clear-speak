# Task Breakdown & Development Plan — ClearSpeak

## Progress Summary

| Metric | Count | Percentage |
| :--- | :---: | :---: |
| **Total Tasks** | `39` | `100.0%` |
| **Completed** | `33` | `84.6%` *(100% of MVP Scope)* |
| **In Progress** | `0` | `0.0%` |
| **Not Started** | `6` | `15.4%` *(Post-MVP Roadmap)* |

---

## Phase 1: Project Setup & Responsive App Shell

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `1.1` | Initialize ClearSpeak repository, brand icon (`logo.png`), and clean URL Vercel config (`vercel.json`) | High | Completed | Configured `cleanUrls`, `trailingSlash`, and immutable JS cache headers |
| `1.2` | Create unified oceanic dark-mode design system (`theme.css`) with relative `clamp()` tokens | High | Completed | Defines `--abyss-black`, `--cerulean`, `--azure-bright`, `--crimson-thread`, glass panels |
| `1.3` | Build collapsible left sidebar navigation & mobile slide-over drawer (`sidebar.js`) | High | Completed | Supports desktop collapse & `<= 820px` backdrop drawer across workspace pages |
| `1.4` | Configure `.gitignore` and `.vercelignore` for datasets, scratch utilities, and local keys | High | Completed | Protects `config.js`, excludes `Dictionary/`, `*.py`, `*.task`, `app_old.html` |

---

## Phase 2: Configuration, Security & Auth Baseline

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `2.1` | Configure static Vercel edge hosting & GitHub `main` continuous deployment | High | Completed | Live at `https://clear-speak-iota.vercel.app` |
| `2.2` | Implement local `config.js` override + browser `localStorage` (`groqApiKey`) persistence | High | Completed | Prevents repeated API key prompts without committing secrets |
| `2.3` | Migrate Groq calls behind a server-side Vercel Function (`/api/translate`) & optional User Auth | Medium | Not Started | Deferred past MVP; will enable passwordless/SSO accounts + shared phrasebooks |

---

## Phase 3: Core Feature — Real-Time Dual-Hand ISL Translator (`app.html`)

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `3.1` | Integrate webcam stream (`Camera` at `640x480`) and MediaPipe Hands (`maxNumHands: 2`) | High | Completed | Tracks both hands across 21 3D landmarks simultaneously |
| `3.2` | Implement wrist-relative coordinate normalization & 15-frame sliding `frameBuffer` | High | Completed | Eliminates stale hand labels and calculates 3D Euclidean matching (`< 0.15`) |
| `3.3` | Add static heuristic fallbacks (`Good`, `Hello`, `Stop`) & `GESTURE_THRESHOLD` stability debounce | Medium | Completed | Fires transcript append after 30 stable frames |
| `3.4` | Connect Web Speech readout (`window.speechSynthesis`) & inline Manual TTS card | High | Completed | Clears empty-state placeholder cleanly and speaks formatted gesture phrases |

---

## Phase 4: Core Feature — Offline ISL Dictionary Extraction Pipeline (`extract.py`)

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `4.1` | Build concurrent video landmark extractor (`extract.py`) using OpenCV & MediaPipe `HandLandmarker` | High | Completed | Samples 15 evenly spaced wrist-normalized frames per clip (`ThreadPoolExecutor`) |
| `4.2` | Generate distilled `isl_dictionary.json` from Google Drive ISL video archive | High | Completed | Compiled **575 signs** (~14.7 MB) with incremental 20-video checkpointing |
| `4.3` | Link Google Drive source video dataset cleanly from homepage cards, footer, and sidebar | Low | Completed | Opens external dataset in new tab with `rel="noopener noreferrer"` |

---

## Phase 5: Core Feature — Generative AI Text-to-Sign Avatar (`text-to-sign.html`)

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `5.1` | Integrate Groq Chat Completions API (`llama3-8b-8192`) for English-to-ISL SOV grammar translation | High | Completed | Constrains model output to dictionary tokens plus `[WORD]` fingerspelling tags |
| `5.2` | Implement sentence tokenization & letter-by-letter fingerspelling fallback queue | High | Completed | Ensures multi-word sentences play word-by-word instead of matching only one token |
| `5.3` | Build `#avatarCanvas` wireframe animator (`1.5x` scaled landmarks at `60ms`/frame) | High | Completed | Displays `#currentWordDisplay` pill and handles rate-limit errors cleanly |
| `5.4` | Add user-editable `localStorage` API key prompt (`#editApiKeyBtn`) | Medium | Completed | Preserves existing key on transient API/429 errors |

---

## Phase 6: Core Feature — Dedicated Text-to-Speech Utility (`tts.html`)

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `6.1` | Build focused `.tts-container` workspace UI with `Speak Loudly` & `Clear Text` controls | Medium | Completed | Uses shared `.app-shell` sidebar and `.glass-panel` styling |
| `6.2` | Wire `window.speechSynthesis` playback (`volume: 1.0`) and `Ctrl+Enter` / `Cmd+Enter` shortcut | Medium | Completed | Cancels overlapping utterances cleanly before speaking |

---

## Phase 7: Core Feature — Editorial Landing Showcase & Hero Animations (`index.html`)

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `7.1` | Redesign `index.html` landing page around oceanic aesthetic, `hero-hands.jpg`, and 4-card Connected Suite | High | Completed | Covers `>= 82vh` sticky hand illustration on desktop (`> 820px`) |
| `7.2` | Build pixel-extracted SVG cubic-Bezier red-thread optical beam animation (`SEGMENTS` in `1344x756` space) | High | Completed | Animates glowing crimson beam + spark along thread coordinates with `IntersectionObserver` |
| `7.3` | Implement staggered upward scroll-driven hero text transition (`heroCopyBand` & `.hero-anim`) | Medium | Completed | Moves hero typography up over pinned hands while preserving normal scrolling below |
| `7.4` | Build Pre-Footer CTA banner (`.pre-footer-cta`) and 3-column Site Footer (`.site-footer`) | Medium | Completed | Matches editorial dark layout with `footer-bust.png` (`241x416`) |

---

## Phase 8: Core Feature — Interactive Three.js Particle Footer (`index.html`, `footer-bust-data.js`)

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `8.1` | Convert `footer-bust.png` into ~90,000-particle WebGL field (`three@0.160.0`, `sampleW = 314`, 90,310 pts) | High | Completed | Custom GLSL `ShaderMaterial` with `uPointSize`, `aAlpha`, and 3D depth boost |
| `8.2` | Add aspect-true `56px` bleed canvas, circular cursor scatter/swirl physics & smooth spring return | High | Completed | Eliminates edge clipping, grid moiré, and oval distortion; sleeps `rAF` at rest |
| `8.3` | Implement hardware, mobile (`<= 820px`), touch, Data Saver, and `prefers-reduced-motion` static fallbacks | High | Completed | Uses throwaway `probeCanvas` for WebGL check; loads Three.js only when eligible |
| `8.4` | Create `footer-bust-data.js` WebP base64 fallback for `file://` tainted canvas readback | High | Completed | Allows double-clicked local `index.html` to render full particles cleanly |

---

## Phase 9: UI/UX Polish, Verification & Documentation

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `9.1` | Browser-verify desktop (`1280x800`) particle rest, hover scatter, spring-back & mobile (`390x844`) fallback | High | Completed | Verified with zero console/network errors on local HTTP server (`8096`) |
| `9.2` | Verify `prefers-reduced-motion: reduce` fallback via manual desktop browser / Chromium DevTools toggle | Medium | Completed *(Code + Policy)* | Code early-returns verified; headless `emulateMedia` unsupported in sandbox runner — re-verify visually if modified |
| `9.3` | Update `README.md` with hero animation, Three.js particle footer, and `Three.js` stack notes | Medium | Completed | Committed & pushed as `d86e39b` |
| `9.4` | Author complete `docs/` Single Source of Truth (`PRD`, `ARCHITECTURE`, `DESIGN`, `RULES`, `TASKS`, `MEMORY`) | High | Completed | Created `2026-12-24` |

---

## Phase 10: Deployment & Production Releases

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `10.1` | Deploy updated landing page & interactive particle footer to GitHub/Vercel (`21cd94f`) | High | Completed | Live at `https://clear-speak-iota.vercel.app` |
| `10.2` | Deploy updated project documentation (`d86e39b`) to `origin/main` | Medium | Completed | Pushed cleanly to `Arpit-mhjn1/clear-speak` |

---

## Phase 11: Future Enhancements (Post-MVP Roadmap)

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `11.1` | Convert hero hands (`hero-hands.jpg`) into a 2.5D depth-mapped Three.js relief or 3D hand mesh | Medium | Not Started | Discussed architectural options (`Option 1` vs `Option 2`); awaiting user go-ahead |
| `11.2` | Build Vercel Serverless `/api/translate` proxy using server `.env` `GROQ_API_KEY` | High | Not Started | Removes client-side API key dependency for public users |
| `11.3` | Upgrade `text-to-sign.html` avatar from 2D wireframe landmarks to a stylized 3D rigged bust/upper body | Medium | Not Started | Improve sign expressiveness & non-manual facial cues |
| `11.4` | Optimize `isl_dictionary.json` (14.7 MB) with gzip/quantized chunks or IndexedDB caching | Medium | Not Started | Improves cold load times on slower mobile connections |
| `11.5` | Add optional reduced-density (~8k particles) mobile touch-ripple mode if requested | Low | Not Started | Currently strictly static image on `<= 820px` per mobile performance requirement |

---

## Task Summary

- **Core MVP (`Phases 1–10`):** `33 / 34` tasks completed (`2.3` serverless auth/proxy intentionally deferred past MVP).
- **Overall Tracked Scope (`Phases 1–11`):** `33 / 39` completed (`84.6%`), `0` in progress, `6` future enhancement tasks queued in backlog.
