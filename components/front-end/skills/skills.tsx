
"use client";

import { useEffect, useState } from "react";

const ACCENT = "#84cc16";
const SOFT = "#86efac";

const anton = "font-heading";
const mono = "font-mono";

const STORAGE_KEY = "portfolio-skills";
const CHANGE_EVENT = "portfolio-skills-change";

type Skill = {
  name: string;
  level: string;
};

const DEFAULT_SKILLS: Skill[] = [
  { name: "CSS3", level: "85%" },
  { name: "HTML5", level: "90%" },
  { name: "JAVASCRIPT", level: "80%" },
  { name: "POWERSHELL", level: "60%" },
  { name: "TYPESCRIPT", level: "75%" },
  { name: "VERCEL", level: "75%" },
  { name: "BOOTSTRAP", level: "85%" },
  { name: "EXPRESS.JS", level: "70%" },
  { name: "REDUX", level: "70%" },
  { name: "NEXT", level: "80%" },
  { name: "NPM", level: "80%" },
  { name: "PNPM", level: "75%" },
  { name: "REACT", level: "85%" },
  { name: "NODE.JS", level: "75%" },
  { name: "REACT HOOK FORM", level: "70%" },
  { name: "REACT ROUTER", level: "75%" },
  { name: "VITE", level: "80%" },
  { name: "TAILWINDCSS", level: "90%" },
  { name: "MONGODB", level: "70%" },
  { name: "POSTGRES", level: "70%" },
  { name: "SUPABASE", level: "75%" },
  { name: "PRISMA", level: "65%" },
  { name: "GITHUB", level: "85%" },
  { name: "GIT", level: "85%" },
  { name: "BABEL", level: "60%" },
  { name: "POSTMAN", level: "75%" },
];

const styles = [
  "bg-[var(--accent)] text-black border-[var(--accent)]",
  "bg-[#0d1714] text-[var(--accent)] border-[var(--accent)]/50",
  "bg-emerald-500/10 text-[var(--soft)] border-emerald-500/40",
];

const SkillRow = ({
  items,
  reverse = false,
  duration = 50,
}: {
  items: Skill[];
  reverse?: boolean;
  duration?: number;
}) => {
  if (!items.length) return null;

  return (
    <div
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
          animation: `train-${reverse ? "right" : "left"} ${duration}s linear infinite`,
        }}
      >
        {[0, 1, 2].map((group) => (
          <div key={group} className="flex shrink-0">
            {items.map((skill, i) => (
              <div key={`${group}-${i}`} className="mr-3 shrink-0">
                <div
                  className={`${mono} skill-badge flex h-12 items-center gap-2 border px-5 text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_22px_rgba(132,204,17,0.35)] ${
                    styles[i % 3]
                  }`}
                >
                  <span className="h-2 w-2 rotate-45 bg-current" />
                  {skill.name}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>(DEFAULT_SKILLS);

  useEffect(() => {
    const loadSkills = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          if (Array.isArray(parsed)) {
            setSkills(
              parsed.filter(
                (skill) =>
                  typeof skill.name === "string" &&
                  skill.name.trim() !== ""
              )
            );
          }
        } else {
          setSkills(DEFAULT_SKILLS);
        }
      } catch (error) {
        console.error("Skills load error:", error);
      }
    };

    loadSkills();

    window.addEventListener(CHANGE_EVENT, loadSkills);
    window.addEventListener("storage", loadSkills);

    return () => {
      window.removeEventListener(CHANGE_EVENT, loadSkills);
      window.removeEventListener("storage", loadSkills);
    };
  }, []);

  const middle = Math.ceil(skills.length / 2);
  const firstRow = skills.slice(0, middle);
  const secondRow = skills.slice(middle);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#060b0a] px-6 py-16 text-white"
      style={{
        ["--accent" as string]: ACCENT,
        ["--soft" as string]: SOFT,
      }}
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
          <p
            className={`${mono} flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]`}
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Tech Stack
          </p>

          <h2
            className={`${anton} mt-2 text-5xl uppercase leading-none text-emerald-50 sm:text-7xl`}
          >
            Skills & Tools
          </h2>
        </div>
      </div>

      <div className="mt-10 space-y-2">
        <SkillRow items={firstRow} duration={50} />
        <SkillRow items={secondRow} duration={55} reverse />
      </div>
    </section>
  );
}
