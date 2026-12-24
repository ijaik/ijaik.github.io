import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { Project } from "../data/projects";
import { ImagepressorShowcase } from "./ImagepressorShowcase";
interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}
function DrawerContent({
  project,
  onClose,
  closeBtnRef,
}: {
  project: Project;
  onClose: () => void;
  closeBtnRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const [shotIndex, setShotIndex] = useState(0);
  const activeShot = project.gallery[shotIndex];
  return (
    <motion.div
      key={project.slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="flex h-full w-full justify-end"
    >
      <motion.aside
        role="document"
        data-lenis-prevent
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 360, damping: 36 }}
        className="flex h-full w-full max-w-2xl flex-col overflow-hidden bg-ivory-500 text-gunmetal-200 shadow-[0_0_60px_rgba(11,12,13,0.45)]"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-rule bg-ivory-600 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <img
              src={project.icon}
              alt=""
              aria-hidden="true"
              className="h-8 w-8 rounded-lg border border-rule bg-gunmetal-100 p-0.5"
            />
            <div>
              <h2
                id="drawer-title"
                className="font-display text-xl font-extrabold leading-tight tracking-tight text-gunmetal-100"
              >
                {project.title}
              </h2>
              <p className="font-mono text-[11px] text-gunmetal-600 font-tabular">
                {project.yearLabel} · {project.license}
              </p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-rule bg-ivory-800 text-gunmetal-100 transition-colors hover:border-gunmetal-200 hover:bg-gunmetal-200 hover:text-ivory-500"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-8"
        >
          <p className="text-base leading-relaxed text-gunmetal-500 sm:text-lg">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                  link.kind === "primary"
                    ? "bg-fiery-400 text-ivory-900 hover:bg-fiery-300"
                    : "border border-gunmetal-500/35 bg-ivory-800 text-gunmetal-100 hover:border-gunmetal-200 hover:bg-gunmetal-200 hover:text-ivory-500"
                }`}
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
          {project.gallery.length > 0 && activeShot ? (
            <div className="mt-8">
              <div className="overflow-hidden rounded-xl border border-rule bg-gunmetal-200 p-3 sm:p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeShot.id}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.18 }}
                    className={`mx-auto overflow-hidden rounded-lg bg-gunmetal-100 ${
                      activeShot.device === "phone" ? "max-w-58.75" : "w-full"
                    }`}
                  >
                    <img
                      src={activeShot.src}
                      alt={activeShot.alt}
                      className="h-auto w-full object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              {project.gallery.length > 1 && (
                <div
                  role="tablist"
                  aria-label={`${project.title} screenshots`}
                  className="mt-3 flex flex-wrap gap-1.5"
                >
                  {project.gallery.map((shot, idx) => (
                    <button
                      key={shot.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === shotIndex}
                      onClick={() => setShotIndex(idx)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        idx === shotIndex
                          ? "border-gunmetal-200 bg-gunmetal-200 text-ivory-500"
                          : "border-rule bg-ivory-800 text-gunmetal-500 hover:border-gunmetal-500/45 hover:text-gunmetal-100"
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-8">
              <ImagepressorShowcase />
            </div>
          )}
          <div className="mt-10 border-t border-rule pt-7">
            <h3 className="font-display text-xl font-bold text-gunmetal-100">
              Engineering highlights
            </h3>
            <dl className="mt-4 divide-y divide-rule">
              {project.highlights.map((item) => (
                <div key={item.title} className="py-4 first:pt-1">
                  <dt className="font-display text-base font-bold text-gunmetal-100">
                    {item.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-gunmetal-500">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-8 border-t border-rule pt-7">
            <h3 className="font-display text-xl font-bold text-gunmetal-100">
              Architecture notes
            </h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.architecture.map((row) => (
                <div
                  key={row.label}
                  className="rounded-lg border border-rule bg-ivory-800 p-3.5"
                >
                  <dt className="font-mono text-[11px] uppercase text-gunmetal-600">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-gunmetal-100">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-8 border-t border-rule pt-7 pb-4">
            <h3 className="font-display text-xl font-bold text-gunmetal-100">
              Stack
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-rule bg-ivory-800 px-2.5 py-1 font-mono text-xs text-gunmetal-500"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}
export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project) {
      lenis?.stop();
      if (!dialog.open) dialog.showModal();
      const id = window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
    lenis?.start();
  }, [project, lenis]);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [onClose]);
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="case-drawer fixed inset-0 m-0 h-dvh w-screen"
    >
      <AnimatePresence
        onExitComplete={() => {
          const dialog = dialogRef.current;
          if (dialog?.open) dialog.close();
        }}
      >
        {project && (
          <DrawerContent
            key={project.slug}
            project={project}
            onClose={onClose}
            closeBtnRef={closeBtnRef}
          />
        )}
      </AnimatePresence>
    </dialog>
  );
}
