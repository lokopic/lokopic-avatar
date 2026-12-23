<div align="center">

# lokopic · Interactive 4K Avatar Studio

**Bilingual (Arabic RTL / English LTR) interactive portfolio & 4K 2D pointer-tracking avatar experience for [@lokopic](https://instagram.com/lokopic).**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-lokopic--avatar.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://lokopic-avatar.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br />

<img src="./docs/preview.gif" alt="lokopic Interactive 4K Avatar Gaze Tracking Preview" width="760" />

<br />

[Live Site](https://lokopic-avatar.vercel.app/) · [Instagram @lokopic](https://instagram.com/lokopic) · [Report Issue](https://github.com/lokopic/lokopic-avatar/issues)

</div>

---

## Live UI Preview

<div align="center">
  <img src="./docs/preview-hero.png" alt="lokopic Interactive 4K Studio Arabic RTL Hero" width="840" />
</div>

---

## Key Features

| Feature | Details |
| :--- | :--- |
| **4K 2D Gaze Tracking** | Pointer-driven `3840x2160` (`24 fps`, `BT.709`) avatar video mapped across 20 gaze nodes with framerate-independent damping and zero-jump seeking (`ScrubVideo.tsx`). |
| **Bilingual AR / EN** | Instant Arabic RTL (`dir="rtl"`, `ThmanyahDisplay` + `IBM Plex Sans Arabic`) and English LTR (`dir="ltr"`, `Plus Jakarta Sans`) toggle without layout shift. |
| **Kinetic Typography** | Reduced-motion aware typewriter headline and smooth editorial slide-over action sheets (`ActionSheet.tsx`). |
| **WCAG 2.1 AA+ Accessible** | Skip-to-content link, semantic heading hierarchy, dialog focus trap (`Tab` / `Shift+Tab` + `Escape` + focus restoration), explicit form labels, and `prefers-reduced-motion` support. |
| **Production Optimized** | Clean Vite 8 + Tailwind CSS v4 bundle with immutable `/media/*` and `/fonts/*` cache headers in `vercel.json`. |

---

## Project Structure

```text
lokopic-avatar/
├── docs/
│   ├── preview.gif          # Animated 4K gaze tracking preview
│   └── preview-hero.png     # Live Arabic RTL hero screenshot
├── public/
│   ├── fonts/               # Self-hosted ThmanyahDisplay OTF font family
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

---

## Local Development

```bash
git clone https://github.com/lokopic/lokopic-avatar.git
cd lokopic-avatar
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Typecheck & Production Build

```bash
npm run lint
npm run build
```

---

## Deployment

Continuously deployed on **Vercel** from `main`:
- **Production URL**: https://lokopic-avatar.vercel.app/
- **Framework Preset**: Vite (`npm run build` -> `dist`)

---

<div align="center">
  Built by <a href="https://instagram.com/lokopic"><strong>@lokopic</strong></a>
</div>
