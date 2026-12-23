import { motion } from 'framer-motion';
import { MEDIA_ASSETS, STUDENT_CHALLENGES } from '../data/pathforgeData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function AboutAndProblem() {
  return (
    <>
      {/* About PathForge AI */}
      <section id="about" className="relative z-10 border-t border-[#E5DEF4]/70 bg-white/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
                About the Platform
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#211B32]">
                Built to turn college curiosity into steady career readiness.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-[#5A5368]">
                PathForge AI is a full-stack, AI-powered education and career guidance
                platform created for students who want one clear place to understand their
                academics, recognize their strengths, explore career directions, and
                prepare for what comes next.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A5368]">
                Instead of juggling scattered spreadsheets, random checklists, and
                disconnected tools, PathForge AI brings nine implemented student-development
                modules together inside a calm, structured workspace—so even a first-year
                student can immediately see how each piece supports their growth.
              </p>
              <p className="mt-6 font-serif text-lg italic text-[#6B46C1]">
                “PathForge AI — Potential to Readiness.”
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              className="lg:col-span-6"
            >
              <div className="h-full overflow-hidden rounded-2xl border border-[#E5DEF4] bg-[#F1EDFF]">
                <img
                  src={MEDIA_ASSETS.editorialDesk}
                  alt="Minimalist student study workspace with an open laptop and blank notebook in calm lavender daylight"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section — Asymmetrical Editorial List */}
      <section id="problem" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Editorial Heading Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="lg:col-span-5"
            >
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
                  Why PathForge AI Exists
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#211B32]">
                  Every Student Has Potential. Finding the Right Direction Is the{' '}
                  <span className="font-serif font-normal italic text-[#6B46C1]">
                    Challenge.
                  </span>
                </h2>
                <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.75] text-[#5A5368]">
                  Most students are not held back by effort—they are slowed down by
                  fragmented information. Here are the eight everyday hurdles PathForge AI
                  was built to make clearer.
                </p>

                <div className="mt-8 rounded-xl border border-[#E5DEF4] bg-[#F1EDFF]/65 p-5">
                  <p className="font-mono text-xs font-medium tabular-nums text-[#6B46C1]">
                    08 Student Challenges
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#211B32]">
                    From understanding semester marks in year one to preparing thoughtfully
                    for admissions and technical interviews.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Alternating Numbered Hairline Editorial Rows */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-[#E5DEF4] border-t border-b border-[#E5DEF4]">
                {STUDENT_CHALLENGES.map((challenge, idx) => (
                  <motion.article
                    key={challenge.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.04, 0.24),
                      ease: EASE,
                    }}
                    className={`group grid gap-3 py-6 transition-colors hover:bg-[#F1EDFF]/45 sm:grid-cols-12 sm:gap-5 sm:px-4 ${
                      idx % 2 === 1 ? 'sm:pl-8' : ''
                    }`}
                  >
                    <div className="sm:col-span-2">
                      <span className="font-mono text-sm font-medium tabular-nums text-[#6B46C1] transition-transform duration-200 group-hover:translate-x-0.5 inline-block">
                        {challenge.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold tracking-tight text-[#211B32]">
                        {challenge.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.7] text-[#5A5368]">
                        {challenge.description}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[#6B46C1]">
                        {challenge.impact}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
