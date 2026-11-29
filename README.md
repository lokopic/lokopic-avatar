# lokopic | Interactive 4K Studio

Bilingual (Arabic RTL / English LTR) interactive website for **[@lokopic](https://instagram.com/lokopic)** featuring a 2D pointer-scrubbed 4K avatar video, kinetic typography, and WCAG 2.1 AA+ accessible editorial panels.

- Live site: https://lokopic-avatar.vercel.app/
- Instagram: https://instagram.com/lokopic

## Highlights

- **4K 2D Gaze Canvas (`3840x2160`, `24 fps`, `BT.709`)**: Continuous pointer-following head and eye tracking mapped across 20 gaze nodes with framerate-independent damping and zero-jump seeking (`ScrubVideo.tsx`).
- **Bilingual AR / EN Switcher**: Instant RTL (`dir="rtl"`, `ThmanyahDisplay` + `IBM Plex Sans Arabic`) and LTR (`dir="ltr"`, `Plus Jakarta Sans`) toggle without layout shift.
- **Accessible by Design**: Skip-to-content link, semantic `<h1>` with clean screen-reader label, `aria-current`, dialog focus trap (`Tab` / `Shift+Tab` + `Escape` + focus restoration), explicit form labels, and `prefers-reduced-motion` support across motion and video layers.
- **Production Tuned**: Zero external font CORP blocks, clean Vite + Tailwind CSS v4 bundle, and immutable `/media/*` + `/fonts/*` cache headers in `vercel.json`.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4

## Project Structure

```text
lokopic-avatar/
├── public/
│   ├── fonts/               # ThmanyahDisplay OTF font files
│   └── media/               # 4K H.264 BT.709 scrub video (lokopic-hero.mp4)
├── src/
│   ├── components/
│   │   ├── ActionSheet.tsx  # Accessible focus-trapped dialog & contact forms
│   │   ├── Navbar.tsx       # Fixed header, AR/EN toggle & RTL/LTR navigation
│   │   └── ScrubVideo.tsx   # Continuous 2D pointer gaze video controller
│   ├── hooks/
│   │   └── useTypewriter.ts # Reduced-motion aware typewriter hook
│   ├── App.tsx
│   ├── i18n.ts              # Arabic & English copy and structured content
│   ├── index.css
│   └── main.tsx
├── index.html
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Checks & Production Build

```bash
npm run lint
npm run build
```

## Deploy to Vercel

- Connect this repository in Vercel (`vite` preset, build command `npm run build`, output directory `dist`), or run `npx vercel --prod`.
