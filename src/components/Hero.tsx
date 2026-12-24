import { ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { ProjectSlug } from "../data/projects";
import { siteConfig } from "../data/site";
interface HeroProps {
  onOpenProject: (slug: ProjectSlug) => void;
}
export function Hero({ onOpenProject }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const lenis = useLenis();
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const mainY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -68]);
  const scrollToWork = () => {
    if (lenis) lenis.scrollTo("#work", { offset: -72, duration: 1.05 });
    else
      document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };
  return (
    <section
      id="top"
      ref={stageRef}
      className="relative bg-ivory-500 pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-6">
          <h1 className="font-display text-[clamp(2.85rem,6vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.038em] text-gunmetal-100">
            Practical software, built to stay fast
            <span className="text-fiery-500">.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-gunmetal-500 sm:text-lg">
            {siteConfig.tagline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              onClick={scrollToWork}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-md bg-fiery-400 px-5 py-3 text-sm font-semibold text-ivory-900 shadow-sm transition-colors hover:bg-fiery-300"
            >
              View selected work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-gunmetal-500/35 bg-ivory-800 px-4 py-3 text-sm font-medium text-gunmetal-100 transition-colors hover:border-gunmetal-200 hover:bg-gunmetal-200 hover:text-ivory-500"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-70"
                aria-hidden="true"
              />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-gunmetal-500/35 bg-ivory-800 px-4 py-3 text-sm font-medium text-gunmetal-100 transition-colors hover:border-gunmetal-200 hover:bg-gunmetal-200 hover:text-ivory-500"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-70"
                aria-hidden="true"
              />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rule pt-5 text-sm text-gunmetal-600">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 font-medium text-gunmetal-200 transition-colors hover:text-fiery-400"
            >
              {copied ? (
                <>
                  <Check
                    className="h-4 w-4 text-fiery-400"
                    aria-hidden="true"
                  />
                  <span>Copied {siteConfig.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </>
              )}
            </button>
            <span className="font-mono text-xs text-gunmetal-600 font-tabular">
              3 shipped projects · {siteConfig.handle}
            </span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:mx-0 lg:max-w-none">
          <motion.button
            type="button"
            style={{ y: mainY }}
            onClick={() => onOpenProject("momented")}
            aria-label="Inspect momented case study"
            className="group block w-full overflow-hidden rounded-xl border border-gunmetal-500/20 bg-gunmetal-200 text-left shadow-[0_24px_60px_-24px_rgba(11,12,13,0.42)] transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="aspect-video w-full overflow-hidden bg-gunmetal-100">
              <img
                src="/images/momented/desktop.webp"
                alt="momented photography journal hero interface"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-ivory-500">
              <div>
                <span className="font-display text-sm font-bold tracking-tight">
                  momented
                </span>
                <span className="ml-2.5 text-xs text-gunmetal-800">
                  Journal &amp; Wallpaper API
                </span>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-fiery-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </motion.button>
          <motion.button
            type="button"
            style={{ y: phoneY }}
            onClick={() => onOpenProject("playpal")}
            aria-label="Inspect PlayPal case study"
            className="group absolute -bottom-10 right-3 hidden w-35.5 overflow-hidden rounded-[22px] border-[5px] border-gunmetal-200 bg-ivory-900 shadow-[0_26px_48px_-18px_rgba(11,12,13,0.5)] transition-transform duration-300 hover:scale-[1.03] sm:block lg:-bottom-12 lg:right-6 lg:w-40.5"
          >
            <div className="aspect-9/19.5 w-full overflow-hidden bg-ivory-900">
              <img
                src="/images/playpal/phone-home.webp"
                alt="PlayPal Android home screen"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => onOpenProject("imagepressor")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Inspect imagepressor case study"
            className="mt-4 flex w-full items-center justify-between rounded-lg border border-rule bg-ivory-800 px-4 py-3 text-left transition-colors hover:border-gunmetal-500/45 sm:mt-5 sm:max-w-[calc(100%-175px)] lg:max-w-[calc(100%-200px)]"
          >
            <div className="flex items-center gap-3">
              <img
                src="/images/imagepressor/icon.svg"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 shrink-0 rounded-md"
              />
              <div>
                <div className="font-display text-sm font-bold text-gunmetal-100">
                  imagepressor
                </div>
                <div className="font-mono text-[11px] text-gunmetal-600 font-tabular">
                  ~7 KB min+gzip · 0 deps
                </div>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-fiery-400"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
