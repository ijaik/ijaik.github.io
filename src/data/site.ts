export const siteConfig = {
  name: "Jai",
  handle: "@ijaik",
  role: "Student & Web Developer",
  tagline:
    "Student and web developer building practical, clean software across web, native mobile, and client-side tooling.",
  siteUrl: "https://ijaik.github.io",
  github: "https://github.com/ijaik",
  linkedin: "https://www.linkedin.com/in/ijaik",
  email: "fghijaik@gmail.com",
  resumeUrl: "/resume.pdf",
} as const;
export const capabilities = [
  {
    group: "Web & Full Stack",
    items: [
      "React 19 & Next.js 16 (App Router, React Compiler)",
      "TypeScript & Tailwind CSS v4",
      "REST APIs, Server Actions & CORS Design",
      "Supabase (PostgreSQL, RLS, Atomic RPCs)",
    ],
  },
  {
    group: "Mobile & Native",
    items: [
      "Expo SDK & React Native (New Architecture)",
      "Expo Router & Adaptive Phone / Tablet UI",
      "Local Kotlin Modules & Android Media3",
      "Offline SQLite Libraries & LRU Caching",
    ],
  },
  {
    group: "Tooling & Media",
    items: [
      "Web Workers, OffscreenCanvas & Display P3",
      "Binary Parsing (JPEG APP1/APP2, WebP RIFF)",
      "Cloudinary Signed Uploads & EXIF Preservation",
      "Bun, Vite, Upstash Redis & Automated Testing",
    ],
  },
] as const;
