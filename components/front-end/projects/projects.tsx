
"use client";

import { useSyncExternalStore } from "react";
import type { CSSProperties } from "react";

import { ExternalIcon, GithubIcon } from "@/components/icon/icon";

type Project = {
  id: string;
  title: string;
  desc: string;
  image: string;
  tags: string[];
  status: "Completed" | "In Progress";
  demo: string;
  github: string;
};

type ProjectsData = {
  accent: string;
  soft: string;
  sectionLabel: string;
  heading: string;
  description: string;
  projects: Project[];
};

const STORAGE_KEY = "portfolio-projects";
const CHANGE_EVENT = "portfolio-projects-change";

const DEFAULT_DATA: ProjectsData = {
  accent: "#84cc16",
  soft: "#86efac",
  sectionLabel: "Projects",
  heading: "Things I've built",
  description: "A selection of my recent work.",
  projects: [
    {
      id: "1",
      title: "E-Commerce Website",
      desc: "A modern online shopping website.",
      image: "",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      demo: "",
      github: "",
    },
    {
      id: "2",
      title: "Task Management App",
      desc: "A simple task management application.",
      image: "",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      status: "In Progress",
      demo: "",
      github: "",
    },
  ],
};

// Local Storage subscription
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

// Saved data read
function getProjectsData(savedData: string | null): ProjectsData {
  if (!savedData) return DEFAULT_DATA;

  try {
    const parsed = JSON.parse(savedData);

    return {
      ...DEFAULT_DATA,
      ...parsed,
      projects: Array.isArray(parsed.projects)
        ? parsed.projects.map(
            (project: Partial<Project>, index: number) => ({
              ...DEFAULT_DATA.projects[0],
              ...project,
              id: String(project.id ?? index + 1),
              tags: Array.isArray(project.tags) ? project.tags : [],
              status:
                project.status === "Completed"
                  ? "Completed"
                  : "In Progress",
            })
          )
        : DEFAULT_DATA.projects,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

const anton = "font-['Anton']";
const mono = "font-['JetBrains_Mono']";

const tagStyles = [
  "border-[var(--accent)]/40 text-[var(--accent)]",
  "border-emerald-400/40 text-emerald-300",
  "border-white/20 text-[var(--soft)]",
];

const Projects = () => {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const data = getProjectsData(savedData);

  const sectionStyle = {
    "--accent": data.accent,
    "--soft": data.soft,
  } as CSSProperties;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#060b0a] px-6 py-20 text-white"
      style={sectionStyle}
    >
      {/* Fonts */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');`}
      </style>

      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Background Light */}
      <div className="pointer-events-none absolute -left-32 top-1/3 z-0 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1280px]">

        {/* HEADER */}
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-[var(--accent)]" />

          <p
            className={`${mono} text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)]`}
          >
            {data.sectionLabel}
          </p>
        </div>

        <h2
          className={`${anton} mt-3 text-5xl leading-none text-emerald-50 sm:text-6xl`}
        >
          {data.heading}
        </h2>

        <p className="mt-4 font-['Inter'] text-lg text-[var(--soft)]/80">
          {data.description}
        </p>

        {/* PROJECT GRID */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {data.projects.map((p, i) => (
            <article
              key={p.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-[#0d1714] transition hover:border-[var(--accent)]/60"
            >

              {/* PROJECT IMAGE */}
              <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-b from-[#12201b] to-[#0d1714] px-4">

                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title || "Project image"}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <h3
                    className={`${anton} text-center text-3xl text-emerald-100/20`}
                  >
                    {p.title}
                  </h3>
                )}

                {/* STATUS */}
                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1 font-['Inter'] text-xs font-semibold text-white ${
                    p.status === "Completed"
                      ? "bg-emerald-500"
                      : "bg-orange-500"
                  }`}
                >
                  {p.status}
                </span>
              </div>

              {/* PROJECT DETAILS */}
              <div className="flex flex-1 flex-col p-6">

                <h3 className={`${anton} text-2xl text-emerald-50`}>
                  {p.title}
                </h3>

                <p className="mt-3 flex-1 font-['Inter'] text-[15px] leading-relaxed text-[var(--soft)]/80">
                  {p.desc}
                </p>

                {/* TECHNOLOGY TAGS */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((tag, j) => (
                    <span
                      key={`${p.id}-${j}`}
                      className={`${mono} rounded-md border bg-white/5 px-2.5 py-1 text-[11px] ${
                        tagStyles[j % 3]
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* PROJECT LINKS */}
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">

                  {p.demo ? (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-['Inter'] text-sm font-semibold text-black shadow-[0_8px_24px_-8px_var(--accent)] transition hover:brightness-110"
                    >
                      <ExternalIcon />
                      Live demo
                    </a>
                  ) : (
                    <span className="flex cursor-not-allowed items-center justify-center rounded-xl bg-white/5 px-4 py-3 font-['Inter'] text-sm text-white/40">
                      No demo yet
                    </span>
                  )}

                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-['Inter'] text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <GithubIcon />
                      GitHub
                    </a>
                  ) : (
                    <span className="flex cursor-not-allowed items-center justify-center rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-['Inter'] text-sm text-white/40">
                      No GitHub
                    </span>
                  )}

                </div>
              </div>
            </article>
          ))}

        </div>

        {/* EMPTY PROJECTS */}
        {data.projects.length === 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-white/20 py-16 text-center">
            <p className="font-['Inter'] text-sm text-emerald-100/50">
              No projects available yet.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
