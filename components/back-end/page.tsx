"use client";

import { useState, useSyncExternalStore } from "react";
import { Plus, Trash2, Save, RotateCcw } from "lucide-react";
import { toast } from "react-toastify";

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

/* ---------- ব্রাউজারে জমা ডাটা পড়ার অংশ ---------- */
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

/* সবসময় একটা লেখা (string) ফেরত দেয়, তাই React বারবার নতুন মান ভেবে লুপে পড়ে না */
function getSnapshot(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

/* সার্ভারে ব্রাউজারের ডাটা নেই, তাই null */
function getServerSnapshot(): string | null {
  return null;
}

function parseSkills(raw: string): Skill[] {
  if (!raw) return DEFAULT_SKILLS;

  try {
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) return DEFAULT_SKILLS;

    return parsed.filter(
      (skill): skill is Skill =>
        skill !== null &&
        typeof skill === "object" &&
        typeof skill.name === "string" &&
        typeof skill.level === "string"
    );
  } catch (error) {
    console.error("Skills load error:", error);
    return DEFAULT_SKILLS;
  }
}

/* লেভেল সবসময় 0%–100% এর মধ্যে রাখে (abc বা 500 লিখলেও) */
function cleanLevel(value: string): string {
  const n = parseInt(value.replace(/[^0-9]/g, ""), 10);

  if (Number.isNaN(n)) return "50%";

  return `${Math.min(100, Math.max(0, n))}%`;
}

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none transition focus:border-[#84cc16]";

/* ---------- বাইরের অংশ: জমা ডাটা পড়ে Editor কে দেয় ---------- */
export default function Skills() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  /* ডাটা পড়া শেষ না হওয়া পর্যন্ত ফাঁকা জায়গা (ডিফল্ট স্কিল ঝলকাবে না) */
  if (raw === null) {
    return <div className="min-h-[300px]" />;
  }

  /* key বদলালে (Save হলে বা অন্য ট্যাবে বদল হলে) Editor নতুন ডাটা নিয়ে আবার শুরু হয় */
  return <SkillsEditor key={raw} saved={parseSkills(raw)} />;
}

/* ---------- ভেতরের অংশ: খসড়া নিয়ে কাজ করে, Save চাপলে জমা হয় ---------- */
function SkillsEditor({ saved }: { saved: Skill[] }) {
  const [skills, setSkills] = useState<Skill[]>(saved);
  const [dirty, setDirty] = useState(false);

  function change(next: Skill[]) {
    setSkills(next);
    setDirty(true);
  }

  function updateSkill(index: number, field: "name" | "level", value: string) {
    change(
      skills.map((skill, i) =>
        i === index ? { ...skill, [field]: value } : skill
      )
    );
  }

  function addSkill() {
    change([...skills, { name: "", level: "50%" }]);
  }

  function deleteSkill(index: number) {
    change(skills.filter((_, i) => i !== index));
  }

  function discardChanges() {
    setSkills(saved);
    setDirty(false);
    toast.info("Changes discarded!");
  }

  function saveSkills() {
    const cleaned = skills
      .filter((skill) => skill.name.trim() !== "")
      .map((skill) => ({
        name: skill.name.trim(),
        level: cleanLevel(skill.level),
      }));

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      window.dispatchEvent(new Event(CHANGE_EVENT));

      setSkills(cleaned);
      setDirty(false);

      toast.success("Skills saved successfully!");
    } catch (error) {
      console.error("Skills save error:", error);
      toast.error("Failed to save skills!");
    }
  }

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Portfolio Content
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Skills Settings
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Add, edit and manage your technical skills.
        </p>
      </div>

      {/* SKILLS FORM */}
      <div className="rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-emerald-50">Your Skills</h3>

            <p className="mt-1 text-xs text-emerald-100/40">
              Total Skills: {skills.length}
            </p>
          </div>

          <button
            type="button"
            onClick={addSkill}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-2.5 text-xs font-bold uppercase text-black transition hover:brightness-110"
          >
            <Plus size={16} />
            Add Skill
          </button>
        </div>

        {/* SKILL LIST */}
        <div className="space-y-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-lg border border-white/10 p-4 sm:grid-cols-[1fr_140px_auto] sm:items-center"
            >
              {/* SKILL NAME */}
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(index, "name", e.target.value)}
                placeholder="Skill Name"
                className={inputClass}
              />

              {/* SKILL LEVEL */}
              <input
                type="text"
                value={skill.level}
                onChange={(e) => updateSkill(index, "level", e.target.value)}
                placeholder="85%"
                className={inputClass}
              />

              {/* DELETE */}
              <button
                type="button"
                onClick={() => deleteSkill(index)}
                className="flex items-center justify-center rounded-lg border border-red-500/20 p-3 text-red-400 transition hover:bg-red-500/10"
                aria-label="Delete skill"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          {skills.length === 0 && (
            <p className="py-8 text-center text-sm text-emerald-100/40">
              No skills added yet.
            </p>
          )}
        </div>

        {/* SAVE */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex items-center gap-4">
            {dirty ? (
              <>
                <span className="text-xs font-bold text-orange-400">
                  ● Unsaved changes
                </span>

                <button
                  type="button"
                  onClick={discardChanges}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-bold uppercase text-emerald-100/70 transition hover:border-[#84cc16] hover:text-[#84cc16]"
                >
                  <RotateCcw size={14} />
                  Undo
                </button>
              </>
            ) : (
              <span className="text-xs text-emerald-100/40">All changes saved</span>
            )}
          </div>

          <button
            type="button"
            onClick={saveSkills}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110"
          >
            <Save size={16} />
            Save Skills
          </button>
        </div>
      </div>
    </div>
  );
}