<div align="center">
  <img src="public/favicon.svg" width="56" height="56" alt="Jai Portfolio Mark" />
  <h1>ijaik.github.io</h1>
  <p>
    <b>My personal developer portfolio — showcasing web, native Android, and open-source client-side tooling.</b>
  </p>
  <p>
    <a href="https://ijaik.github.io"><strong>Live Site</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="https://github.com/ijaik"><strong>GitHub</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="https://www.linkedin.com/in/ijaik"><strong>LinkedIn</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="public/resume.pdf"><strong>Resume (PDF)</strong></a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-17191a?style=flat-square&logo=react&logoColor=f6f7eb" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-17191a?style=flat-square&logo=vite&logoColor=f6f7eb" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-17191a?style=flat-square&logo=tailwindcss&logoColor=f6f7eb" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Motion-15-e94f37?style=flat-square" alt="Motion 15" />
    <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-393e41?style=flat-square" alt="Lenis" />
    <img src="https://img.shields.io/badge/Bun-1.4-17191a?style=flat-square&logo=bun&logoColor=f6f7eb" alt="Bun 1.4" />
  </p>
</div>

---

## Featured Projects

| Project                                                   | What It Is                                                                                                                                                                           | Links                                                                                                                                                                   |
| :-------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[momented](https://github.com/ijaik/momented)**         | Editorial photography journal, studio CMS, and CORS-enabled public wallpaper API (Next.js 16, Supabase, Cloudinary, Upstash Redis). Uses `imagepressor` for EXIF-preserving uploads. | [Live Site](https://momented.vercel.app) &middot; [API Docs](https://momented.vercel.app/developers) &middot; [Source](https://github.com/ijaik/momented)               |
| **[PlayPal](https://github.com/ijaik/PlayPal)**           | Open-source, ad-free, guest-first YouTube Music player for Android with offline SQLite storage, synced lyrics, and adaptive phone/tablet UI (Expo, React Native, Kotlin).            | [Releases](https://github.com/ijaik/PlayPal/releases/latest) &middot; [Site](https://ijaik.github.io/PlayPal/) &middot; [Source](https://github.com/ijaik/PlayPal)      |
| **[imagepressor](https://github.com/ijaik/imagepressor)** | Zero-dependency, client-side image compression library (`~7 KB` min+gzip) running in a Web Worker with EXIF and Display P3 ICC preservation (TypeScript).                            | [Playground](https://ijaik.github.io/imagepressor/) &middot; [npm](https://www.npmjs.com/package/imagepressor) &middot; [Source](https://github.com/ijaik/imagepressor) |

---

## Highlights

- **Fiery Arctic Midnight Palette** — Bone-white Ivory (`#f6f7eb`), Fiery Terracotta (`#e94f37` / `#ce2f17`), and deep Gunmetal (`#393e41` / `#17191a` / `#0b0c0d`) defined as Tailwind v4 `@theme` tokens in [`src/index.css`](src/index.css), paired with **Bricolage Grotesque**, **IBM Plex Sans**, and **JetBrains Mono**.
- **Synchronized Smooth Scroll & Motion** — `lenis/react` (`autoRaf: false`) runs inside Motion's `frame.setup` loop so the sticky reading progress bar, hero parallax, and scroll reveals stay in sync. Honors `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and Lenis opt-out.
- **Interactive Project Showcases** — Alternating spreads tailored to each project:
  - **momented:** Framed desktop and mobile previews.
  - **PlayPal:** Shared-element `Phone` / `Tablet` switcher.
  - **imagepressor:** Interactive 5-stage pipeline explorer (`10%`–`100%`) with `WebP` / `JPEG` toggle and copyable `bun add imagepressor` command.
- **Accessible Case-Study Drawers** — Native `<dialog>` (`showModal()`) slide-overs synced to URL hash (`#project/<slug>`), with focus management, `Escape`/backdrop dismissal, Lenis pause + `data-lenis-prevent`, and screenshot tabs.
- **Optimized Media** — Project screenshots converted to WebP under `public/images/` (**5.75 MB &rarr; 505 KB**, ~91% smaller).
- **Resume & Direct Contact** — One-click copy-email button (`src/data/site.ts`), `mailto:` action, and bundled ATS-friendly 1-page PDF at [`public/resume.pdf`](public/resume.pdf).

---

## Tech Stack

| Layer                  | Tools                                                                                     |
| :--------------------- | :---------------------------------------------------------------------------------------- |
| **Core**               | Vite 8, React 19, TypeScript, React Compiler (`babel-plugin-react-compiler`)              |
| **Styling & Type**     | Tailwind CSS v4 (`@tailwindcss/vite`), Bricolage Grotesque, IBM Plex Sans, JetBrains Mono |
| **Animation & Scroll** | Motion (`motion/react`), Lenis (`lenis/react`)                                            |
| **Icons**              | Lucide React + lightweight SVG marks (`src/components/BrandIcons.tsx`)                    |
| **Tooling & CI**       | Bun 1.4.5, Oxlint, GitHub Actions &rarr; GitHub Pages                                     |

---

## Project Structure

```text
├── .github/workflows/deploy.yml       # Lint, typecheck, build, and deploy to GitHub Pages
├── public/
│   ├── favicon.svg
│   ├── resume.pdf                     # Bundled 1-page ATS-friendly resume
│   └── images/                        # Optimized WebP screenshots and SVG icons
├── resume/
│   └── Jai_Kumar_Badetiya_Resume.html # Editable print-to-PDF resume source
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx           # Bio, imagepressor → momented link, capability index
│   │   ├── BrandIcons.tsx             # GitHub & LinkedIn SVG icons
│   │   ├── Footer.tsx                 # Copy-email, mailto, Resume PDF, social links, back-to-top
│   │   ├── Hero.tsx                   # Intro, CTAs, scroll-linked artifact previews
│   │   ├── ImagepressorShowcase.tsx   # Interactive 5-stage compression pipeline explorer
│   │   ├── Navbar.tsx                 # Sticky nav, scroll progress hairline, mobile menu
│   │   ├── ProjectDrawer.tsx          # Accessible <dialog> case-study slide-over
│   │   └── ProjectShowcase.tsx        # Alternating momented, PlayPal, and imagepressor spreads
│   ├── data/
│   │   ├── projects.ts                # Project details, gallery metadata, pipeline stages
│   │   └── site.ts                    # Profile info, email, resume path, capabilities
│   ├── App.tsx                        # Lenis + MotionConfig setup and hash-synced drawer state
│   ├── index.css                      # Tailwind v4 @theme tokens and base styles
│   └── main.tsx                       # App entry point
├── index.html                         # Metadata, Open Graph tags, and Google Fonts
└── vite.config.ts                     # Vite, React Compiler, and Tailwind v4 config
```

---

## Local Development

```bash
bun install
bun run dev
```

### Verification & Build

```bash
bun run lint         # Oxlint checks
bun x tsc --noEmit   # TypeScript check
bun run build        # Typecheck + production bundle into dist/
bun run preview      # Preview dist/ locally
```

---

## Updating Your Resume

1. Edit [`resume/Jai_Kumar_Badetiya_Resume.html`](resume/Jai_Kumar_Badetiya_Resume.html).
2. Open it in a Chromium browser and print/save as PDF (**A4**, **Headers and footers: Off**, **Background graphics: On**) to overwrite [`public/resume.pdf`](public/resume.pdf).
3. Run `bun run build` (or push to `main`) so `dist/resume.pdf` updates automatically.

---

## Deploying to GitHub Pages

1. Create a **public** repository named `ijaik/ijaik.github.io`.
2. In GitHub, open **Settings &rarr; Pages &rarr; Build and deployment &rarr; Source** and select **GitHub Actions**.
3. Push this project to `main` — [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) will lint, typecheck, build, and publish `dist/` to `https://ijaik.github.io/`.

Subpath project sites (such as `ijaik.github.io/imagepressor/` and `ijaik.github.io/PlayPal/`) continue to work independently alongside this root site.
