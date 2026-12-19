
"use client";

const SKILLS = [
  "CSS3",
  "HTML5",
  "JAVASCRIPT",
  "POWERSHELL",
  "TYPESCRIPT",
  "VERCEL",
  "BOOTSTRAP",
  "EXPRESS.JS",
  "REDUX",
  "NEXT",
  "NPM",
  "PNPM",
  "REACT",
  "NODE.JS",
  "REACT HOOK FORM",
  "REACT ROUTER",
  "VITE",
  "TAILWINDCSS",
  "MONGODB",
  "POSTGRES",
  "SUPABASE",
  "PRISMA",
  "GITHUB",
  "GIT",
  "BABEL",
  "POSTMAN",
];

export default function Skills() {
  const middle = Math.ceil(SKILLS.length / 2);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#060b0a] px-6 py-16 text-white"
      style={{
        "--accent": "#84cc16",
        "--soft": "#86efac",
      } as React.CSSProperties}
    >
      <style>{`
        @keyframes train-left {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333333%); }
        }

        @keyframes train-right {
          from { transform: translateX(-33.333333%); }
          to { transform: translateX(0); }
        }

        .skills-track:has(.skill-badge:hover) {
          animation-play-state: paused !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-track {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1280px]">
        <div className="border-b border-white/10 pb-5">
          <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Tech Stack
          </p>

          <h2 className="mt-2 font-heading text-5xl uppercase leading-none text-emerald-50 sm:text-7xl">
            Skills & Tools
          </h2>
        </div>
      </div>

      <div className="mt-10 space-y-2">
        {[SKILLS.slice(0, middle), SKILLS.slice(middle)].map(
          (items, row) => (
            <div
              key={row}
              className="overflow-hidden py-5"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
              }}
            >
              <div
                className="skills-track flex w-max"
                style={{
                  animation: `train-${row === 0 ? "left" : "right"} ${row === 0 ? 50 : 55}s linear infinite`,
                }}
              >
                {[0, 1, 2].map((group) => (
                  <div key={group} className="flex shrink-0">
                    {items.map((skill, i) => (
                      <div key={i} className="mr-3 shrink-0">
                        <div
                          className={`skill-badge flex h-12 items-center gap-2 border px-5 font-mono text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_22px_rgba(132,204,17,0.35)] ${
                            i % 3 === 0
                              ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                              : i % 3 === 1
                                ? "border-[var(--accent)]/50 bg-[#0d1714] text-[var(--accent)]"
                                : "border-emerald-500/40 bg-emerald-500/10 text-[var(--soft)]"
                          }`}
                        >
                          <span className="h-2 w-2 rotate-45 bg-current" />
                          {skill}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
