import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { JOURNEY_AREAS, MEDIA_ASSETS, SOLUTION_FLOW } from '../data/pathforgeData';
import type { LightboxImage } from './ScreenshotLightbox';

const EASE = [0.16, 1, 0.3, 1] as const;

interface SolutionAndJourneyProps {
  onSelectModule: (moduleId: string) => void;
  onOpenLightbox: (image: LightboxImage) => void;
}

const ENTRY_STEPS = [
  { step: '01', label: 'Registration', detail: 'Sign in using Google via Firebase Authentication' },
  { step: '02', label: 'Profile Setup', detail: 'Add academic stage, skills, interests & goals' },
  { step: '03', label: 'Dashboard', detail: 'View readiness overview & active context' },
  { step: '04', label: 'Open Any Module', detail: 'Independent access — no forced sequence' },
];

export function SolutionAndJourney({
  onSelectModule,
  onOpenLightbox,
}: SolutionAndJourneyProps) {
  const [hoveredStage, setHoveredStage] = useState<string>(SOLUTION_FLOW[0].index);

  const handleJumpToModule = (moduleId: string) => {
    onSelectModule(moduleId);
    const section = document.getElementById('modules');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Solution Section — Soft Lavender Transition Band */}
      <section
        id="solution"
        className="relative z-10 border-y border-[#E5DEF4] bg-gradient-to-b from-[#F1EDFF]/80 via-[#F4F1FF] to-[#FAF9FF] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-3xl"
          >
            <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
              The PathForge AI Approach
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#211B32]">
              One Platform. Multiple Paths to{' '}
              <span className="font-serif font-normal italic text-[#6B46C1]">
                Growth.
              </span>
            </h2>
            <p className="mt-4 max-w-[62ch] text-[15.5px] leading-[1.75] text-[#5A5368]">
              PathForge AI connects academic understanding, career exploration, skill
              development, and professional preparation inside a single environment. Explore
              them in any order that matches where you are right now.
            </p>
          </motion.div>

          {/* Interactive 5-dimension flow */}
          <div className="mt-12 grid gap-3 lg:grid-cols-5">
            {SOLUTION_FLOW.map((stage, idx) => {
              const isFocused = hoveredStage === stage.index;
              return (
                <motion.div
                  key={stage.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  onMouseEnter={() => setHoveredStage(stage.index)}
                  onFocus={() => setHoveredStage(stage.index)}
                  tabIndex={0}
                  className={`relative flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] ${
                    isFocused
                      ? 'border-[#A78BFA] bg-white shadow-[0_14px_34px_-18px_rgba(107,70,193,0.28)]'
                      : 'border-[#E5DEF4] bg-white/65 hover:border-[#C4B5FD]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium tabular-nums text-[#6B46C1]">
                        {stage.index}
                      </span>
                      {idx < SOLUTION_FLOW.length - 1 && (
                        <ArrowRight
                          className="hidden h-3.5 w-3.5 text-[#A78BFA] lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-semibold leading-snug text-[#211B32]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.65] text-[#5A5368]">
                      {stage.summary}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#E5DEF4]/80 pt-3 text-[11px] font-medium text-[#6B46C1]">
                    {stage.connectedModules}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-[#5A5368]">
            These five themes show how PathForge AI supports student growth—students are
            never required to complete them in a fixed order.
          </p>
        </div>
      </section>

      {/* How PathForge AI Works — Entry Process + 9 Areas */}
      <section id="how-it-works" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Heading & 4-Step Entry Sequence */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
                How PathForge AI Works
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#211B32]">
                Your Journey from Potential to Readiness.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A5368]">
                Getting started is straightforward. Once you sign in and reach your
                dashboard, every one of the nine modules opens independently whenever you
                need it.
              </p>

              <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ENTRY_STEPS.map((entry) => (
                  <li
                    key={entry.step}
                    className="rounded-xl border border-[#E5DEF4] bg-white p-4"
                  >
                    <p className="font-mono text-xs font-medium tabular-nums text-[#6B46C1]">
                      Step {entry.step}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#211B32]">
                      {entry.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A5368]">
                      {entry.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </motion.div>

            {/* Right: Real Entry / Sign-In Reference Screen */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: MEDIA_ASSETS.signInScreen,
                    title: 'PathForge AI Entry & Google Sign-In Screen',
                    caption: 'Product Walkthrough Reference · Account-Isolated Firebase Authentication',
                    alt: 'PathForge AI Google Sign-In screen listing all nine modules',
                  })
                }
                className="group relative overflow-hidden rounded-2xl border border-[#E5DEF4] bg-[#14121E] text-left shadow-[0_22px_54px_-28px_rgba(33,27,50,0.3)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
              >
                <img
                  src={MEDIA_ASSETS.signInScreen}
                  alt="PathForge AI Google Sign-In screen listing all nine platform modules"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#14121E] px-4 py-3 text-xs text-white/80">
                  <span className="truncate">
                    Entry Screen · Google Sign-In & Overview of 9 Modules
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#C4B5FD]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Expand</span>
                  </span>
                </div>
              </button>
            </motion.div>
          </div>

          {/* 9 Student-Development Areas — Clean interactive index */}
          <div className="mt-16 border-t border-[#E5DEF4] pt-12">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[#211B32]">
                  Nine Student-Development Areas — Available Independently
                </h3>
                <p className="mt-1 text-sm text-[#5A5368]">
                  Select any area below to jump directly to its module preview and actual
                  application capture.
                </p>
              </div>
              <span className="text-xs font-medium text-[#6B46C1] whitespace-nowrap">
                No compulsory linear workflow
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
              {JOURNEY_AREAS.map((area) => (
                <button
                  key={area.number}
                  type="button"
                  onClick={() => handleJumpToModule(area.moduleRefId)}
                  className="group flex items-start gap-3.5 border-b border-[#E5DEF4] py-4 text-left transition-colors hover:border-[#A78BFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] rounded"
                >
                  <span className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#6B46C1]">
                    {area.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#211B32] group-hover:text-[#6B46C1] transition-colors">
                        {area.title}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#A78BFA] opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A5368]">
                      {area.shortDesc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
