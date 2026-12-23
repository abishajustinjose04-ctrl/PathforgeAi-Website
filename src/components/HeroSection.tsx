import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { MEDIA_ASSETS, PROJECT_LINKS } from '../data/pathforgeData';

interface HeroSectionProps {
  onWatchDemo: () => void;
}

const FOUNDATIONS = [
  { label: '9 Implemented Modules', detail: 'Available in the live workspace' },
  { label: 'Transparent Calculations', detail: 'Clear academic & career weighting' },
  { label: 'Independent Navigation', detail: 'Use any tool when you need it' },
  { label: 'Full-Stack Architecture', detail: 'React, Express, Firebase & Gemini API' },
];

export function HeroSection({ onWatchDemo }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const noteY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative z-10 pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Identity, headline, CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-wide text-[#6B46C1]"
            >
              PathForge AI · Potential to Readiness · Academic & Career Clarity . student clarity
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#211B32]"
            >
              Your Potential Deserves a{' '}
              <span className="font-serif font-normal italic text-[#6B46C1]">
                Clearer Path.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-[54ch] text-base leading-[1.7] text-[#5A5368] sm:text-[17px]"
            >
              Discover your strengths, understand your academic progress and explore the
              possibilities ahead with PathForge AI — your journey from potential to
              readiness.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#modules"
                className="inline-flex items-center gap-2 rounded-lg bg-[#6B46C1] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#6B46C1]/20 transition-all hover:bg-[#5B3AA8] hover:shadow-md hover:shadow-[#6B46C1]/25 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
              >
                <span>Explore PathForge AI</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onWatchDemo}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF]/70 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
              >
                <Play className="h-3.5 w-3.5 fill-[#6B46C1] text-[#6B46C1]" aria-hidden="true" />
                <span>Watch Demo</span>
              </button>

              <a
                href={PROJECT_LINKS.liveApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-semibold text-[#6B46C1] underline decoration-[#C4B5FD] underline-offset-4 transition-colors hover:text-[#5B3AA8] hover:decoration-[#6B46C1] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] rounded"
              >
                <span>Try Live Application</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right column: Realistic student photograph with gentle parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-center lg:col-span-6"
          >
            {/* Soft pale lilac halo behind the student frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[28px] opacity-80 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 60% 45%, rgba(196,181,253,0.48), rgba(241,237,255,0.2) 60%, transparent 80%)',
              }}
            />

            <motion.div style={{ y: imageY }} className="relative h-full">
              <div className="relative overflow-hidden rounded-2xl border border-[#E5DEF4] bg-[#F1EDFF] shadow-[0_24px_60px_-28px_rgba(33,27,50,0.22)]">
                <img
                  src={MEDIA_ASSETS.heroStudent}
                  alt="College student planning her studies and career path using a laptop in a bright study space"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02] lg:h-[430px] lg:aspect-auto"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#211B32]/25 via-transparent to-transparent"
                />
              </div>

              {/* Restrained secondary floating notes around the frame edges */}
              <motion.div
                style={{ y: noteY }}
                className="subtle-float absolute -bottom-5 left-4 z-10 hidden rounded-xl border border-[#E5DEF4] bg-white/94 px-4 py-3 shadow-lg shadow-[#211B32]/8 backdrop-blur-md sm:block"
              >
                <p className="font-mono text-xs font-medium tabular-nums text-[#6B46C1]">
                  09 Modules
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#211B32]">
                  Academic & Career Readiness
                </p>
              </motion.div>

              <motion.div
                style={{ y: noteY }}
                className="subtle-float-delayed absolute -top-4 right-5 z-10 hidden rounded-xl border border-[#E5DEF4] bg-white/94 px-4 py-2.5 shadow-lg shadow-[#211B32]/8 backdrop-blur-md sm:block"
              >
                <p className="text-xs font-semibold text-[#211B32]">
                  Potential to Readiness
                </p>
                <p className="text-[11px] text-[#5A5368]">
                  Guided student clarity
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width hairline foundation strip below the split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 gap-6 border-t border-[#E5DEF4] pt-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FOUNDATIONS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-sm font-semibold text-[#211B32]">{item.label}</p>
              <p className="text-xs leading-relaxed text-[#5A5368]">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
