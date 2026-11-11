# Design System: Clean & Calm Grayscale with Cyan-Mint Accent

A foundational, production-grade design system for **Software Compositions by EArunga**, crafted for architectural clarity, serene legibility, and refined tactile feedback.

---

## 1. Design Philosophy & Tone

- **Character**: Architectonic, restrained, calm, and deliberate. High information density without visual clutter or cognitive noise.
- **Atmosphere**: Gallery-grade canvas. Clean zinc/grayscale surfaces allow software compositions, interactive prototypes, and typography to take center stage.
- **The Signature Accent (`#06B6D4`)**: A crisp, meditative **Cyan Mint** tone evoking clarity, digital precision, and calm intelligence. Used sparingly as an orienting signal—never as overwhelming background wash.

---

## 2. Color Palette & Token Architecture

### 2.1 Base Grayscale Spectrum (Zinc / Obsidian)
Neutral surfaces engineered with balanced undertones to prevent eye fatigue.

| Token | Hex | Tailwind Equivalent | Role & Applied Context |
| :--- | :--- | :--- | :--- |
| `surface-canvas` | `#FAFAFA` | `bg-[#fafafa]` / `zinc-50` | Primary application canvas, body background |
| `surface-subtle` | `#F4F4F5` | `zinc-100` | Inset containers, inputs, search bars, tag pills |
| `surface-raised` | `#FFFFFF` | `bg-white` | Elevated cards, dialog sheets, modal drawers |
| `border-subtle` | `#E4E4E7` | `border-zinc-200` | Structural card borders, dividers, chip outlines |
| `border-strong` | `#D4D4D8` | `border-zinc-300` | Active borders, input boundaries on hover |
| `text-muted` | `#A1A1AA` | `text-zinc-400` | Micro metadata, timestamps, keyboard hints |
| `text-secondary` | `#71717A` | `text-zinc-500` | Subtitles, supporting descriptions, pill tags |
| `text-body` | `#3F3F46` | `text-zinc-700` | Narrative paragraphs, modal body copy |
| `text-primary` | `#09090B` | `text-zinc-950` / `black` | High-contrast headings, active states, brand titles |
| `surface-dark` | `#18181B` | `bg-zinc-900` | Bento metrics cards, command panels |
| `surface-obsidian`| `#09090B` | `bg-zinc-950` | Primary modal headers, badges, social banner |

---

### 2.2 Signature Accent: Cyan Mint (`#06B6D4`)
Clean, calm, and modern. Acts as the focused point of intent throughout the interface.

| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| `cyan-mint-50` | `#ECFEFF` | Ultra-soft highlight pill backgrounds, badge tint |
| `cyan-mint-100`| `#CFFAFE` | Hover state backgrounds, accent tag borders |
| `cyan-mint-200`| `#A5F3FC` | Inactive slider tracks, subtle focus glow rings |
| `cyan-mint-400`| `#22D3EE` | Pulsing beacons, badge icons, micro-indicators |
| `cyan-mint-500`| **`#06B6D4`** | **Primary Signature Accent**: active states, focus rings, interactive toggles, primary CTA highlights |
| `cyan-mint-600`| `#0891B2` | Deep contrast text on light containers, link hovers |
| `cyan-mint-700`| `#0E7490` | Accessible text labels on light pastel backgrounds |

---

### 2.3 Semantic & Functional Accents

| Role | Token | Hex | Context |
| :--- | :--- | :--- | :--- |
| **Success / Verified** | `accent-emerald` | `#10B981` | Clean architecture verifications, copy confirmation checks |
| **Notice / Caution** | `accent-amber` | `#F59E0B` | New release pill icons, experimental flags |
| **Critical / Term** | `accent-rose` | `#F43F5E` | Security warnings, compliance notices |

---

## 3. Typography & Hierarchy

A dual-font typographic architecture: geometric presence for titles, clean humanism for paragraphs, and monospaced rigor for engineering data.

### 3.1 Font Families
- **Display Headings**: `'Space Grotesk', -apple-system, sans-serif` (`font-display`)
  - Tight tracking (`tracking-tight`), mathematical rhythm, confident uppercase headers.
- **Body & Prose**: `'Inter', system-ui, -apple-system, sans-serif` (`font-sans`)
  - Crisp optical sizing, open counters, exceptional readability at 13px–15px.
- **Technical & Metadata**: `'JetBrains Mono', monospace` (`font-mono`)
  - Numerical counts, tags, category pills, timestamps, API scopes, filter counts.

### 3.2 Scale & Weights

| Style Level | Size (rem / px) | Weight | Line Height | Tracking | Font Family |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `2.5rem - 3.25rem` (40–52px) | 800 (Extrabold) | `1.15` | `-0.03em` | Space Grotesk |
| **Section Title** | `1.25rem - 1.5rem` (20–24px) | 700 (Bold) | `1.2` | `-0.01em` | Space Grotesk |
| **Card Heading** | `1.125rem - 1.25rem` (18–20px)| 700 (Bold) | `1.25` | `-0.015em` | Space Grotesk |
| **Subheadings** | `0.875rem` (14px) | 600 (Semibold) | `1.4` | `+0.05em` | JetBrains Mono (Uppercase) |
| **Body Reading** | `0.875rem` (14px) | 400 (Regular) | `1.6` | `0` | Inter |
| **Micro / Tags** | `0.6875rem - 0.75rem` (11–12px)| 600 (Semibold) | `1.3` | `+0.02em` | JetBrains Mono |

---

## 4. Elevation, Depth & Surface Architecture

Instead of dramatic shadows, this system utilizes subtle borders paired with ambient blur overlays.

- **Level 0 (Flat)**:
  `bg-[#fafafa]` — Base canvas with radial dot pattern (`radial-gradient(#000000 1px, transparent 1px)` at 3% opacity).
- **Level 1 (Card Rest)**:
  `bg-white border border-zinc-200/90 shadow-sm rounded-2xl`
- **Level 2 (Card Hover)**:
  `shadow-xl border-zinc-950/40 -translate-y-1.5 transition-all duration-300`
- **Level 3 (Floating Controls)**:
  `bg-zinc-950 text-white border border-zinc-800 shadow-lg rounded-full`
- **Level 4 (Overlay Dialog)**:
  `bg-black/60 backdrop-blur-md` with modal surface `bg-white border border-zinc-200 shadow-2xl rounded-3xl`

---

## 5. Component Patterns & Recipes

### 5.1 Interactive LinkCard
- **Aspect Ratio**: `16:10` image preview canvas with grayscale-to-color transition (`grayscale group-hover:grayscale-0 transition-all duration-700`).
- **Badge Indicators**:
  - `New Launch`: `bg-zinc-950 text-white font-mono text-[9px]` with `#06B6D4` spark or indicator.
  - `Category`: `bg-zinc-100 text-zinc-600 border border-zinc-200/60 font-mono text-[10px]`.
- **Action Buttons**: Quick copy link with clipboard check confirmation, external launch chevron on title hover.

### 5.2 Filter & Search Bar
- **Search Input**: Full-width input with inset search icon, subtle `#F4F4F5` fill, transitioning to white with focus ring `focus:ring-2 focus:ring-[#06B6D4]/30 focus:border-[#06B6D4]`.
- **Category Filter Pills**:
  - Inactive: `bg-zinc-50 text-zinc-600 border-zinc-200/60 hover:bg-zinc-100 hover:text-zinc-900`.
  - Active: `bg-zinc-950 text-white border-zinc-950 shadow-sm`.
- **Active Filter Chips**:
  - Removable tags with `X` dismiss icons and `#06B6D4` accent dots.

### 5.3 Bento Stats Cards
- Contrast bento grid combining white glass cards with dark obsidian modules (`bg-zinc-900 border-zinc-800`).
- Accent stats illuminated with Cyan Mint `#06B6D4` metrics.

### 5.4 Dialogs & Modals (Terms, Privacy, Share)
- Smooth entrance spring animation (`motion/react` spring: `damping: 25, stiffness: 320`).
- Obsidian header strip with Cyan Mint icon glyph container (`bg-black text-white p-2 rounded-xl text-[#06B6D4]`).
- Clean scrollable copy with accessible high-contrast legal and privacy clauses.

---

## 6. Accessibility & Motion Discipline

- **WCAG Contrast**: All text meets WCAG AA / AAA criteria against base backgrounds (minimum 4.5:1 for body copy, 7:1 for headers).
- **Focus Rings**:
  ```css
  :focus-visible {
    outline: 2px solid #06B6D4;
    outline-offset: 2px;
  }
  ```
- **Motion Philosophy**: Micro-interactions are under 250ms with cubic-bezier easing (`cubic-bezier(0.4, 0, 0.2, 1)`). Respects `prefers-reduced-motion`.
