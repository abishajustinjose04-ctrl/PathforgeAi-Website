import { motion } from 'framer-motion';
import { FUTURE_SCOPE_ITEMS, WHY_PATHFORGE } from '../data/pathforgeData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ValueAndRoadmap() {
  return (
    <>
      {/* Why PathForge AI? */}
      <section
        id="why"
        className="relative z-10 border-t border-[#E5DEF4] bg-white/70 py-20 sm:py-28"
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
              Why PathForge AI
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.65rem)] font-bold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
              More Than a Platform. A Direction for{' '}
              <span className="font-serif font-normal italic text-[#6B46C1]">
                Growth.
              </span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A5368]">
              Designed to keep student guidance clear, honest, and easy to revisit across
              every semester—without exaggerated promises.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#E5DEF4] pt-10 md:grid-cols-2 lg:grid-cols-3">
            {WHY_PATHFORGE.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
                className="space-y-2"
              >
                <span className="font-mono text-xs font-medium tabular-nums text-[#6B46C1]">
                  {item.number}
                </span>
                <h3 className="text-base font-semibold tracking-tight text-[#211B32]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.7] text-[#5A5368]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Scope — Clearly Separated Planned Roadmap */}
      <section
        id="future-scope"
        className="relative z-10 border-t border-[#E5DEF4] bg-gradient-to-b from-[#F1EDFF]/70 to-[#FAF9FF] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
                Future Scope · Planned Enhancements
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.65rem)] font-bold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
                The Journey Continues.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A5368]">
                All nine modules shown earlier are already implemented today. The items
                listed here represent planned future directions—not features currently
                live in the application.
              </p>
            </motion.div>

            <div className="lg:col-span-7">
              <ol className="relative space-y-0 border-l border-[#C4B5FD] pl-7">
                {FUTURE_SCOPE_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="relative pb-8 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-[#6B46C1] bg-[#FAF9FF]"
                    />
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-medium tabular-nums text-[#6B46C1]">
                        {item.number}
                      </span>
                      <span aria-hidden="true" className="text-[#A78BFA]">·</span>
                      <span className="font-medium text-[#5A5368]">
                        Planned Enhancement
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold text-[#211B32]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-[58ch] text-sm leading-[1.7] text-[#5A5368]">
                      {item.description}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
