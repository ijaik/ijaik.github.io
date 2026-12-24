import { Menu, X, FileText } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { siteConfig } from "../data/site";
const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    setMenuOpen(false);
    if (lenis) lenis.scrollTo(href, { offset: -72, duration: 1.05 });
    else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-200 ${
        scrolled
          ? "bg-ivory-500/92 backdrop-blur-md border-b border-rule"
          : "bg-ivory-500/80 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, "#top")}
          className="font-display text-xl font-extrabold tracking-tight text-gunmetal-100 transition-opacity hover:opacity-80"
        >
          {siteConfig.name}
          <span className="text-fiery-500">.</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className="text-sm font-medium text-gunmetal-500 underline-offset-4 transition-colors hover:text-gunmetal-100 hover:underline"
            >
              {item.label}
            </a>
          ))}
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-gunmetal-500/35 bg-ivory-800 px-3.5 py-1.5 text-sm font-medium text-gunmetal-100 transition-colors hover:border-gunmetal-200 hover:bg-gunmetal-200 hover:text-ivory-500"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-rule text-gunmetal-100 transition-colors hover:bg-ivory-700 md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScale }}
        className="h-0.5 w-full origin-left bg-fiery-500"
      />
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-rule bg-ivory-600 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className="rounded-md px-2 py-2.5 text-base font-medium text-gunmetal-200 transition-colors hover:bg-ivory-500"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-gunmetal-200 px-4 py-2.5 text-sm font-medium text-ivory-500"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume PDF
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
