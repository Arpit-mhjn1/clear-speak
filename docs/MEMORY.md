# Project Memory & Session Context — ClearSpeak

| Field | Value |
| :--- | :--- |
| **Last Updated** | `2026-12-24` |
| **Current Phase** | `Phase 9 Completed — Documentation Suite Established (Core MVP 100% Live)` |
| **Overall Progress %** | `84.6%` (`33 / 39` total tracked tasks; `100%` of Core MVP features live) |
| **Project Status** | Live in Production (`https://clear-speak-iota.vercel.app`) — Ready for Post-MVP Roadmap |

---

## 1. Current Status

- [x] Core bidirectional ISL web suite live on Vercel (`index.html`, `app.html`, `text-to-sign.html`, `tts.html`).
- [x] 575-sign wrist-normalized 3D dictionary generated and integrated (`isl_dictionary.json`).
- [x] Editorial oceanic UI (`theme.css`), sticky hero hands with red-thread SVG optical beam, and staggered scroll transit deployed (`593d4e5`).
- [x] Interactive ~90,310-particle Three.js WebGL footer sculpture + `file://` WebP fallback (`footer-bust-data.js`) deployed (`21cd94f`).
- [x] `README.md` updated and pushed (`d86e39b`).
- [x] Standardized `docs/` single-source-of-truth folder created locally (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `MEMORY.md`) — pending commit/push if user requests.
- [ ] Post-MVP enhancements (`11.1`–`11.5`, `2.3`) remain unstarted in backlog.

---

## 2. Completed Tasks

| # | Task | Completed On | Notes |
| :---: | :--- | :---: | :--- |
| `1.1–1.4` | App shell, `theme.css`, `sidebar.js`, `vercel.json`, ignore rules | `2026-10-15` | Deployed clean URLs & mobile drawer navigation |
| `3.1–3.4` | Dual-hand MediaPipe translator (`app.html`) + Web Speech TTS | `2026-10-09` | 2-hand 21-landmark detection, 15-frame buffer, static heuristics |
| `4.1–4.3` | Concurrent landmark pipeline (`extract.py`) & `isl_dictionary.json` | `2026-10-09` | 575 extracted ISL signs (`15` frames x `21` pts each) |
| `5.1–5.4` | Generative AI Text-to-Sign (`text-to-sign.html`) with Groq | `2026-10-09` | Uses `llama3-8b-8192` + dictionary-constrained SOV glossing + fingerspelling |
| `6.1–6.2` | Dedicated Text-to-Speech workspace (`tts.html`) | `2026-10-09` | Native `window.speechSynthesis` with `Ctrl/Cmd+Enter` shortcut |
| `7.1–7.4` | Editorial landing page, SVG red-thread beam, scroll transit & footer | `2026-12-11` | Commit `593d4e5` pushed to `main` |
| `8.1–8.4` | Three.js ~90k-particle footer bust + `footer-bust-data.js` fallback | `2026-12-11` | Commit `21cd94f` pushed to `main`; verified on desktop & mobile |
| `9.3` | `README.md` feature & tech stack update | `2026-12-11` | Commit `d86e39b` pushed to `main` |
| `9.4` | Complete `docs/` specification suite (`6` markdown files) | `2026-12-24` | Strictly cross-checked against current workspace files |

---

## 3. In Progress

| # | Task | Started On | Expected Completion | Notes |
| :---: | :--- | :---: | :---: | :--- |
| — | *None* | — | — | Pending user decision on committing `docs/` or starting Phase 11 items |

---

## 4. Upcoming Tasks

- Commit and push `docs/` (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `MEMORY.md`) once reviewed/requested by user.
- Evaluate **Phase 11.1**: Whether to convert the landing hero image (`hero-hands.jpg`) into a 2.5D depth-mapped Three.js relief or full `.glb` 3D hand rig.
- Plan **Phase 11.2 / 2.3**: Move Groq API calls (`text-to-sign.html`) behind a `/api/translate` Vercel Serverless Function so production visitors don't need their own Groq API key.

---

## 5. Important Context

- **Architecture Style:** Pure static HTML/CSS/Vanilla JS with CDN-loaded runtime libraries (`@mediapipe/*`, `three@0.160.0`) and zero build step (`vercel.json` serves directly from repo root).
- **Critical WebGL Detail (`index.html`):** Always probe WebGL on a separate throwaway canvas (`probeCanvas`) before initializing `THREE.WebGLRenderer({ canvas: canvasEl })`, and always allocate a fresh offscreen `<canvas>` if `getImageData` hits a `file://` taint error before drawing `footer-bust-data.js`.
- **Hardware & Mobile Gates (`index.html`):** Footer particles intentionally turn off on `innerWidth <= 820`, `(hover: none) and (pointer: coarse)`, `hardwareConcurrency <= 2`, `deviceMemory <= 1`, `saveData`, and `prefers-reduced-motion: reduce`, preserving `footer-bust.png`.
- **Secrets Protection:** `config.js` is excluded in both `.gitignore` and `.vercelignore`. Never copy real `gsk_...` strings into HTML, `README.md`, or `docs/`.
- **Dictionary Size Note:** `isl_dictionary.json` is ~14.7 MB (`575` signs) and is fetched only by `app.html` and `text-to-sign.html` (never loaded on `index.html`).

---

## 6. Known Issues

- **Reduced-Motion Automated Test Gap:** `page.emulateMedia()` is unsupported in the sandbox browser verification runner, so while desktop (`1280x800`) and mobile (`390x844`) visual states were verified end-to-end, `prefers-reduced-motion: reduce` relied on code-path inspection (`window.matchMedia('(prefers-reduced-motion: reduce)').matches` early exit).
- **Public Groq Key UX:** Without a local `config.js` or user-supplied key in `localStorage`, public visitors on `clear-speak-iota.vercel.app` receive a one-time `prompt()` for a Groq API key when using `text-to-sign.html`.
- **Single-Sentence Client Dictionary Load:** `isl_dictionary.json` (~14.7 MB) downloads unchunked on initial visit to `app.html` or `text-to-sign.html`.

---

## 7. Decisions & Notes

- `2026-12-11`: Chose `sampleW = 314` (`90,310` particles) with `56px` CSS bleed, deterministic sub-cell jitter (to eliminate grid moiré), and idle `requestAnimationFrame` sleep so rest CPU/GPU cost drops to `0%`.
- `2026-12-11`: Chose dynamic lazy loading of `footer-bust-data.js` (24.3 KB WebP data URI) triggered solely on `getImageData` `SecurityError`, keeping HTTP/Vercel page weight unaffected while supporting double-clicked local `file://` opens.
- `2026-12-20`: Advised user on converting `hero-hands.jpg` to 3D — recommended 2.5D depth-mapped Three.js relief if keeping the exact etched style, or rigged `.glb` hand meshes if full 360° orbit / finger animation is desired.
- `2026-12-24`: User confirmed `docs/` should reflect ClearSpeak's **actual live codebase, design tokens, and real progress** rather than an empty greenfield template.

---

## 8. Useful Links

- **Live Production App:** https://clear-speak-iota.vercel.app
- **GitHub Repository:** https://github.com/Arpit-mhjn1/clear-speak
- **ISL Video Dataset (Google Drive):** https://drive.google.com/drive/folders/1U-Pr4r1-cupgNOOq9NH_uTsQnPSVEKco
- **Specification Docs:** [PRD.md](./PRD.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [DESIGN.md](./DESIGN.md) · [RULES.md](./RULES.md) · [TASKS.md](./TASKS.md)

---

## 9. Next Steps

1. Review the newly generated `docs/` suite and confirm if you want to commit and push `docs/` to `origin/main`.
2. Decide on the next engineering milestone from `TASKS.md` Phase 11 (e.g., **11.1** 2.5D/3D hero hands conversion or **11.2** Vercel Serverless `/api/translate` proxy).

---

## 10. Change Log

| Date | Author / Session | Summary |
| :--- | :--- | :--- |
| `2026-12-24` | AI Documentation Lead & Team Logic Lords | Created complete `docs/` Single Source of Truth (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `MEMORY.md`) synced to commit `d86e39b` |
| `2026-12-11` | Arpit Mahajan / AI Session | Updated `README.md` (`d86e39b`), shipped Three.js ~90k-particle footer bust & `footer-bust-data.js` (`21cd94f`), shipped footer layout (`593d4e5`) |
| `2026-12-10` | Arpit Mahajan / AI Session | Shipped oceanic hero redesign (`theme.css`), red-thread SVG optical beam, sticky hands showcase & scroll text transit |
| `2026-10-09` | Team Logic Lords | Added dual-hand MediaPipe tracking, Groq Text-to-Sign (`llama3-8b-8192`), `extract.py` pipeline (`575` signs), and `tts.html` |
