import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { ProjectSlug } from "../data/projects";
import { capabilities } from "../data/site";
interface AboutSectionProps {
  onOpenProject: (slug: ProjectSlug) => void;
}
export function AboutSection({ onOpenProject }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-ivory-600 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2
              id="about-heading"
              className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-gunmetal-100"
            >
              Built for real use, not demos
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.06,
            }}
            className="lg:col-span-7"
          >
            <p className="max-w-[60ch] text-base leading-relaxed text-gunmetal-500 sm:text-lg">
              I&apos;m Jai, a student and web developer focused on shipping
              clean, dependable software — from editorial full-stack web apps to
              local-first Android tools and zero-dependency browser libraries.
            </p>
            <div className="mt-8 rounded-xl border border-rule bg-ivory-800 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium text-gunmetal-100">
                <button
                  type="button"
                  onClick={() => onOpenProject("imagepressor")}
                  className="underline decoration-fiery-400 underline-offset-4 transition-colors hover:text-fiery-400"
                >
                  imagepressor
                </button>
                <ArrowRight
                  className="h-3.5 w-3.5 text-fiery-400"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => onOpenProject("momented")}
                  className="underline decoration-fiery-400 underline-offset-4 transition-colors hover:text-fiery-400"
                >
                  momented
                </button>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-gunmetal-500">
                My own compression library powers client-side uploads inside
                momented, shrinking camera photos in a Web Worker while keeping
                EXIF metadata and color profiles intact before direct upload to
                Cloudinary.
              </p>
            </div>
          </motion.div>
        </div>
        <div className="mt-16 grid gap-10 border-t border-rule pt-12 md:grid-cols-3 md:gap-8">
          {capabilities.map((col, idx) => (
            <motion.div
              key={col.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
                delay: idx * 0.05,
              }}
            >
              <h3 className="font-display text-lg font-bold text-gunmetal-100">
                {col.group}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-gunmetal-500">
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
