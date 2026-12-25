# Design System — ClearSpeak

> **ClearSpeak — Accessible. Oceanic. Expressive.**
> Single source of truth for visual design tokens, typography, glassmorphism components, responsive templates, and WebGL/SVG motion rules across ClearSpeak.

## 1. Design Principles

![ClearSpeak Design Principles](./assets/design-principles.svg)

1. **Accessibility & Clarity First:** High contrast (`#f3f7fc` on `#050a10`–`#08192c`), legible display sizes (`clamp()`), keyboard focus rings, and strict `prefers-reduced-motion` fallbacks ensure assistive tools remain comfortable for all users.
2. **Editorial Oceanic Contrast:** Combines deep oceanic blues (`#050a10` → `#164974`) with high-luminance azure (`#52b2ff`) and a signature crimson-thread accent (`#b52634` / `#d94352`) symbolizing human connection across barriers.
3. **Zero Visual Clutter in Workspaces:** Live translation (`app.html`), Text-to-Sign (`text-to-sign.html`), and Speech (`tts.html`) keep toolbars minimal, framing camera feeds and sign canvases as crisp glass surfaces.
4. **Fluid Relative Responsiveness:** Layout dimensions, font scales, and spacing adapt continuously via CSS `clamp()`, CSS Grid, and Flexbox from `390px` mobile screens up to `1450px+` widescreens.
5. **Hardware-Respectful Motion:** Rich motion (red-thread SVG beam, scroll-linked hero text transit, ~90k-particle Three.js bust) activates only on capable desktop viewports (`> 820px`) and gracefully falls back on mobile/low-power/reduced-motion devices.

---

## 2. Color Palette

All core theme tokens live in `theme.css` under `:root`.

![ClearSpeak Color Palette Swatches](./assets/color-palette.svg)

| Role | Token / Hex | Preview / Usage Rules |
| :--- | :--- | :--- |
| **Primary** | `--cerulean` (`#2d86ce`) / `--azure-bright` (`#52b2ff`) | Primary CTAs (`.btn-primary`), focus rings, eyebrow headers, active MediaPipe hand connectors, word/brand italic highlights (`#8fd1ff` / `#a6dcff`) |
| **Secondary** | `--crimson-thread` (`#b52634`) / `--crimson-soft` (`#d94352`) | Crimson-thread motif dividers (`.thread-divider`, `.thread-motif`), SVG optical beam pulses (`#ff2338` / `#ffbfc6`), active sidebar accent bar, top border gradient highlights |
| **Success** | `#34c759` | Live webcam tracking active indicator (`.status-dot.active` with `#34c759` glow in `app.html`) |
| **Warning** | `#f59e0b` *(Semantic Token)* | Non-blocking warnings (e.g., Groq rate-limit notices, missing `isl_dictionary.json` fallback warnings) |
| **Error** | `--crimson-soft` (`#d94352`) | Camera offline indicator (`.status-dot`), destructive hover states (`.btn-icon:hover`), validation/error banners |
| **Background** | `--abyss-black` (`#050a10`), `--abyss-navy` (`#08192c`), `--ocean-deep` (`#0d2b47`), Footer `#040710` | Multi-stop fixed body backdrop gradient (`180deg`), section transitions, and deep `#040710` site footer |
| **Surface** | `--surface-glass` (`rgba(8, 21, 36, 0.72)`), `--surface-solid` (`#0a1b2e`), `--surface-input` (`rgba(5, 14, 24, 0.72)`) | Translucent glass panels (`.glass-panel`, `.feature-card`, `.cta-banner`) with `backdrop-filter: blur(16px–18px)` and `1px solid rgba(130, 198, 255, 0.16)` borders |
| **Text Primary** | `--text-color` (`#f3f7fc`) & `#ffffff` | Headings, active navigation items, transcript readout, primary button labels |
| **Text Secondary** | `--text-secondary` (`#aec4da`), `--text-muted` (`#7693af`) | Subtitles, card descriptions, footer navigation links, empty-state hints, muted legal text |

---

## 3. Typography

![ClearSpeak Typography Specimen and Scale](./assets/typography-specimen.svg)

- **Primary Sans Font (`--font-sans`):** `'Plus Jakarta Sans', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`
- **Editorial Serif Accent (`--font-serif`):** `'Playfair Display', Georgia, 'Times New Roman', serif` (used italic with `.serif-italic`, `.italic-serif`, `.brand-accent`)

| Element | Size | Weight | Line Height | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero Title)** | `clamp(2.15rem, 4.4vw, 3.6rem)` | `700` (sans) / `500` (serif italic) | `1.08` | `-0.025em` tracking; paired with `.azure-tint` (`#a6dcff`) |
| **H1 (Workspace Page)** | `clamp(1.7rem, 3.4vw, 2.4rem)` | `700` | `1.15` | Used in `tts.html` |
| **H2 (Section / Banner)** | `clamp(1.75rem, 3.2vw, 2.55rem)` | `700` | `1.15–1.2` | `-0.02em` tracking; `-webkit-font-smoothing: antialiased` |
| **H3 (Cards & Panels)** | `clamp(1.08rem, 1.5vw, 1.22rem)` | `700` (`600` in `.panel-header`) | `1.3` | Used in `.feature-card h3` & workspace panel headers |
| **Body / Subtitle** | `clamp(0.95rem, 1.35vw, 1.08rem)` | `400`–`500` | `1.55–1.65` | `#aec4da` / `#dceaf7` for comfortable dark-surface legibility |
| **Small / UI Labels** | `0.85rem–0.94rem` | `500–600` | `1.4` | Nav links, footer links, secondary action buttons |
| **Caption / Eyebrow** | `0.72rem–0.84rem` | `600–700` | `1.3` | Uppercase kickers (`letter-spacing: 0.14em–0.16em`) & footer copyright |

---

## 4. UI Components

Standard interactive components shared across `index.html`, `app.html`, `text-to-sign.html`, and `tts.html`.

![ClearSpeak UI Components Preview Board](./assets/ui-components.svg)

### Buttons
- **Primary Button (`.btn-primary`):** Pill radius (`999px`), gradient `linear-gradient(135deg, #2d86ce 0%, #1c65a6 100%)`, `1px solid rgba(130, 204, 255, 0.38)`, shadow `0 6px 22px rgba(28, 101, 166, 0.42)`.
  - *Hover:* Shifts brighter toward `--azure-bright`, `translateY(-2px)`, deeper glow.
  - *Active:* `transform: translateY(0) scale(0.98)`.
- **Secondary Button (`.btn-secondary`):** Pill radius (`999px`), translucent `rgba(8, 21, 36, 0.55)` with `blur(10px)` and `1px solid rgba(130, 198, 255, 0.32)`. Hover fills `rgba(45, 134, 206, 0.22)` with `--azure-bright` border.
- **Icon / Compact Action (`.btn-icon`, `.toggle-btn`):** Compact `8px` radius, `38x38px` for sidebar toggle, subtle `rgba(255,255,255,0.05)` surface; destructive/clear hover tints crimson (`rgba(181, 38, 52, 0.22)`).

### Input Fields (`input[type="text"]`, `textarea`)
- **Surface:** `--surface-input` (`rgba(5, 14, 24, 0.72)`), `10px–12px` border radius, `1px solid var(--border-subtle)`.
- **Focus State:** Removes native outline (`outline: none`), illuminates border with `--azure-bright` (`#52b2ff`) and adds `0 0 0 3px rgba(82, 178, 255, 0.18)` outer ring.

### Cards (`.glass-panel`, `.feature-card`, `.cta-banner`)
- **Surface:** `rgba(8, 21, 36, 0.72)` with `backdrop-filter: blur(16px–18px)`, `14px–22px` border radius, `1px solid var(--border-subtle)`.
- **Hover State (Interactive `.feature-card`):** Lifts `-6px`, shifts surface to `--surface-glass-hover`, brightens border (`rgba(82, 178, 255, 0.45)`), reveals top `2px` crimson-to-azure highlight gradient (`::before`).

### Badges & Status Pills
- **Hero Note / Current Word Pill (`.hero-note`, `.current-word`):** Pill shape (`999px`), dark blurred fill (`rgba(5, 13, 22, 0.56–0.78)`), `1px` azure or crimson hairline border.
- **Status Indicator (`.status-indicator`):** Pill housing `8px` glowing dot (`.status-dot` crimson `#d94352` when `Offline`; `.status-dot.active` `#34c759` when `Tracking Active`).

### Alerts & Inline Status
- Inline status feedback uses `#statusText` (`var(--azure-bright)`, centered, `min-height: 24px`) in `text-to-sign.html` and permission/error alerts (`alert()`) on webcam permission failure in `app.html`. New toast/alert banners must follow `.glass-panel` borders (`--border-subtle`, `--border-crimson`, or `#34c759` accent).

### Navigation (`.site-nav` & `.sidebar`)
- **Top Navbar:** Sticky (`z-index: 120`), `rgba(5, 11, 18, 0.78)` + `blur(16px)`, bottom `1px` border. Houses hamburger `#sidebarToggle` (app views), logo badge, and right navigation links (`.nav-cta` pill on desktop landing).
- **Workspace Sidebar Drawer:** Fixed-width collapsible rail (`clamp(220px, 18vw, 260px)`) with crimson left indicator (`inset 3px 0 0 var(--crimson-soft)`) on `.menu-item.active`. Collapses via negative margin on desktop and slides off-canvas (`transform: translateX(-100%)`) with `#sidebarBackdrop` on `<= 820px`.

### Avatars & Media Entities
- **Sign Avatar Stage (`text-to-sign.html`):** `4:3` dark-blue vertical gradient canvas rendering MediaPipe `HAND_CONNECTIONS` (`#52b2ff`, `lineWidth: 5`) and joint landmarks (`#ffffff`, `radius: 4`).
- **Brand Badge (`.nav-logo-badge`):** Square white rounded emblem (`border-radius: 9px`, `clamp(32px, 4vh, 38px)`) framing `logo.png` cleanly across dark headers.

---

## 5. Icons

- **Icon System:** Inline clean geometric SVGs (`stroke="currentColor"`, `stroke-width: 1.8–2.2`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`) modeled after Feather/Lucide stroke geometry—zero external icon font or icon SVG sprite request needed.
- **Sizing:** `18x18px` inside navigation buttons and `.menu-icon` (`20x20px` slot), `24x24px` inside `.feature-icon-box` (`48x48px` gradient badge), `32x32px` inside empty/placeholder states.
- **Accessibility Rule:** Decorative icons inside buttons or cards always include `aria-hidden="true"` alongside visible text labels.

---

## 6. Layout & Spacing

- **Spacing Approach:** Fluid CSS `clamp()` scaling rather than rigid static pixel steps:
  - Micro gaps: `6px–14px` (icons, pills, button groups)
  - Panel/Card padding: `clamp(16px, 2.5vw, 32px)`
  - Section vertical rhythm: `clamp(32px, 6vh, 96px)`
- **Grid & Container Widths:**
  - Landing max container: `1240px` centered (`features-header`, `.features` 4-column CSS Grid, `.cta-banner`, `.footer-inner`).
  - Workspace dashboard max width: `1450px` (`app.html`, `text-to-sign.html`) using flexible side-by-side panels (`flex-wrap: wrap`).
  - Focused single-tool container: `min(100%, 760px)` (`tts.html`).

---

## 7. Responsive Design

Mobile-first principles paired with targeted desktop breakpoints defined in `theme.css` and `index.html`:

| Breakpoint | Layout Behavior |
| :--- | :--- |
| `> 1080px` | 4-column `.features` grid, full desktop hero (`>= 82vh` sticky hands + scroll-linked upward text transit), Three.js ~90k-particle footer bust |
| `<= 1080px` | `.features` drops smoothly from 4 columns to `repeat(2, minmax(0, 1fr))` |
| `<= 820px` | Mobile drawer mode: `.sidebar` turns off-canvas overlay with `.sidebar-backdrop`; `.hide-mobile` hides extra topbar links; landing hero unpins (`16:9` `aspect-ratio`); footer switches to stacked column layout and swaps Three.js bust back to static `footer-bust.png` |
| `<= 600px` | `.features` and `.footer-links-grid` collapse to 1 column; `.hero-actions` and `.cta-actions` expand buttons full-width |

---

## 8. Page Templates

```mermaid
flowchart TB
    subgraph Landing["Landing Showcase (index.html)"]
        L1["Sticky Navbar (.site-nav)"] --> L2["Hero Hands (82vh Sticky + Red Thread SVG Beam)"]
        L2 --> L3["Upward Scroll Hero Copy + CTAs"]
        L3 --> L4["4-Column Connected Suite (.features)"]
        L4 --> L5["Pre-Footer CTA (.cta-banner)"]
        L5 --> L6["Site Footer + 90k Three.js Particle Bust"]
    end

    subgraph Workspace["App Shell (app.html, text-to-sign.html, tts.html)"]
        W1["Top Navbar + #sidebarToggle"] --> W2["Collapsible .sidebar Drawer (<=820px Overlay)"]
        W2 --> W3["Split 4:3 Media Stage + Control Cards (app / t2s)"]
        W2 --> W4["Centered 760px Glass Utility Card (tts.html)"]
    end
```

1. **Landing & Marketing Showcase (`index.html`):** Full-width sticky topbar -> Edge-to-edge Hero Hands Showcase (sticky artwork + upward scrolling copy block) -> Crimson thread divider -> 4-card Connected Suite grid -> Pre-Footer CTA banner -> Structured Site Footer with interactive particle bust.
2. **Workspace Split Dashboard (`app.html`, `text-to-sign.html`):** Locked viewport height (`body.app-shell`, `100vh`) with sticky topbar (`site-nav`), collapsible left `.sidebar`, and scrollable `.main-content` housing a primary `4:3` visual stage on the left (`video`/`canvas`) and stacked control/transcript cards on the right.
3. **Focused Utility Template (`tts.html`):** Same `.app-shell` + `.sidebar` frame, centering a single `max-width: 760px` `.glass-panel` card vertically and horizontally in `.main-content`.
4. **Planned Future Templates (Post-MVP Auth):** Should user authentication be added, follow the `tts.html` centered `.glass-panel` card shell inside an uncluttered `.app-shell` backdrop.

---

## 9. Imagery & Graphics

- **Hero Artwork (`hero-hands.jpg`, `1344x756`):** Etched illustration fading seamlessly downward into `--abyss-navy` via CSS `mask-image` gradients (`linear-gradient(180deg, #000 0%, #000 88–90%, transparent 100%)`), overlaid by an exact-viewBox (`0 0 1344 756`) crimson SVG optical beam layer.
- **Footer Bust (`footer-bust.png`, `241x416` RGBA):** Classical blindfolded marble sculpture with floral crown, presented directly on dark `#040710` background (or rendered via ~90,310 WebGL particles inside a `56px` bleed canvas).
- **Rules:** All decorative overlays carry `aria-hidden="true"`, non-interactive illustrations disable dragging (`-webkit-user-drag: none; user-select: none`), and fallback `<img>` elements include descriptive `alt` text.

---

## 10. Interactions & States

```mermaid
stateDiagram-v2
    [*] --> HardwareCheck: Page Load (Footer Visible)
    HardwareCheck --> StaticImageFallback: Mobile / Touch / Low-Power / Reduced-Motion
    HardwareCheck --> ThreeJSInit: Desktop + WebGL Capable
    ThreeJSInit --> AssemblyWave: Scroll Into View (IntersectionObserver)
    AssemblyWave --> IdleSleep: Energy <= 0.45 (0% Idle rAF CPU)
    IdleSleep --> ActiveScatter: pointermove / pointerenter (68px Radial + Swirl)
    ActiveScatter --> SpringReturn: pointerleave
    SpringReturn --> IdleSleep: Particles Snap to Rest
```

- **Hover & Focus:** Cards elevate `-6px`; primary CTAs elevate `-2px` with expanded blue shadow; footer links transition to crisp `#ffffff`; interactive inputs show explicit `#52b2ff` focus rings.
- **Loading States:** `app.html` overlays `.loading-overlay` (`blur(6px)`, `"Loading AI Models..."`) over the camera panel until MediaPipe delivers its first frame; `text-to-sign.html` dims `#generateBtn` (`opacity: 0.5`) and updates `#statusText`.
- **Empty States:** `app.html` displays `.placeholder-state` with camera icon + `#startButton` before webcam activation, and muted `#transcript.empty` (`"Waiting for gestures..."`) until the first gesture passes stability checks.
- **Particle Interaction (`index.html`):** Scroll-into-view (`IntersectionObserver`) runs an assembly settle wave, `pointermove` triggers circular radial + tangential swirl + swipe repulsion across `68px` radius, and `pointerleave` springs back smoothly before sleeping `rAF`.

---

## 11. Dark Mode

ClearSpeak is **dark-mode native** across every view (`#050a10` → `#0d2b47` backdrops with `#f3f7fc` primary ink). No light-mode toggle is currently planned for MVP in order to preserve high-contrast legibility behind bright cyan `#52b2ff` wireframe landmarks, glowing crimson SVG optical beams, and particle fields over dark abyss surfaces. Should a high-contrast light mode be introduced post-MVP, override CSS variables under `@media (prefers-color-scheme: light)` or `[data-theme="light"]` inside `theme.css` without duplicating structural rules.

---

## 12. References

- `theme.css` — Master color variables, glassmorphism panels, navigation, and responsive drawer styles.
- `index.html` — Landing page typography, hero scroll transit, SVG thread animation, and Three.js particle shader parameters.
- `app.html`, `text-to-sign.html`, `tts.html` — Workspace component markup and interactive states.
- `footer-bust-data.js` — Offline WebP base64 fallback for `file://` particle rendering.
- `docs/assets/` — Vector design-system diagrams (`design-principles.svg`, `color-palette.svg`, `typography-specimen.svg`, `ui-components.svg`).
