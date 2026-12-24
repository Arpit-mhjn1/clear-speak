# Development Rules — ClearSpeak

Strict collaboration rules for both human engineers and AI coding assistants working in the ClearSpeak repository.

---

## 1. General Principles

- [ ] **Read Context First:** Read `docs/PRD.md`, `docs/ARCHITECTURE.md`, and `docs/DESIGN.md` before designing or implementing any change.
- [ ] **Keep It Simple:** Maintain ClearSpeak's zero-build static architecture (`HTML5` + `Vanilla JS` + `theme.css`) unless a clear architectural upgrade is explicitly approved in `docs/ARCHITECTURE.md`.
- [ ] **DRY (Don't Repeat Yourself):** Reuse shared navigation/drawer behavior (`sidebar.js`), shared CSS variables/components (`theme.css`), and helper functions rather than duplicating styles or scripts per page.
- [ ] **Small, Focused Diffs:** Limit edits strictly to files needed for the requested task. Never refactor unrelated sections or modify `README.md`, `.gitignore`, or `vercel.json` unnecessarily.
- [ ] **Verify Behavior Live:** Never declare a UI, animation, WebGL, or API change finished without verifying it in a real browser (`http://localhost`) and checking console/network logs.

---

## 2. Technology & Coding Standards

| Area | Standard / Guardrail |
| :--- | :--- |
| **Language** | Vanilla ES6+ JavaScript (`const`/`let`, `async`/`await`, strict IIFE/module scoping to avoid global pollution); Python 3.x for `extract.py` |
| **Framework** | None (intentionally framework-free static HTML + JS pages); third-party runtime libraries loaded cleanly via pinned CDN URLs |
| **Styling** | Semantic CSS custom properties in `theme.css`; fluid responsiveness via `clamp()`, Flexbox, and CSS Grid (`theme.css` first, page-specific CSS inside `<style>` only when view-exclusive) |
| **Linting & Syntax** | Zero console errors or uncaught promise rejections; clean `try/catch` guards around WebGL, Canvas readback, camera permissions, and `fetch()` calls |
| **Formatting** | Consistent 2-space indentation in HTML/CSS/JS, 4-space indentation in Python (`extract.py`), UTF-8 LF/clean line endings |
| **Dependencies** | Do not introduce heavy `npm`/bundler toolchains unless approved; pin CDN major/minor versions (e.g., `three@0.160.0`) and provide CDN fallbacks where critical |
| **File Naming** | Lowercase kebab-case for web pages, styles, scripts, and data (`text-to-sign.html`, `footer-bust-data.js`, `sidebar.js`); `snake_case` for Python scripts & JSON datasets (`isl_dictionary.json`, `extract.py`); uppercase `.md` inside `docs/` |

---

## 3. Project Structure Rules

- **Top-Level Web Views (`/*.html`):** Keep entry views cleanly accessible for `vercel.json` `cleanUrls: true` (`index.html`, `app.html`, `text-to-sign.html`, `tts.html`).
- **Shared Assets & Modules (`/`):**
  - Shared design tokens, buttons, glass panels, topbar, and sidebar CSS live in `theme.css`.
  - Shared navigation drawer logic lives in `sidebar.js`.
  - Static media (`logo.png`, `hero-hands.jpg`, `footer-bust.png`) and dictionary/data assets (`isl_dictionary.json`, `footer-bust-data.js`) stay cleanly referenced with relative paths.
- **Offline Tooling (`*.py`):** Data-prep scripts (`extract.py`, `add_two_hands.py`) live in root only if explicitly excluded from production deploys in `.vercelignore`.
- **Documentation (`/docs/`):** All product, system, design, task, and session handoff docs reside exclusively in `docs/` (`README.md` remains the public entry summary).

---

## 4. UI/UX Guidelines

- **Color & Contrast Compliance:** Use CSS variables from `theme.css` (`--cerulean`, `--azure-bright`, `--crimson-soft`, `--surface-glass`, `--text-color`, `--text-secondary`); never hardcode clashing light surfaces.
- **Accessibility Mandatory Checks:**
  - Always include `prefers-reduced-motion: reduce` handling for heavy animations (hero optical beam, scroll parallax, Three.js particle field).
  - Mark purely decorative graphics/canvases `aria-hidden="true"` and provide meaningful `alt` attributes on fallback `<img>` elements.
  - Preserve visible keyboard focus outlines/rings (`border-color: var(--azure-bright); box-shadow: ...`) on inputs and interactive controls.
- **Hardware & Mobile Safeguards:** Heavy WebGL or sticky scroll animations must gate on `window.innerWidth > 820`, pointer capabilities, and hardware thresholds, preserving a clean fallback (`footer-bust.png`) on mobile and low-power hardware.
- **DOM Safety:** Render user input, transcripts, and AI outputs exclusively via `.innerText` / `.textContent` — never `.innerHTML`.

---

## 5. Database & Backend Rules

*(ClearSpeak currently has no backend server or database; all rules below govern client-side data & planned future backend extensions.)*

- **Dictionary Integrity (`isl_dictionary.json`):** Maintain strict schema consistency (`{ "Sign_Name": [15 x [21 x {x, y, z}]] }`, wrist-normalized against landmark `0`). Never break lowercase lookup normalization in `text-to-sign.html` or dynamic distance matching in `app.html`.
- **Future Backend Migration Rule:** When introducing a database (e.g., Supabase Postgres) or Vercel Serverless Functions (`/api/*`), isolate schemas behind versioned SQL migrations, validate every payload server-side, and document changes in `docs/ARCHITECTURE.md` before coding.

---

## 6. Authentication & Authorization

- Currently no user authentication exists in MVP.
- **Future Auth Guardrail:** If authentication is added post-MVP, never roll custom password/JWT cryptography; use an established provider (e.g., Supabase Auth or Clerk), protect write endpoints on the server, and keep public read-only translation tools usable without forcing unnecessary sign-up walls where core accessibility applies.

---

## 7. API & External Services

- **Groq API Usage (`text-to-sign.html`):**
  - Pin tested model IDs (`llama3-8b-8192`) and prompt constraints forcing dictionary-exact gloss tokens or `[WORD]` fingerspelling markers.
  - Never delete a stored user API key automatically on transient HTTP `429` rate-limit or network errors.
  - Guard all external `fetch()` calls with `try/catch` and update `#statusText` cleanly on errors so UI controls (`isPlaying`, button opacity) never lock in a stuck state.
- **MediaPipe & Three.js CDNs:** Ensure canvas/WebGL contexts are probed on a throwaway canvas (`probeCanvas`), never pre-locking the target render `<canvas>` before `THREE.WebGLRenderer` initializes.

---

## 8. Security Guidelines

- **Zero Secrets in Git or Docs:** Never commit API keys (`gsk_...`), tokens, or credentials into HTML/JS files, documentation, or commit messages. Local keys belong solely in gitignored/vercelignored `config.js` (or future `.env` variables for serverless APIs).
- **Safe External Links:** Every `target="_blank"` anchor (`GitHub`, `Google Drive`, `Vercel`) must include `rel="noopener noreferrer"`.
- **Canvas & `file://` Hygiene:** Never reuse a tainted 2D `<canvas>` after catching a `file://` `SecurityError`; instantiate a fresh `<canvas>` for same-origin data URL fallback (`footer-bust-data.js`).

---

## 9. Testing Requirements

Before marking any task complete:
1. Serve the workspace locally over HTTP (e.g., `python -m http.server 8000`) and verify affected pages in a real headless/desktop browser at both desktop (`1280x800`) and mobile (`390x844`) viewports.
2. Confirm **zero** console errors, uncaught exceptions, or failed local asset requests.
3. For animations/WebGL (`index.html`), test rest state, interactive hover/scroll state, return-to-rest state, and mobile fallback rendering via visual inspection.
4. For `text-to-sign.html` and `app.html`, verify dictionary loading (`575` signs), UI status updates, and speech synthesis trigger paths without UI lockups.

---

## 10. Git & Version Control

- **Branching:** Work on feature/fix branches for larger multi-file changes (`feat/...`, `fix/...`, `docs/...`), or clean small commits directly on `main` only when collaborating interactively with explicit user confirmation.
- **Commit Format (Conventional Commits):**
  - `feat: ...` (new capability or UI section)
  - `fix: ...` (bug fix, fallback fix, visual correction)
  - `style: ...` (CSS/layout tweaks without logic change)
  - `docs: ...` (updates inside `docs/` or `README.md`)
- **Push Policy:** **Never** run `git push` automatically unless explicitly instructed by the user.

---

## 11. Documentation Rules

- Any change to features, architecture, CSS design tokens, or task state must update the matching files in `docs/` (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `TASKS.md`, `MEMORY.md`) in the same work unit.
- `docs/MEMORY.md` must be updated at the end of every working session with accurate progress, commit hashes, known issues, and next steps.
- Only cite file paths, symbol names, counts, and test results directly observed in the repository.

---

## 12. AI Collaboration Guidelines

- **Read Before Editing:** Inspect exact target lines via search/read before writing patches; preserve unrelated comments and existing functionality.
- **No Silent Workarounds or Fabricated Verification:** If a check cannot run in the current environment (e.g., webcam hardware stream or `emulateMedia` unsupported in a headless sandbox), report that gap honestly instead of claiming it passed.
- **Ask When Ambiguous:** If project direction, visual trade-offs, or scope conflicts arise, clarify with the user before making irreversible changes.
- **Clean Up Temporary Processes:** Always terminate temporary background test servers (`http.server`) before ending a turn.

---

## 13. Workflow

1. Review `docs/MEMORY.md`, `docs/TASKS.md`, and relevant spec docs (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`).
2. Inspect the exact code files to be changed.
3. Implement clean, focused changes strictly adhering to `theme.css` tokens and accessibility rules.
4. Test across desktop (`1280x800`) and mobile (`390x844`) viewports in a live browser; inspect screenshots and logs.
5. Update `docs/TASKS.md` and `docs/MEMORY.md` (and `PRD`/`ARCHITECTURE`/`DESIGN` if specs changed).
6. Commit cleanly; push only when explicitly asked by the user.

---

## 14. Definition of Done

A task is **Done** only when:
- [ ] Implementation satisfies all requirements in `docs/PRD.md` and `docs/DESIGN.md`.
- [ ] Code passes live browser verification on desktop and mobile with zero console/network errors.
- [ ] Accessibility (`prefers-reduced-motion`, `aria-hidden`, contrast, keyboard focus) and mobile fallbacks work properly.
- [ ] No secrets or debug artifacts remain in tracked files.
- [ ] Corresponding entries in `docs/TASKS.md` and `docs/MEMORY.md` are updated accurately.

---

## 15. Revision History

| Version | Date | Author | Summary |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-12-24` | Team Logic Lords | Initial engineering guardrails for human & AI collaboration |
