import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLenis } from "lenis/react";
import { siteConfig } from "../data/site";
const CURRENT_YEAR = new Date().getFullYear();
export function Footer() {
  const [copied, setCopied] = useState(false);
  const lenis = useLenis();
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };
  const scrollTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.05 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return (
    <footer
      id="contact"
      className="bg-gunmetal-100 pt-20 pb-12 text-ivory-500 sm:pt-28 sm:pb-14"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.036em] text-ivory-500">
              Let&apos;s build something practical
              <span className="text-fiery-500">.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-gunmetal-900">
              Open to internships, full-stack opportunities, and interesting
              open-source collaborations.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-w-53.75 items-center justify-center gap-2 rounded-md bg-fiery-500 px-5 py-3 text-sm font-semibold text-gunmetal-100 transition-colors hover:bg-fiery-600"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Email copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy email
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-rule-dark bg-gunmetal-200 px-4 py-3 text-sm font-medium text-ivory-500 transition-colors hover:border-gunmetal-700 hover:bg-gunmetal-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send mail
            </a>
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-rule-dark bg-gunmetal-200 px-4 py-3 text-sm font-medium text-ivory-500 transition-colors hover:border-gunmetal-700 hover:bg-gunmetal-300"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume PDF
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-75"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-6 border-t border-rule-dark pt-7 text-sm text-gunmetal-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ivory-500 transition-colors hover:text-fiery-600"
            >
              <GitHubIcon className="h-4 w-4" />
              github.com/ijaik
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ivory-500 transition-colors hover:text-fiery-600"
            >
              <LinkedInIcon className="h-4 w-4" />
              linkedin.com/in/ijaik
            </a>
            <span className="font-mono text-xs text-gunmetal-800">
              {siteConfig.email}
            </span>
          </div>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span className="text-xs text-gunmetal-800">
              © {CURRENT_YEAR} {siteConfig.name}
            </span>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-md border border-rule-dark px-3 py-1.5 text-xs font-medium text-ivory-500 transition-colors hover:border-fiery-500 hover:text-fiery-600"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
