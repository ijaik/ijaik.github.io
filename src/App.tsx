import { ReactLenis, type LenisRef } from "lenis/react";
import { cancelFrame, frame, MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProjectDrawer } from "./components/ProjectDrawer";
import { ProjectShowcase } from "./components/ProjectShowcase";
import { projects, type ProjectSlug } from "./data/projects";
function parseProjectHash(): ProjectSlug | null {
  const hash = window.location.hash;
  if (!hash.startsWith("#project/")) return null;
  const slug = hash.slice("#project/".length) as ProjectSlug;
  return projects.some((p) => p.slug === slug) ? slug : null;
}
export default function App() {
  const lenisRef = useRef<LenisRef>(null);
  const [activeSlug, setActiveSlug] = useState<ProjectSlug | null>(() =>
    parseProjectHash(),
  );
  const [prefersReduced, setPrefersReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (prefersReduced) return;
    const update = (data: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(data.timestamp);
    };
    frame.setup(update, true);
    return () => cancelFrame(update);
  }, [prefersReduced]);
  useEffect(() => {
    const onHashChange = () => setActiveSlug(parseProjectHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  const openProject = (slug: ProjectSlug) => {
    setActiveSlug(slug);
    window.history.pushState(null, "", `#project/${slug}`);
  };
  const closeProject = () => {
    setActiveSlug(null);
    if (window.location.hash.startsWith("#project/")) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
  };
  const activeProject = activeSlug
    ? (projects.find((p) => p.slug === activeSlug) ?? null)
    : null;
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        ref={lenisRef}
        options={{
          autoRaf: false,
          lerp: 0.09,
          smoothWheel: !prefersReduced,
        }}
      >
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-gunmetal-100 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory-500"
        >
          Skip to selected work
        </a>
        <Navbar />
        <main>
          <Hero onOpenProject={openProject} />
          <ProjectShowcase onOpenProject={openProject} />
          <AboutSection onOpenProject={openProject} />
        </main>
        <Footer />
        <ProjectDrawer project={activeProject} onClose={closeProject} />
      </ReactLenis>
    </MotionConfig>
  );
}
