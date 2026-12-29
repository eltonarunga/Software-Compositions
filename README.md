# Software Compositions by EArunga

A curated, interactive portfolio showcasing full-stack applications, AI prototypes, Gemini Canvas apps, and Web3 architectures by **Elton Arunga**. Designed around a calm light grayscale canvas with restrained cyan-mint (`#06B6D4`) accents defined in [`design.md`](./design.md).

## Features

- **Categorized & Flat Gallery Views**: Automatically groups compositions by domain when browsing `All`, and switches cleanly to a sortable grid when searching or filtering.
- **Multi-Field Search & Keyboard Shortcut**: Press `/` from anywhere to jump to search. Matches across titles, descriptions, categories, tags, and AI tools with token-based matching and subsequence fuzzy matching on structured fields.
- **Shareable Filter State (URL Sync)**: Active search queries, categories, tags, AI tools, and sort options stay synchronized with the URL query string so filtered views can be bookmarked or shared.
- **Interactive Portfolio Stats**: Bento overview cards jump directly to live compositions, toggle AI-guided labs, open the AI engines/tools panel, or reset to grouped category browsing.
- **Polished Project Cards**: Includes domain labels, accurate recent-launch badges, accessible copy-link feedback with clipboard fallback, monochrome-to-color hover artwork, and quick tag/tool filtering.
- **Social Share & Legal Modals**: Built on a shared accessible dialog component with Escape handling, focus management, and scroll locking.
- **Accessibility & Motion Preferences**: Includes a skip-to-content link, `:focus-visible` cyan-mint focus rings, live region announcements, and global reduced-motion support (`MotionConfig` + `prefers-reduced-motion`).

## Tech Stack

- **React 19** & **TypeScript 5.8**
- **Vite 6** (development server and production bundler)
- **Motion (`motion/react`)** for fluid transitions and reduced-motion support
- **Lucide React** for UI icons
- **Tailwind CSS** (loaded via CDN in `index.html`) + CSS custom properties in `index.css`
- **Typography**: `Space Grotesk`, `Inter`, and `JetBrains Mono`

## Getting Started

### Prerequisites

- **Node.js 22+** and **npm**

### Local Development

1. **Install dependencies:**
   ```bash
   npm ci
   ```

2. **Start the dev server:**
   ```bash
   npm run dev
   ```

3. **Type-check:**
   ```bash
   npm run lint
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

6. **Check external links:**
   ```bash
   npx playwright install chromium
   npm run check:links
   ```
   The checker classifies each URL as OK, RESTRICTED, UNCLEAR, or DEAD. Restricted and unclear results are reported and kept. Dead links fail the command. A weekly GitHub Action runs the same check and does not block merges.

## Project Structure

```text
.
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── link-check.yml          # Weekly non-blocking external link check
│       └── repository-health.yml   # CI check (npm ci, lint, build)
├── components/
│   ├── AboutStatsBento.tsx         # Profile card and interactive portfolio stats
│   ├── FilterPanel.tsx             # Search, category pills, tags/AI filters, sorting
│   ├── Header.tsx                  # Hero header, avatar, and social links
│   ├── LinkCard.tsx                # Memoized composition card with copy & domain pill
│   ├── Modal.tsx                   # Shared accessible dialog primitive
│   ├── PrivacyModal.tsx            # Privacy policy modal
│   ├── SocialShareModal.tsx        # Share card & social links modal
│   └── TermsModal.tsx              # Terms of service modal
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg
│   └── og-image.svg
├── scripts/
│   └── check-links.mjs             # External URL checker used by npm run check:links
├── utils/
│   └── format.ts                   # Date parsing/formatting, slugify, domain, clipboard helpers
├── App.tsx                         # Main state, URL sync, keyboard shortcuts, layout
├── constants.ts                    # Curated project catalog and SVG artwork generator
├── design.md                       # Grayscale + cyan-mint (#06B6D4) design system
├── index.css                       # Design tokens, skip-link, scrollbars, reduced motion
├── index.html                      # Metadata, structured data, fonts, Tailwind CDN
├── index.tsx                       # React entry point
├── metadata.json                   # Platform metadata
├── types.ts                        # Shared TypeScript interfaces and types
└── vite.config.ts                  # Vite configuration
```

## Links

- **GitHub**: [https://github.com/eltonarunga](https://github.com/eltonarunga)
- **LinkedIn**: [https://www.linkedin.com/in/elton-arunga-80405811b/](https://www.linkedin.com/in/elton-arunga-80405811b/)
- **X / Twitter**: [https://x.com/E_Arunga](https://x.com/E_Arunga)

## License

MIT License
