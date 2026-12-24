import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projects, type Project, type ProjectSlug } from "../data/projects";
import { ImagepressorShowcase } from "./ImagepressorShowcase";
interface ProjectShowcaseProps {
  onOpenProject: (slug: ProjectSlug) => void;
}
function MomentedSpread({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <section
      aria-labelledby="project-momented"
      className="border-t border-rule bg-ivory-500 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <img
              src={project.icon}
              alt=""
              aria-hidden="true"
              className="h-9 w-9 rounded-lg border border-rule bg-gunmetal-100 p-1"
            />
            <span className="font-mono text-xs text-gunmetal-600 font-tabular">
              {project.yearLabel}
            </span>
          </div>
          <h3
            id="project-momented"
            className="mt-5 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-gunmetal-100"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-fiery-400">
            {project.category}
          </p>
          <p className="mt-5 text-base leading-relaxed text-gunmetal-500">
            {project.description}
          </p>
          <ul
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Key technologies"
          >
            {project.specs.map((spec) => (
              <li
                key={spec}
                className="rounded-md border border-rule bg-ivory-800 px-2.5 py-1 font-mono text-xs text-gunmetal-500"
              >
                {spec}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-gunmetal-600">{project.accentNote}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-md bg-gunmetal-200 px-4 py-2.5 text-sm font-semibold text-ivory-500 transition-colors hover:bg-fiery-400 hover:text-ivory-900"
            >
              Read case study
            </button>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-gunmetal-200 underline decoration-rule underline-offset-4 transition-colors hover:text-fiery-400 hover:decoration-fiery-400"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="relative lg:col-span-7"
        >
          <button
            type="button"
            onClick={onOpen}
            aria-label="Open momented screenshots and case study"
            className="group block w-full overflow-hidden rounded-2xl border border-gunmetal-500/20 bg-gunmetal-100 shadow-[0_24px_60px_-28px_rgba(11,12,13,0.4)]"
          >
            <div className="flex items-center gap-1.5 border-b border-gunmetal-400 bg-gunmetal-200 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-gunmetal-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-gunmetal-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-fiery-500" />
              <span className="ml-3 font-mono text-[11px] text-gunmetal-800">
                momented.vercel.app
              </span>
            </div>
            <div className="aspect-video w-full overflow-hidden bg-gunmetal-100">
              <img
                src="/images/momented/desktop.webp"
                alt="Momented desktop editorial hero showcasing dusk photography"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
              />
            </div>
          </button>
          <button
            type="button"
            onClick={onOpen}
            aria-label="Open momented mobile preview"
            className="absolute -bottom-8 left-4 hidden w-34.5 overflow-hidden rounded-[20px] border-[5px] border-gunmetal-200 bg-gunmetal-100 shadow-[0_24px_45px_-16px_rgba(11,12,13,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:block lg:-left-6"
          >
            <div className="aspect-9/16 w-full overflow-hidden">
              <img
                src="/images/momented/mobile.webp"
                alt="Momented mobile interface"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
function PlayPalSpread({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const [device, setDevice] = useState<"phone" | "tablet">("phone");
  return (
    <section
      aria-labelledby="project-playpal"
      className="bg-gunmetal-200 py-20 text-ivory-500 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <div
              role="group"
              aria-label="PlayPal form factor"
              className="inline-flex rounded-md border border-rule-dark bg-gunmetal-100 p-1"
            >
              {(["phone", "tablet"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDevice(mode)}
                  aria-pressed={device === mode}
                  className={`relative rounded-[5px] px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    device === mode
                      ? "text-gunmetal-100"
                      : "text-gunmetal-800 hover:text-ivory-500"
                  }`}
                >
                  {device === mode && (
                    <motion.span
                      layoutId="playpal-device-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-[5px] bg-fiery-500"
                    />
                  )}
                  <span className="relative z-10">{mode}</span>
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-gunmetal-800">
              {device === "phone" ? "1080 × 2400" : "2560 × 1600"}
            </span>
          </div>
          <div className="min-h-85 sm:min-h-102.5">
            <AnimatePresence mode="wait">
              {device === "phone" ? (
                <motion.div
                  key="playpal-phone"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-3 items-center gap-3 sm:gap-5"
                >
                  {[
                    {
                      src: "/images/playpal/phone-home.webp",
                      alt: "PlayPal phone home screen with mixes and mood filters",
                      offset: "translate-y-3",
                    },
                    {
                      src: "/images/playpal/phone-player.webp",
                      alt: "PlayPal phone full-screen music player",
                      offset: "-translate-y-2",
                    },
                    {
                      src: "/images/playpal/phone-lyrics.webp",
                      alt: "PlayPal phone synced lyrics screen",
                      offset: "translate-y-3",
                    },
                  ].map((shot) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={onOpen}
                      className={`group overflow-hidden rounded-[22px] border-4 border-gunmetal-400 bg-ivory-900 shadow-[0_24px_45px_-20px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:-translate-y-1 ${shot.offset}`}
                    >
                      <div className="aspect-9/19.5 w-full overflow-hidden">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </button>
                  ))}
                </motion.div>
              ) : (
                <motion.button
                  key="playpal-tablet"
                  type="button"
                  onClick={onOpen}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="block w-full overflow-hidden rounded-[20px] border-[6px] border-gunmetal-400 bg-ivory-900 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.78)] transition-transform duration-300 hover:scale-[1.01]"
                >
                  <div className="aspect-16/10 w-full overflow-hidden">
                    <img
                      src="/images/playpal/tablet-player-lyrics.webp"
                      alt="PlayPal tablet two-column Now Playing view with synced lyrics"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <img
              src={project.icon}
              alt=""
              aria-hidden="true"
              className="h-9 w-9 rounded-lg bg-ivory-500 p-1"
            />
            <span className="font-mono text-xs text-gunmetal-800 font-tabular">
              {project.yearLabel}
            </span>
          </div>
          <h3
            id="project-playpal"
            className="mt-5 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ivory-500"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-fiery-600">
            {project.category}
          </p>
          <p className="mt-5 text-base leading-relaxed text-gunmetal-900">
            {project.description}
          </p>
          <ul
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Key technologies"
          >
            {project.specs.map((spec) => (
              <li
                key={spec}
                className="rounded-md border border-rule-dark bg-gunmetal-100 px-2.5 py-1 font-mono text-xs text-gunmetal-900"
              >
                {spec}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-gunmetal-800">{project.accentNote}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-md bg-fiery-500 px-4 py-2.5 text-sm font-semibold text-gunmetal-100 transition-colors hover:bg-fiery-600"
            >
              Read case study
            </button>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-ivory-500 underline decoration-gunmetal-600 underline-offset-4 transition-colors hover:text-fiery-600 hover:decoration-fiery-600"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
function ImagepressorSpread({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <section
      aria-labelledby="project-imagepressor"
      className="border-b border-rule bg-ivory-500 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <img
              src={project.icon}
              alt=""
              aria-hidden="true"
              className="h-9 w-9 rounded-lg"
            />
            <span className="font-mono text-xs text-gunmetal-600 font-tabular">
              {project.yearLabel}
            </span>
          </div>
          <h3
            id="project-imagepressor"
            className="mt-5 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-gunmetal-100"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-fiery-400">
            {project.category}
          </p>
          <p className="mt-5 text-base leading-relaxed text-gunmetal-500">
            {project.description}
          </p>
          <ul
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Key technologies"
          >
            {project.specs.map((spec) => (
              <li
                key={spec}
                className="rounded-md border border-rule bg-ivory-800 px-2.5 py-1 font-mono text-xs text-gunmetal-500"
              >
                {spec}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-gunmetal-600">{project.accentNote}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-md bg-gunmetal-200 px-4 py-2.5 text-sm font-semibold text-ivory-500 transition-colors hover:bg-fiery-400 hover:text-ivory-900"
            >
              Read case study
            </button>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-gunmetal-200 underline decoration-rule underline-offset-4 transition-colors hover:text-fiery-400 hover:decoration-fiery-400"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="lg:col-span-7"
        >
          <ImagepressorShowcase />
        </motion.div>
      </div>
    </section>
  );
}
export function ProjectShowcase({ onOpenProject }: ProjectShowcaseProps) {
  const momented = projects.find((p) => p.slug === "momented")!;
  const playpal = projects.find((p) => p.slug === "playpal")!;
  const imagepressor = projects.find((p) => p.slug === "imagepressor")!;
  return (
    <div id="work" className="scroll-mt-16">
      <div className="border-t border-rule bg-ivory-500 pt-16 pb-8 sm:pt-20 sm:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.032em] text-gunmetal-100">
            Selected work
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-gunmetal-600">
            Three complete, open-source builds spanning a full-stack web app, an
            Android client, and a published npm package.
          </p>
        </div>
      </div>
      <MomentedSpread
        project={momented}
        onOpen={() => onOpenProject("momented")}
      />
      <PlayPalSpread
        project={playpal}
        onOpen={() => onOpenProject("playpal")}
      />
      <ImagepressorSpread
        project={imagepressor}
        onOpen={() => onOpenProject("imagepressor")}
      />
    </div>
  );
}
