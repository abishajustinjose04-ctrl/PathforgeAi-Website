import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, GitBranch, Mail } from 'lucide-react';
import { NAV_ITEMS, PROJECT_LINKS } from '../data/pathforgeData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function RepoDeveloperContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROJECT_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* GitHub Repository Showcase */}
      <section
        id="github"
        className="relative z-10 border-t border-[#E5DEF4] bg-white/75 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="grid items-center gap-8 rounded-2xl border border-[#E5DEF4] bg-[#FAF9FF] p-8 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
                Source Code & Repository
              </p>
              <h2 className="mt-2.5 text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#211B32]">
                Explore the Project Behind the Platform.
              </h2>
              <p className="mt-3.5 max-w-[60ch] text-[15px] leading-[1.72] text-[#5A5368]">
                Inspect the PathForge AI full-stack source code on GitHub—spanning the
                React + TypeScript frontend, Tailwind CSS interface, Express.js backend
                endpoints, Firebase integration, and Google Gemini API workflows.
              </p>
              <p className="mt-4 font-mono text-xs text-[#5A5368] break-all">
                github.com/abishajustinjose04-ctrl/PathForge-AI
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={PROJECT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#211B32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#352C4E] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About the Developer */}
      <section
        id="developer"
        className="relative z-10 border-t border-[#E5DEF4] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Typographic Identity Panel */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEF4] bg-gradient-to-br from-[#F1EDFF] via-[#FAF9FF] to-white p-8 lg:col-span-4"
            >
              <div>
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6B46C1] font-serif text-2xl italic text-white shadow-md shadow-[#6B46C1]/20">
                  AJ
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#211B32]">Abisha J.</h3>
                <p className="mt-1 text-sm text-[#5A5368]">
                  Computer Science Engineering Student
                </p>
                <p className="mt-0.5 text-xs text-[#6E677B]">
                  Class of 2028 · Kanyakumari, India
                </p>
              </div>

              <div className="mt-8 space-y-2 border-t border-[#E5DEF4] pt-5 text-xs text-[#5A5368]">
                <p className="font-medium text-[#211B32]">
                  St. Xavier’s Catholic College of Engineering
                </p>
                <p>Full-Stack Development · Backend Systems · Java</p>
              </div>
            </motion.div>

            {/* Developer Story */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="flex flex-col justify-center lg:col-span-8"
            >
              <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
                Developer Profile
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#211B32]">
                Meet the Mind Behind PathForge AI.
              </h2>
              <p className="mt-5 max-w-[64ch] text-[15.5px] leading-[1.75] text-[#5A5368]">
                Abisha J. is a Computer Science Engineering student (Class of 2028) at
                St. Xavier’s Catholic College of Engineering, Kanyakumari, India. She
                focuses on full-stack development, backend systems, interactive web
                applications, and Java, and enjoys building practical projects through
                hackathons and independent exploration.
              </p>
              <p className="mt-4 max-w-[64ch] text-[15.5px] leading-[1.75] text-[#5A5368]">
                PathForge AI grew from a simple student observation: navigating academics,
                resumes, career options, admissions, and interviews shouldn’t require
                guessing across disconnected tools. Bringing them together in one
                accessible workspace makes readiness clearer from day one.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={PROJECT_LINKS.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6B46C1] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5B3AA8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
                >
                  <span>Explore My Portfolio</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROJECT_LINKS.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#5A5368] underline decoration-[#C4B5FD] underline-offset-4 transition-colors hover:text-[#211B32]"
                >
                  GitHub Profile
                </a>
                <a
                  href={PROJECT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#5A5368] underline decoration-[#C4B5FD] underline-offset-4 transition-colors hover:text-[#211B32]"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-10 border-t border-[#E5DEF4] bg-gradient-to-b from-[#FAF9FF] to-[#F1EDFF]/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <p className="text-xs font-medium tracking-wide text-[#6B46C1]">
              Get in Touch
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#211B32]">
              Have Questions? Let’s Connect.
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[15.5px] leading-[1.75] text-[#5A5368]">
              Whether you are a fellow student exploring the project, an educator sharing
              feedback, or a developer curious about how PathForge AI was built, feel free
              to reach out directly by email.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PROJECT_LINKS.email}?subject=PathForge%20AI%20Enquiry`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#6B46C1] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#6B46C1]/20 transition-colors hover:bg-[#5B3AA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1] focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROJECT_LINKS.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8CFF0] bg-white px-4.5 py-3.5 text-sm font-semibold text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#2F6F4E]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#6B46C1]" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="relative z-10 border-t border-[#E5DEF4] bg-[#FAF9FF] py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#home"
                className="text-lg font-bold tracking-tight text-[#211B32]"
              >
                PathForge AI
              </a>
              <p className="mt-1 font-serif text-sm italic text-[#6B46C1]">
                Potential to Readiness
              </p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#5A5368]">
                A project presentation website showcasing the nine implemented modules,
                technology foundation, and future scope of PathForge AI.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#211B32]">Navigation</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#5A5368]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="transition-colors hover:text-[#6B46C1]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#211B32]">Project Links</p>
              <ul className="mt-3 space-y-2 text-xs text-[#5A5368]">
                <li>
                  <a
                    href={PROJECT_LINKS.liveApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#6B46C1]"
                  >
                    <span>Live Application</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROJECT_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#6B46C1]"
                  >
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROJECT_LINKS.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#6B46C1]"
                  >
                    <span>Developer Portfolio</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROJECT_LINKS.email}`}
                    className="transition-colors hover:text-[#6B46C1] break-all"
                  >
                    {PROJECT_LINKS.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#E5DEF4] pt-6 text-xs text-[#6E677B] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} PathForge AI. Built by Abisha J.</p>
            <p>PathForge AI · Potential to Readiness</p>
          </div>
        </div>
      </footer>
    </>
  );
}
