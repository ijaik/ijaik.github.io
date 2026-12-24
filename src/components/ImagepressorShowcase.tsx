import { Check, Copy, Cpu, Layers, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { imagepressorStages } from "../data/projects";
type FormatMode = "webp" | "jpeg";
export function ImagepressorShowcase() {
  const formatPillId = useId();
  const [stageIndex, setStageIndex] = useState(3);
  const [format, setFormat] = useState<FormatMode>("webp");
  const [copiedCmd, setCopiedCmd] = useState(false);
  const active = imagepressorStages[stageIndex];
  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText("bun add imagepressor");
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      setCopiedCmd(false);
    }
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-gunmetal-500/20 bg-gunmetal-200 text-ivory-500 shadow-[0_24px_60px_-28px_rgba(11,12,13,0.45)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-dark px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/imagepressor/icon.svg"
            alt="imagepressor icon"
            aria-hidden="true"
            className="h-6 w-6 rounded"
          />
          <span className="font-mono text-xs font-medium text-gunmetal-900">
            compression pipeline
          </span>
        </div>
        <div
          role="group"
          aria-label="Output container format"
          className="inline-flex rounded-md border border-rule-dark bg-gunmetal-100 p-0.5"
        >
          {(["webp", "jpeg"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFormat(mode)}
              aria-pressed={format === mode}
              className={`relative rounded-[5px] px-3 py-1 font-mono text-[11px] font-medium uppercase transition-colors ${
                format === mode
                  ? "text-gunmetal-100"
                  : "text-gunmetal-800 hover:text-ivory-500"
              }`}
            >
              {format === mode && (
                <motion.span
                  layoutId={formatPillId}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-[5px] bg-fiery-500"
                />
              )}
              <span className="relative z-10">{mode}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="px-5 pt-5 pb-6 sm:px-6">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-gunmetal-800">{active.file}</span>
          <span className="font-mono font-medium text-fiery-600 font-tabular">
            {active.progress}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gunmetal-400">
          <motion.div
            className="h-full origin-left rounded-full bg-fiery-500"
            animate={{ scaleX: active.progress / 100 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          />
        </div>
        <div
          role="tablist"
          aria-label="Compression stages"
          className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5"
        >
          {imagepressorStages.map((step, idx) => {
            const isSelected = idx === stageIndex;
            return (
              <button
                key={step.stage}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setStageIndex(idx)}
                className={`relative rounded-md border px-2.5 py-2 text-left transition-colors ${
                  isSelected
                    ? "border-fiery-500 bg-gunmetal-300 text-ivory-500"
                    : "border-rule-dark bg-gunmetal-100/70 text-gunmetal-800 hover:border-gunmetal-600 hover:text-ivory-500"
                }`}
              >
                <span className="block font-mono text-[10px] text-fiery-600 font-tabular">
                  {step.progress}%
                </span>
                <span className="mt-0.5 block text-[11px] leading-snug font-medium">
                  {step.stage.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-5 min-h-31.5 rounded-xl border border-rule-dark bg-gunmetal-100 p-4 sm:p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${stageIndex}-${format}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-ivory-500">
                  {active.stage}
                </h4>
                <span className="font-mono text-[11px] uppercase text-fiery-600">
                  {format === "webp" ? "VP8X · RIFF" : "APP1 / APP2"}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gunmetal-900">
                {active.summary}
              </p>
              <p className="mt-3 border-t border-rule-dark pt-3 font-mono text-xs text-gunmetal-800">
                {format === "webp" ? active.webpDetail : active.jpegDetail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-5 flex flex-col gap-3 border-t border-rule-dark pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-gunmetal-800">
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-fiery-600" aria-hidden="true" />
              Inline Worker
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers
                className="h-3.5 w-3.5 text-fiery-600"
                aria-hidden="true"
              />
              Display P3
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck
                className="h-3.5 w-3.5 text-fiery-600"
                aria-hidden="true"
              />
              Anti-expansion
            </span>
          </div>
          <button
            type="button"
            onClick={copyInstall}
            className="inline-flex items-center justify-between gap-3 rounded-md border border-rule-dark bg-gunmetal-100 px-3 py-2 font-mono text-xs text-ivory-500 transition-colors hover:border-fiery-500"
          >
            <span>bun add imagepressor</span>
            {copiedCmd ? (
              <Check
                className="h-3.5 w-3.5 text-fiery-500"
                aria-hidden="true"
              />
            ) : (
              <Copy
                className="h-3.5 w-3.5 text-gunmetal-800"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
