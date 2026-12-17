
"use client";

import { useSyncExternalStore } from "react";
import {
  Plus,
  Trash2,
  Save,
  ImagePlus,
  X,
  Upload,
} from "lucide-react";
import { toast } from "react-toastify";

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

function getData(savedData: string | null): ProjectsData {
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

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none transition focus:border-[#84cc16]";

const labelClass =
  "mb-2 block text-xs font-medium text-emerald-100/60";

export default function Projects() {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const data = getData(savedData);

  function saveData(updatedData: ProjectsData) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedData)
    );

    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  function updateSettings(
    field: keyof Omit<ProjectsData, "projects">,
    value: string
  ) {
    saveData({
      ...data,
      [field]: value,
    });
  }

  function updateProject(
    index: number,
    field: keyof Project,
    value: string | string[]
  ) {
    const updatedProjects = [...data.projects];

    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value,
    };

    saveData({
      ...data,
      projects: updatedProjects,
    });
  }

  // ADD PROJECT
  function addProject() {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title: "",
      desc: "",
      image: "",
      tags: [],
      status: "In Progress",
      demo: "",
      github: "",
    };

    saveData({
      ...data,
      projects: [...data.projects, newProject],
    });

    toast.success("New project added successfully!");
  }

 // DELETE PROJECT

function deleteProject(index: number) {
  try {
    saveData({
      ...data,
      projects: data.projects.filter(
        (_, i) => i !== index
      ),
    });

    toast.success("Project deleted successfully!");
  } catch {
    toast.error("Failed to delete project.");
  }
}

  // UPLOAD IMAGE
  function uploadImage(index: number, file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be under 5MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        toast.error("Image upload failed.");
        return;
      }

      updateProject(index, "image", reader.result);
      toast.success("Project image uploaded successfully!");
    };

    reader.onerror = () => {
      toast.error("Failed to read image.");
    };

    reader.readAsDataURL(file);
  }

  // SAVE PROJECTS
  function saveProjects() {
    try {
      saveData(data);
      toast.success("Projects saved successfully!");
    } catch {
      toast.error("Failed to save projects.");
    }
  }

  return (
    <div className="space-y-8 text-white">

      {/* PAGE HEADER */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Portfolio Content
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Projects Settings
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Manage your Projects section and project information.
        </p>
      </div>

      {/* SECTION SETTINGS */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="font-bold text-emerald-50">
          Section Settings
        </h3>

        <div>
          <label className={labelClass}>Section Label</label>
          <input
            value={data.sectionLabel}
            onChange={(e) =>
              updateSettings("sectionLabel", e.target.value)
            }
            className={inputClass}
            placeholder="Projects"
          />
        </div>

        <div>
          <label className={labelClass}>Section Heading</label>
          <input
            value={data.heading}
            onChange={(e) =>
              updateSettings("heading", e.target.value)
            }
            className={inputClass}
            placeholder="Things I've built"
          />
        </div>

        <div>
          <label className={labelClass}>Section Description</label>
          <textarea
            rows={3}
            value={data.description}
            onChange={(e) =>
              updateSettings("description", e.target.value)
            }
            className={inputClass}
            placeholder="Write your section description..."
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Accent Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={data.accent}
                onChange={(e) =>
                  updateSettings("accent", e.target.value)
                }
                className="h-11 w-14 cursor-pointer rounded bg-transparent"
              />
              <input
                value={data.accent}
                onChange={(e) =>
                  updateSettings("accent", e.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Soft Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={data.soft}
                onChange={(e) =>
                  updateSettings("soft", e.target.value)
                }
                className="h-11 w-14 cursor-pointer rounded bg-transparent"
              />
              <input
                value={data.soft}
                onChange={(e) =>
                  updateSettings("soft", e.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </div>

      {/* PROJECT LIST */}
      <div className="rounded-xl border border-white/10 bg-[#0d1714] p-6">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-emerald-50">
              Your Projects
            </h3>

            <p className="mt-1 text-xs text-emerald-100/40">
              Total Projects: {data.projects.length}
            </p>
          </div>

          <button
            type="button"
            onClick={addProject}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-2.5 text-xs font-bold uppercase text-black transition hover:brightness-110"
          >
            <Plus size={16} />
            Add Project
          </button>
        </div>

        <div className="space-y-6">

          {data.projects.map((project, index) => (
            <div
              key={project.id}
              className="space-y-5 rounded-xl border border-white/10 p-5"
            >

              {/* PROJECT TOP */}
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#84cc16]">
                  Project {index + 1}
                </h4>

                <button
                  type="button"
                  onClick={() => deleteProject(index)}
                  className="rounded-lg border border-red-500/20 p-2 text-red-400 transition hover:bg-red-500/10"
                  aria-label="Delete project"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* TITLE */}
              <div>
                <label className={labelClass}>Project Title</label>

                <input
                  value={project.title}
                  onChange={(e) =>
                    updateProject(index, "title", e.target.value)
                  }
                  className={inputClass}
                  placeholder="Project Name"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className={labelClass}>
                  Project Description
                </label>

                <textarea
                  rows={3}
                  value={project.desc}
                  onChange={(e) =>
                    updateProject(index, "desc", e.target.value)
                  }
                  className={inputClass}
                  placeholder="Write project description..."
                />
              </div>

              {/* IMAGE */}
              <div>
                <label className={labelClass}>Project Image</label>

                {project.image ? (
                  <div className="relative mb-4 overflow-hidden rounded-xl border border-white/10">
                    <img
                      src={project.image}
                      alt={project.title || "Project preview"}
                      className="h-52 w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        updateProject(index, "image", "");
                        toast.success("Project image removed.");
                      }}
                      className="absolute right-3 top-3 rounded-lg bg-red-500 p-2 text-white hover:bg-red-600"
                      aria-label="Remove project image"
                    >
                      <X size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="mb-4 flex h-40 flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-[#060b0a] text-emerald-100/40">
                    <ImagePlus size={32} />
                    <p className="mt-2 text-xs">
                      No image uploaded
                    </p>
                  </div>
                )}

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#84cc16]/30 bg-[#84cc16]/10 px-4 py-3 text-sm font-semibold text-[#84cc16] transition hover:bg-[#84cc16]/20">
                  <Upload size={17} />

                  {project.image
                    ? "Change Image"
                    : "Upload Project Image"}

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      uploadImage(index, e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>

                <p className="mt-2 text-xs text-emerald-100/30">
                  JPG, PNG or WebP. Maximum size 5MB.
                </p>
              </div>

              {/* TECHNOLOGIES */}
              <div>
                <label className={labelClass}>
                  Technologies / Tags
                </label>

                <input
                  value={project.tags.join(", ")}
                  onChange={(e) =>
                    updateProject(
                      index,
                      "tags",
                      e.target.value
                        .split(",")
                        .map((tag) => tag.trim())
                        .filter(Boolean)
                    )
                  }
                  className={inputClass}
                  placeholder="React, Next.js, TypeScript"
                />

                <p className="mt-2 text-xs text-emerald-100/30">
                  Separate each technology with a comma.
                </p>
              </div>

              {/* STATUS */}
              <div>
                <label className={labelClass}>Project Status</label>

                <select
                  value={project.status}
                  onChange={(e) =>
                    updateProject(index, "status", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Completed">Completed</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>

              {/* LINKS */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Live Demo URL
                  </label>

                  <input
                    value={project.demo}
                    onChange={(e) =>
                      updateProject(index, "demo", e.target.value)
                    }
                    className={inputClass}
                    placeholder="https://example.com"
                  />
                </div>

                <div>
                  <label className={labelClass}>GitHub URL</label>

                  <input
                    value={project.github}
                    onChange={(e) =>
                      updateProject(index, "github", e.target.value)
                    }
                    className={inputClass}
                    placeholder="https://github.com/username/project"
                  />
                </div>
              </div>

            </div>
          ))}

          {data.projects.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/10 py-12 text-center text-sm text-emerald-100/40">
              No projects added yet.
            </div>
          )}

        </div>

        {/* SAVE */}
        <div className="mt-6 flex justify-end border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={saveProjects}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110"
          >
            <Save size={16} />
            Save Projects
          </button>
        </div>

      </div>
    </div>
  );
}
