import { type RefObject, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  GitBranch,
  Layers,
  Play,
  Server,
  Sparkles,
} from 'lucide-react';
import { MEDIA_ASSETS, MODULES, PROJECT_LINKS, TECH_STACK } from '../data/pathforgeData';
import type { LightboxImage } from './ScreenshotLightbox';

const EASE = [0.16, 1, 0.3, 1] as const;

const LAYER_ICONS = [Layers, Server, Database, Sparkles];

interface TechAndDemoProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  onWatchDemo: () => void;
  onOpenLightbox: (image: LightboxImage) => void;
}

export function TechAndDemo({
  videoRef,
  onWatchDemo,
  onOpenLightbox,
}: TechAndDemoProps) {
  const [activeLayer, setActiveLayer] = useState<string>(TECH_STACK[0].layer);

  return (
    <>
      {/* Technology Stack — Architecture Flow */}
      <section
        id="technology"
        className="relative z-10 border-t border-[#E5DEF4] bg-[#F1EDFF]/55 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
              Technical Foundation
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
              Technology Behind the{' '}
              <span className="font-serif font-normal italic text-[#6B46C1]">
                Intelligence.
              </span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A5368]">
              PathForge AI is powered by a clean, modern full-stack setup. Every layer has
              one clear job—keeping student data scoped and AI requests handled securely
              through the backend.
            </p>
          </motion.div>

          {/* Visual 4-layer architecture strip */}
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group, idx) => {
              const Icon = LAYER_ICONS[idx];
              const isFocused = activeLayer === group.layer;
              return (
                <motion.div
                  key={group.layer}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  onMouseEnter={() => setActiveLayer(group.layer)}
                  onFocus={() => setActiveLayer(group.layer)}
                  tabIndex={0}
                  className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] ${
                    isFocused
                      ? 'border-[#A78BFA] bg-white shadow-[0_18px_40px_-24px_rgba(107,70,193,0.3)]'
                      : 'border-[#E5DEF4] bg-white/80 hover:border-[#C4B5FD]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#6B46C1]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#6E677B]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-[#211B32]">
                    {group.layer}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5A5368]">
                    {group.role}
                  </p>

                  <div className="mt-5 flex-1 space-y-3 border-t border-[#E5DEF4] pt-4">
                    {group.items.map((tech) => (
                      <div key={tech.name}>
                        <p className="text-sm font-semibold text-[#211B32]">
                          {tech.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#5A5368]">
                          {tech.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Simple Architecture Flow Diagram */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#E5DEF4] bg-white/90 px-5 py-4 text-xs font-medium text-[#211B32] sm:flex-row sm:flex-wrap sm:gap-4">
            <span className="text-[#5A5368]">Request Flow:</span>
            <span className="font-semibold text-[#6B46C1]">
              React + TypeScript + Tailwind
            </span>
            <ArrowRight className="h-3.5 w-3.5 rotate-90 text-[#A78BFA] sm:rotate-0" aria-hidden="true" />
            <span className="font-semibold text-[#211B32]">Express.js API</span>
            <ArrowRight className="h-3.5 w-3.5 rotate-90 text-[#A78BFA] sm:rotate-0" aria-hidden="true" />
            <span className="font-semibold text-[#211B32]">
              Firebase (Auth & Firestore)
            </span>
            <span className="text-[#A78BFA]" aria-hidden="true">+</span>
            <span className="font-semibold text-[#6B46C1]">Google Gemini API</span>
          </div>
        </div>
      </section>

      {/* Live Application Demonstration */}
      <section id="demo" className="relative z-10 border-t border-[#E5DEF4] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="max-w-2xl"
            >
              <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
                Product Demonstration
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#211B32]">
                See PathForge AI in{' '}
                <span className="font-serif font-normal italic text-[#6B46C1]">
                  Action.
                </span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A5368]">
                Watch the narrated product walkthrough covering every workflow from
                Google Sign-In to Career Trust & Simulation, or launch the live deployed
                application directly in your browser.
              </p>
            </motion.div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onWatchDemo}
                className="inline-flex items-center gap-2 rounded-lg bg-[#6B46C1] px-4.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B3AA8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
              >
                <Play className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                <span>Watch Full Demo</span>
              </button>
              <a
                href={PROJECT_LINKS.liveApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8CFF0] bg-white px-4.5 py-2.5 text-sm font-semibold text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF]/70 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1]"
              >
                <span>Explore Live Application</span>
                <ArrowUpRight className="h-4 w-4 text-[#6B46C1]" aria-hidden="true" />
              </a>
              <a
                href={PROJECT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-semibold text-[#6B46C1] underline decoration-[#C4B5FD] underline-offset-4 transition-colors hover:text-[#5B3AA8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] rounded"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <span>Explore GitHub Repository</span>
              </a>
            </div>
          </div>

          {/* Prominent Walkthrough Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-10 overflow-hidden rounded-2xl border border-[#E5DEF4] bg-[#14121E] shadow-[0_28px_72px_-32px_rgba(33,27,50,0.42)]"
          >
            <div className="aspect-video w-full bg-[#14121E]">
              <video
                ref={videoRef}
                controls
                preload="metadata"
                poster={MEDIA_ASSETS.signInScreen}
                className="h-full w-full object-contain"
              >
                <source src={MEDIA_ASSETS.demoVideo} type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>
            <div className="flex flex-col justify-between gap-2 border-t border-white/10 bg-[#181524] px-5 py-3.5 text-xs text-white/75 sm:flex-row sm:items-center">
              <span>
                Narrated Product Walkthrough · PathForge AI Workflows 1–10
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#C4B5FD]">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Illustrative student data in walkthrough slides</span>
              </span>
            </div>
          </motion.div>

          {/* Compact Real Capture Gallery Strip */}
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#211B32]">
                Screen Capture Strip
              </h3>
              <span className="text-xs text-[#5A5368]">
                Click any thumbnail to inspect full resolution
              </span>
            </div>

            <div className="no-scrollbar mt-4 flex gap-3.5 overflow-x-auto pb-2">
              {MODULES.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: mod.screenshot,
                      title: `${mod.number}. ${mod.name}`,
                      caption: mod.captureNote,
                      alt: mod.screenshotAlt,
                    })
                  }
                  className="group w-56 shrink-0 overflow-hidden rounded-xl border border-[#E5DEF4] bg-white text-left transition-all hover:border-[#A78BFA] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1]"
                >
                  <div className="overflow-hidden bg-[#14121E]">
                    <img
                      src={mod.screenshot}
                      alt={mod.screenshotAlt}
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="font-mono text-[10px] font-medium tabular-nums text-[#6B46C1]">
                      {mod.number} · {mod.captureType === 'live' ? 'Live App' : 'Walkthrough'}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-semibold text-[#211B32]">
                      {mod.name}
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
