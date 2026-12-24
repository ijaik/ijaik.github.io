export type ProjectSlug = "momented" | "playpal" | "imagepressor";
export interface ProjectLink {
  label: string;
  href: string;
  kind: "primary" | "secondary";
}
export interface GalleryShot {
  id: string;
  label: string;
  src: string;
  alt: string;
  device: "desktop" | "phone" | "tablet";
  width: number;
  height: number;
}
export interface Project {
  slug: ProjectSlug;
  title: string;
  category: string;
  summary: string;
  description: string;
  yearLabel: string;
  license: string;
  icon: string;
  accentNote: string;
  specs: string[];
  stack: string[];
  links: ProjectLink[];
  highlights: {
    title: string;
    detail: string;
  }[];
  architecture: {
    label: string;
    value: string;
  }[];
  gallery: GalleryShot[];
}
export const projects: Project[] = [
  {
    slug: "momented",
    title: "momented",
    category: "Full-Stack Web & Public API",
    summary:
      "An editorial photography journal and CORS-enabled wallpaper API with a custom studio CMS.",
    description:
      "Built with Next.js 16, Supabase, and Cloudinary to curate photographs by composition rule, calendar month, and visual series while exposing a resilient public random-wallpaper endpoint.",
    yearLabel: "Next.js 16 · 65 tests",
    license: "MIT / CC0 1.0",
    icon: "/images/momented/icon.svg",
    accentNote: "Uses imagepressor in production for EXIF-safe client uploads.",
    specs: ["Next.js 16", "Supabase RLS", "Cloudinary", "Upstash Redis"],
    stack: [
      "Next.js 16 (App Router, React Compiler)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase (PostgreSQL & RLS)",
      "Cloudinary Signed Uploads",
      "Upstash Redis",
      "imagepressor",
      "Bun",
    ],
    links: [
      {
        label: "Live site",
        href: "https://momented.vercel.app",
        kind: "primary",
      },
      {
        label: "API docs",
        href: "https://momented.vercel.app/developers",
        kind: "secondary",
      },
      {
        label: "Source",
        href: "https://github.com/ijaik/momented",
        kind: "secondary",
      },
    ],
    highlights: [
      {
        title: "Public Wallpaper API",
        detail:
          "/api/v1/photos/random supports orientation filters, direct CDN redirects, download headers, static edge fallbacks, and sliding-window rate limiting (60 req/hr per IP via Upstash Redis).",
      },
      {
        title: "Database-Backed Studio CMS",
        detail:
          "Stateful sessions stored in Supabase with single-device or global logout, bcrypt password hashes, __Host- HttpOnly SameSite=Strict cookies, and multi-tier brute-force lockout.",
      },
      {
        title: "Signed Direct Uploads + EXIF Pipeline",
        detail:
          "Server-signed HMAC uploads go straight to Cloudinary without buffering images in memory, compressed client-side with imagepressor so camera metadata stays intact.",
      },
      {
        title: "Editorial Presentation & SEO",
        detail:
          "Responsive masonry layouts, photographic series essays, formatted EXIF telemetry, Schema.org JSON-LD, dynamic OpenGraph cards, and automated sitemaps.",
      },
    ],
    architecture: [
      {
        label: "Rendering",
        value: "App Router · React 19 use cache · React Compiler",
      },
      {
        label: "Database",
        value: "PostgreSQL with RLS & atomic RPC procedures",
      },
      {
        label: "Media",
        value: "Cloudinary direct signed upload + imagepressor",
      },
      {
        label: "Quality",
        value: "65 Bun unit tests across 8 suites · Biome + ESLint",
      },
    ],
    gallery: [
      {
        id: "desktop",
        label: "Desktop",
        src: "/images/momented/desktop.webp",
        alt: "Momented desktop editorial hero showing dusk photography with silhouette and clean navigation",
        device: "desktop",
        width: 1280,
        height: 720,
      },
      {
        id: "mobile",
        label: "Mobile",
        src: "/images/momented/mobile.webp",
        alt: "Momented mobile homepage displaying warm sunset sky framing the journal headline",
        device: "phone",
        width: 720,
        height: 1280,
      },
    ],
  },
  {
    slug: "playpal",
    title: "PlayPal",
    category: "Android App · Expo & Kotlin",
    summary:
      "An open-source, ad-free, guest-first YouTube Music player for Android with no login or backend server.",
    description:
      "Designed with calm monochrome surfaces so album artwork brings the color. Pairs a local Kotlin NewPipe Extractor module with Media3 playback, synced LRCLIB lyrics, and an offline SQLite library.",
    yearLabel: "v1.0.3 · Android 7.0+",
    license: "GPL-3.0",
    icon: "/images/playpal/icon.svg",
    accentNote:
      "Adaptive phone bottom bar and tablet two-column studio layout.",
    specs: ["Expo SDK 58", "Kotlin module", "SQLite + LRU", "Media3"],
    stack: [
      "Expo SDK 58",
      "React Native 0.88 (New Architecture)",
      "Expo Router",
      "Local Kotlin Module (NewPipe Extractor)",
      "youtubei.js & LRCLIB",
      "Uniwind (Tailwind CSS v4)",
      "Zustand & TanStack Query",
      "expo-audio (Media3) & expo-sqlite",
      "EAS Cloud split APKs",
    ],
    links: [
      {
        label: "Download APK",
        href: "https://github.com/ijaik/PlayPal/releases/latest",
        kind: "primary",
      },
      {
        label: "Pages site",
        href: "https://ijaik.github.io/PlayPal/",
        kind: "secondary",
      },
      {
        label: "Source",
        href: "https://github.com/ijaik/PlayPal",
        kind: "secondary",
      },
    ],
    highlights: [
      {
        title: "No Login, No Server",
        detail:
          "Resolves audio streams directly on-device via a custom Kotlin Expo module built on NewPipe Extractor plus youtubei.js, keeping history and playlists strictly local.",
      },
      {
        title: "Offline Downloads & 2 GB LRU Cache",
        detail:
          "Chunked writer and SQLite metadata index power instant resume, local playlists, offline playback, and automatic cache eviction without exceeding storage caps.",
      },
      {
        title: "Synced Lyrics & Interactive Queue",
        detail:
          "Time-synced LRCLIB lyrics with YouTube Music fallback, drag-to-reorder queues, swipe-to-remove, sleep timer, playback speed control, and Surprise discovery mode.",
      },
      {
        title: "Adaptive Phone & Tablet Experience",
        detail:
          "Transitions cleanly from a phone bottom bar to a tablet navigation rail and two-column Now Playing studio view at 600dp+, shipping arm64-v8a & armeabi-v7a split APKs.",
      },
    ],
    architecture: [
      {
        label: "Runtime",
        value: "React Native New Architecture + React Compiler",
      },
      {
        label: "Audio",
        value: "Media3 ExoPlayer + MediaSessionService controls",
      },
      {
        label: "Storage",
        value: "expo-sqlite local library + 2 GB LRU audio cache",
      },
      {
        label: "Releases",
        value: "GitHub Actions + EAS split APKs + in-app updater",
      },
    ],
    gallery: [
      {
        id: "phone-home",
        label: "Home",
        src: "/images/playpal/phone-home.webp",
        alt: "PlayPal phone Home screen with Afternoon Moments, mood filters, Song mixes, and persistent MiniPlayer",
        device: "phone",
        width: 720,
        height: 1600,
      },
      {
        id: "phone-player",
        label: "Player",
        src: "/images/playpal/phone-player.webp",
        alt: "PlayPal full-screen Player view with album artwork, playback controls, speed, and Moment Radio",
        device: "phone",
        width: 720,
        height: 1600,
      },
      {
        id: "phone-lyrics",
        label: "Lyrics",
        src: "/images/playpal/phone-lyrics.webp",
        alt: "PlayPal synced lyrics screen highlighting the active verse in monochrome UI",
        device: "phone",
        width: 720,
        height: 1600,
      },
      {
        id: "phone-queue",
        label: "Queue",
        src: "/images/playpal/phone-queue.webp",
        alt: "PlayPal interactive playback queue supporting reordering and removal",
        device: "phone",
        width: 720,
        height: 1600,
      },
      {
        id: "phone-library",
        label: "Library",
        src: "/images/playpal/phone-library.webp",
        alt: "PlayPal offline local library containing likes, downloads, cached songs, and playlists",
        device: "phone",
        width: 720,
        height: 1600,
      },
      {
        id: "tablet-player",
        label: "Tablet player",
        src: "/images/playpal/tablet-player-lyrics.webp",
        alt: "PlayPal tablet two-column Now Playing studio pairing album artwork with synced lyrics",
        device: "tablet",
        width: 1440,
        height: 900,
      },
      {
        id: "tablet-home",
        label: "Tablet home",
        src: "/images/playpal/tablet-home.webp",
        alt: "PlayPal tablet Home view featuring adaptive left navigation rail and multi-column offline shelf",
        device: "tablet",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "imagepressor",
    title: "imagepressor",
    category: "Open-Source npm Library",
    summary:
      "A zero-dependency client-side image compression library running in a Web Worker while keeping EXIF and Display P3 ICC profiles intact.",
    description:
      "Engineered in pure TypeScript (~7 KB min+gzip) using native Web Platform APIs. Handles JPEG APP1/APP2 splicing, custom WebP RIFF VP8X muxing, wide-gamut canvas guards, AbortSignal cancellation, and anti-expansion checks.",
    yearLabel: "v0.2.4 · ~7 KB min+gzip",
    license: "MIT",
    icon: "/images/imagepressor/icon.svg",
    accentNote: "Zero runtime dependencies, no WASM, no server round-trips.",
    specs: ["Pure TypeScript", "Web Workers", "WebP RIFF muxer", "0 deps"],
    stack: [
      "TypeScript",
      "Inline blob: Web Worker",
      "OffscreenCanvas & createImageBitmap",
      "Display P3 Color Space",
      "JPEG APP1 / APP2 Segment Splicer",
      "Pure-TS WebP RIFF / VP8X Muxer",
      "AbortSignal & Progress Callbacks",
      "Bun Build & Test",
    ],
    links: [
      {
        label: "Live playground",
        href: "https://ijaik.github.io/imagepressor/",
        kind: "primary",
      },
      {
        label: "npm package",
        href: "https://www.npmjs.com/package/imagepressor",
        kind: "secondary",
      },
      {
        label: "Source",
        href: "https://github.com/ijaik/imagepressor",
        kind: "secondary",
      },
    ],
    highlights: [
      {
        title: "Off-Main-Thread Inline Worker",
        detail:
          "Spins up a CSP-aware inline blob: Web Worker using createImageBitmap and OffscreenCanvas so 4K camera uploads stay smooth at 60 fps, with automatic main-thread fallback.",
      },
      {
        title: "Bi-Directional EXIF & Display P3 Preservation",
        detail:
          "Preserves JPEG APP1/APP2 markers and includes a pure TypeScript WebP RIFF muxer that upgrades VP8 streams to extended VP8X containers without WASM or Node dependencies.",
      },
      {
        title: "Color-Space & Anti-Expansion Guards",
        detail:
          "Requests a display-p3 canvas only when matching ICC profiles exist, avoids stamping wide-gamut profiles onto sRGB-clamped pixels, and prevents WebP lossless inflation.",
      },
      {
        title: "Zero-Memory Chunk-Hopping Parser",
        detail:
          "getImageMetadata() hops straight past multi-megabyte pixel frames to inspect camera hardware, orientation, and color profiles with minimal memory overhead.",
      },
    ],
    architecture: [
      { label: "Size", value: "~7 KB min+gzip · zero runtime dependencies" },
      {
        label: "Formats",
        value: "JPEG & WebP output (PNG alpha -> WebP default)",
      },
      {
        label: "Concurrency",
        value: "Single reused worker session + AbortSignal",
      },
      { label: "Baseline", value: "Chrome 112+ · Firefox 115+ · Safari 16.4+" },
    ],
    gallery: [],
  },
];
export const imagepressorStages = [
  {
    progress: 10,
    stage: "Extracting metadata",
    file: "src/jpeg.ts",
    summary:
      "Hops past pixel frames to collect raw EXIF APP1, ICC APP2 segments, and detect Display P3 profiles before decoding.",
    jpegDetail:
      "Reads APP1 (EXIF) + APP2 (ICC) & normalizes orientation tag -> 1",
    webpDetail: "Scans RIFF chunks directly to isolate EXIF and ICCP payloads",
  },
  {
    progress: 30,
    stage: "Compressing pixels",
    file: "src/worker.ts",
    summary:
      "Decodes and scales inside an inline blob: Web Worker via OffscreenCanvas with main-thread fallback if blocked.",
    jpegDetail:
      "Encodes image/jpeg frame; requests display-p3 context when matched",
    webpDetail:
      "Encodes image/webp frame with alpha preserved; avoids main-thread jank",
  },
  {
    progress: 65,
    stage: "Optimizing file size",
    file: "src/index.ts",
    summary:
      "Reuses the same worker session for up to 3 adaptive passes when a maxSizeMB ceiling is requested.",
    jpegDetail: "Scales down proportionally with quality floor guard (0.40)",
    webpDetail:
      "Stops early on WebKit PNG fallback so lossless frames never loop",
  },
  {
    progress: 85,
    stage: "Preserving metadata",
    file: "src/webp.ts",
    summary:
      "Splices original camera EXIF and verified ICC profiles back into the actual encoded output format.",
    jpegDetail: "Re-injects normalized APP1/APP2 segments after SOI marker",
    webpDetail:
      "Upgrades simple VP8 bitstream into extended VP8X with EXIF + ICCP",
  },
  {
    progress: 100,
    stage: "Complete",
    file: "src/index.ts",
    summary:
      "Runs strict anti-expansion guard and preserves original File name and lastModified timestamp.",
    jpegDetail: "Returns original bytes if same-format output grows larger",
    webpDetail: "Skips VP8L inflation and returns clean File ready for upload",
  },
] as const;
