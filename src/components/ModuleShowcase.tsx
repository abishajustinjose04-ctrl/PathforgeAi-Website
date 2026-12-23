import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { MODULES, type ModuleInfo } from '../data/pathforgeData';
import type { LightboxImage } from './ScreenshotLightbox';

const EASE = [0.16, 1, 0.3, 1] as const;

interface ModuleShowcaseProps {
  activeModuleId: string;
  onSelectModule: (moduleId: string) => void;
  onOpenLightbox: (image: LightboxImage) => void;
}

export function ModuleShowcase({
  activeModuleId,
  onSelectModule,
  onOpenLightbox,
}: ModuleShowcaseProps) {
  const activeIndex = Math.max(
    0,
    MODULES.findIndex((m) => m.id === activeModuleId)
  );
  const activeModule: ModuleInfo = MODULES[activeIndex];

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + MODULES.length) % MODULES.length;
    onSelectModule(MODULES[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % MODULES.length;
    onSelectModule(MODULES[nextIdx].id);
  };

  return (
    <section
      id="modules"
      className="relative z-10 border-t border-[#E5DEF4] bg-white/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
              Interactive Ecosystem · 9 Implemented Modules
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#211B32]">
              Explore the PathForge AI{' '}
              <span className="font-serif font-normal italic text-[#6B46C1]">
                Ecosystem.
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#5A5368]">
              Every module below is implemented in the current application. Select any
              module to explore its purpose, methodology, and actual screen capture.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous module"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DEF4] bg-white text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1]"
            >
              <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <span className="min-w-[54px] text-center font-mono text-xs font-medium tabular-nums text-[#5A5368]">
              {activeModule.number} / 09
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next module"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DEF4] bg-white text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1]"
            >
              <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Horizontal Numbered Selector Rail */}
        <div
          role="tablist"
          aria-label="PathForge AI Modules"
          className="no-scrollbar mt-10 flex gap-2 overflow-x-auto border-b border-[#E5DEF4] pb-3"
        >
          {MODULES.map((mod) => {
            const isActive = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectModule(mod.id)}
                className={`relative flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] ${
                  isActive
                    ? 'bg-[#6B46C1] text-white shadow-sm shadow-[#6B46C1]/25'
                    : 'bg-[#F1EDFF]/60 text-[#5A5368] hover:bg-[#F1EDFF] hover:text-[#211B32]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-[#E9D5FF]' : 'text-[#6B46C1]'
                  }`}
                >
                  {mod.number}
                </span>
                <span>{mod.name}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Interactive Spotlight Stage */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Module Narrative Details */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5368]">
                    <span className="font-mono font-medium tabular-nums text-[#6B46C1]">
                      Module {activeModule.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeModule.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#2F6F4E]">
                      Implemented
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#211B32] sm:text-3xl">
                    {activeModule.name}
                  </h3>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#6B46C1]">
                    {activeModule.purpose}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.72] text-[#5A5368]">
                    {activeModule.description}
                  </p>

                  {activeModule.formulaNote && (
                    <div className="mt-5 rounded-xl border border-[#E5DEF4] bg-[#F1EDFF]/70 px-4 py-3">
                      <p className="text-[11px] font-medium text-[#5A5368]">
                        Transparent Weighting Used
                      </p>
                      <p className="mt-1 font-mono text-xs font-medium text-[#211B32]">
                        {activeModule.formulaNote}
                      </p>
                    </div>
                  )}

                  <ul className="mt-6 space-y-2.5">
                    {activeModule.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#211B32]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6B46C1]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#E5DEF4] pt-4 text-xs text-[#5A5368]">
                  <span>
                    {activeModule.captureType === 'live'
                      ? 'Live App Capture'
                      : 'Walkthrough Reference'}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#6B46C1] hover:text-[#5B3AA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] rounded"
                  >
                    <span>
                      Next: {MODULES[(activeIndex + 1) % MODULES.length].name}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Actual Module Screenshot Frame */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: activeModule.screenshot,
                      title: `${activeModule.number}. ${activeModule.name}`,
                      caption: activeModule.captureNote,
                      alt: activeModule.screenshotAlt,
                    })
                  }
                  className="group relative overflow-hidden rounded-2xl border border-[#E5DEF4] bg-[#14121E] text-left shadow-[0_24px_60px_-28px_rgba(33,27,50,0.34)] transition-all duration-300 hover:border-[#A78BFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
                >
                  <div className="overflow-hidden bg-[#14121E]">
                    <img
                      src={activeModule.screenshot}
                      alt={activeModule.screenshotAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full transition-transform duration-500 group-hover:scale-[1.015] ${
                        activeModule.captureType === 'live'
                          ? 'aspect-[16/10] bg-[#0B0A10] object-contain'
                          : 'aspect-[16/9] object-cover object-top'
                      }`}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#14121E] px-4 py-3 text-xs text-white/80">
                    <span className="truncate">{activeModule.captureNote}</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#C4B5FD]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View full screen</span>
                    </span>
                  </div>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* All-Modules Editorial Quick Index (scans all 9 at a glance) */}
        <div className="mt-16 border-t border-[#E5DEF4] pt-10">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
            <h3 className="text-sm font-semibold text-[#211B32]">
              Complete Ecosystem Index
            </h3>
            <span className="text-xs text-[#5A5368]">
              Click any module to inspect its screenshot above
            </span>
          </div>

          <div className="divide-y divide-[#E5DEF4] border-y border-[#E5DEF4]">
            {MODULES.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    onSelectModule(mod.id);
                    document.getElementById('modules')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                  className={`grid w-full grid-cols-1 gap-2 py-3.5 text-left transition-colors sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-3 ${
                    isSelected
                      ? 'bg-[#F1EDFF]/80'
                      : 'hover:bg-[#F1EDFF]/40'
                  }`}
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-[#6B46C1] sm:col-span-1">
                    {mod.number}
                  </span>
                  <span className="text-sm font-semibold text-[#211B32] sm:col-span-3">
                    {mod.name}
                  </span>
                  <span className="text-xs leading-relaxed text-[#5A5368] sm:col-span-6">
                    {mod.purpose}
                  </span>
                  <span className="text-xs font-medium text-[#2F6F4E] sm:col-span-2 sm:text-right">
                    Available
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
