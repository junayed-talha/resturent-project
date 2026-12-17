"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { Save, Upload, Trash2, RotateCcw } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";

const STORAGE_KEY = "portfolio-about";
const CHANGE_EVENT = "portfolio-about-change";

const DEFAULT_ABOUT = {
  accent: "#84cc16",
  soft: "#86efac",

  subtitle: "Developer Biography",
  title: "About Junayed Talha",
  location: "Mymensingh Sadar, Mymensingh, Bangladesh",

  profileImage: "/talha.png",
  profileName: "Junayed Talha",
  profileLocation: "Mymensingh, BD",
  availability: "Available",

  labText: "Dev Lab: React, Next.js, TypeScript and Tailwind workflow",
  labBadge: "Daily Practice",

  rightSubtitle: "Modern Web Development",
  rightTitle: "Building Digital Experiences",

  descriptions: [
    "I'm Junayed Talha, a Full-Stack Web Developer focused on building modern, responsive, and user-friendly web applications.",
    "I work with modern web technologies, including React, Next.js, TypeScript, and Tailwind CSS. I also work with WordPress to create functional and visually engaging websites.",
    "I enjoy turning ideas into practical digital solutions, with a focus on clean code, thoughtful design, and smooth user experiences.",
  ],

  cards: [
    {
      icon: "frontend",
      title: "Frontend Development",
      text: "Building responsive and modern user interfaces.",
    },
    {
      icon: "backend",
      title: "Backend Development",
      text: "Creating functional applications and backend systems.",
    },
    {
      icon: "wordpress",
      title: "WordPress Development",
      text: "Creating functional and visually engaging websites.",
    },
  ],

  quote:
    "Good Responsive Websites is built with clean code, thoughtful design and real care for the people who use it.",
  quoteAuthor: "Md. Junayed Talha",
  quoteRole: "Full-Stack Web Developer · Mymensingh, BD",
  wordpressBadge: "WordPress Developer",
  githubBadge: "GitHub ↗",
};

type AboutData = typeof DEFAULT_ABOUT;

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none focus:border-[#84cc16]";

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-emerald-100/70";

// localStorage থেকে আগের তথ্য পড়বে
function getStoredAbout(): AboutData {
  if (typeof window === "undefined") {
    return DEFAULT_ABOUT;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return DEFAULT_ABOUT;

    const parsed = JSON.parse(saved);

    return {
      ...DEFAULT_ABOUT,
      ...parsed,
      descriptions: Array.isArray(parsed.descriptions)
        ? parsed.descriptions
        : DEFAULT_ABOUT.descriptions,
      cards: Array.isArray(parsed.cards)
        ? parsed.cards
        : DEFAULT_ABOUT.cards,
    };
  } catch (error) {
    console.error("About localStorage error:", error);
    return DEFAULT_ABOUT;
  }
}

// Image compress করে Base64 তৈরি করবে
function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");

        const maxWidth = 1200;
        const maxHeight = 1200;

        let width = image.width;
        let height = image.height;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(
            maxWidth / width,
            maxHeight / height
          );

          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Image processing failed."));
          return;
        }

        context.drawImage(image, 0, 0, width, height);

        const compressed = canvas.toDataURL("image/jpeg", 0.82);

        resolve(compressed);
      };

      image.onerror = () => {
        reject(new Error("Could not load image."));
      };

      image.src = reader.result as string;
    };

    reader.onerror = () => {
      reject(new Error("Could not read image."));
    };

    reader.readAsDataURL(file);
  });
}

export default function About() {
  const [about, setAbout] = useState<AboutData>(DEFAULT_ABOUT);
  const [loaded, setLoaded] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Component চালু হলে localStorage থেকে তথ্য আনবে
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAbout(getStoredAbout());
      setLoaded(true);
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  function updateAbout<K extends keyof AboutData>(
    field: K,
    value: AboutData[K]
  ) {
    setAbout((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function updateDescription(index: number, value: string) {
    setAbout((prev) => {
      const descriptions = [...prev.descriptions];
      descriptions[index] = value;

      return { ...prev, descriptions };
    });
  }

  function updateCard(
    index: number,
    field: "icon" | "title" | "text",
    value: string
  ) {
    setAbout((prev) => {
      const cards = [...prev.cards];

      cards[index] = {
        ...cards[index],
        [field]: value,
      };

      return { ...prev, cards };
    });
  }

  function addCard() {
    setAbout((prev) => ({
      ...prev,
      cards: [
        ...prev.cards,
        {
          icon: "frontend",
          title: "New Skill",
          text: "Write your skill description here.",
        },
      ],
    }));
  }

  function removeCard(index: number) {
    setAbout((prev) => ({
      ...prev,
      cards: prev.cards.filter((_, i) => i !== index),
    }));

    toast.info("Skill card removed.");
  }

  // Image localStorage-এর জন্য Base64 হিসেবে রাখবে
  async function handleImageUpload(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be under 5 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    try {
      const imageData = await compressImage(file);

      updateAbout("profileImage", imageData);

      toast.success("Image added. Click Save About to apply it.");
    } catch (error) {
      console.error("About image error:", error);
      toast.error("Image upload failed.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  // localStorage-এ About তথ্য Save করবে
  function saveAbout() {
    setSaving(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(about));

      window.dispatchEvent(new Event(CHANGE_EVENT));

      toast.success("About section saved successfully!");
    } catch (error) {
      console.error("About save error:", error);
      toast.error(
        "Save failed. Image may be too large for browser storage."
      );
    } finally {
      setSaving(false);
    }
  }

  // Default About তথ্য ফিরিয়ে আনবে
  function resetAbout() {
    if (!window.confirm("Reset all About settings to default?")) {
      return;
    }

    setSaving(true);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_ABOUT)
      );

      setAbout(DEFAULT_ABOUT);

      window.dispatchEvent(new Event(CHANGE_EVENT));

      toast.success("About section reset successfully.");
    } catch (error) {
      console.error("About reset error:", error);
      toast.error("About reset failed.");
    } finally {
      setSaving(false);
    }
  }

  if (!loaded) {
    return (
      <div className="p-6 text-sm text-emerald-100/60">
        Loading About settings...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <ToastContainer position="top-right" theme="dark" />

      {/* HEADER */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Portfolio Content
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          About Section
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Manage every part of your portfolio About section.
        </p>
      </div>

      {/* GENERAL SETTINGS */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="text-sm font-bold uppercase text-emerald-50">
          General Information
        </h3>

        <div>
          <label className={labelClass}>Header Subtitle</label>
          <input
            value={about.subtitle}
            onChange={(e) => updateAbout("subtitle", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Main Title</label>
          <input
            value={about.title}
            onChange={(e) => updateAbout("title", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Header Location</label>
          <input
            value={about.location}
            onChange={(e) => updateAbout("location", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* PROFILE IMAGE */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="text-sm font-bold uppercase text-emerald-50">
          Profile Image & Details
        </h3>

        <div className="flex flex-wrap items-center gap-5">
          <div className="h-44 w-36 overflow-hidden rounded-xl border border-white/10 bg-[#060b0a]">
            {about.profileImage ? (
              <img
                src={about.profileImage}
                alt="About profile preview"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-emerald-100/50">
                No Image
              </div>
            )}
          </div>

          <div className="space-y-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-3 text-xs font-bold uppercase text-black hover:brightness-110">
              <Upload size={16} />
              {uploading ? "Uploading..." : "Upload Image"}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>

            <button
              type="button"
              onClick={() => updateAbout("profileImage", "")}
              className="flex w-full items-center gap-2 rounded-lg border border-red-500/30 px-4 py-3 text-xs font-bold uppercase text-red-300 hover:bg-red-500/10"
            >
              <Trash2 size={15} />
              Remove Image
            </button>

            <button
              type="button"
              onClick={() => updateAbout("profileImage", "/talha.png")}
              className="flex w-full items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-xs font-bold uppercase text-emerald-100 hover:bg-white/5"
            >
              <RotateCcw size={15} />
              Default Image
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>Profile Name</label>
          <input
            value={about.profileName}
            onChange={(e) => updateAbout("profileName", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Profile Location</label>
          <input
            value={about.profileLocation}
            onChange={(e) =>
              updateAbout("profileLocation", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Availability Badge</label>
          <input
            value={about.availability}
            onChange={(e) => updateAbout("availability", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* DEV LAB CARD */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="text-sm font-bold uppercase text-emerald-50">
          Dev Lab Card
        </h3>

        <div>
          <label className={labelClass}>Dev Lab Description</label>
          <textarea
            rows={3}
            value={about.labText}
            onChange={(e) => updateAbout("labText", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Badge Text</label>
          <input
            value={about.labBadge}
            onChange={(e) => updateAbout("labBadge", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="text-sm font-bold uppercase text-emerald-50">
          Main Content
        </h3>

        <div>
          <label className={labelClass}>Content Subtitle</label>
          <input
            value={about.rightSubtitle}
            onChange={(e) => updateAbout("rightSubtitle", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Content Heading</label>
          <input
            value={about.rightTitle}
            onChange={(e) => updateAbout("rightTitle", e.target.value)}
            className={inputClass}
          />
        </div>

        {about.descriptions.map((description, index) => (
          <div key={index}>
            <label className={labelClass}>
              Description Paragraph {index + 1}
            </label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) =>
                updateDescription(index, e.target.value)
              }
              className={inputClass}
            />
          </div>
        ))}
      </div>

      {/* SKILL CARDS */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold uppercase text-emerald-50">
            Skill Cards
          </h3>

          <button
            type="button"
            onClick={addCard}
            className="rounded-lg bg-[#84cc16] px-4 py-2 text-xs font-bold uppercase text-black"
          >
            + Add Card
          </button>
        </div>

        {about.cards.map((card, index) => (
          <div
            key={index}
            className="space-y-4 rounded-xl border border-white/10 bg-[#060b0a] p-5"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase text-[#84cc16]">
                Skill Card {index + 1}
              </h4>

              <button
                type="button"
                onClick={() => removeCard(index)}
                className="flex items-center gap-1 text-xs text-red-300 hover:text-red-200"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>

            <div>
              <label className={labelClass}>Card Icon</label>

              <select
                value={card.icon}
                onChange={(e) =>
                  updateCard(index, "icon", e.target.value)
                }
                className={inputClass}
              >
                <option value="frontend">Frontend Icon</option>
                <option value="backend">Backend Icon</option>
                <option value="wordpress">WordPress Icon</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Card Title</label>
              <input
                value={card.title}
                onChange={(e) =>
                  updateCard(index, "title", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Card Description</label>
              <textarea
                rows={3}
                value={card.text}
                onChange={(e) =>
                  updateCard(index, "text", e.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>
        ))}
      </div>

      {/* QUOTE */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="text-sm font-bold uppercase text-emerald-50">
          Quote Section
        </h3>

        <div>
          <label className={labelClass}>Quote Text</label>
          <textarea
            rows={4}
            value={about.quote}
            onChange={(e) => updateAbout("quote", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Author Name</label>
          <input
            value={about.quoteAuthor}
            onChange={(e) => updateAbout("quoteAuthor", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Author Designation</label>
          <input
            value={about.quoteRole}
            onChange={(e) => updateAbout("quoteRole", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>WordPress Badge</label>
          <input
            value={about.wordpressBadge}
            onChange={(e) =>
              updateAbout("wordpressBadge", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>GitHub Badge</label>
          <input
            value={about.githubBadge}
            onChange={(e) =>
              updateAbout("githubBadge", e.target.value)
            }
            className={inputClass}
          />
        </div>
      </div>

      {/* COLORS */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="text-sm font-bold uppercase text-emerald-50">
          About Colors
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Accent Color</label>

            <div className="flex items-center gap-3">
              <input
                type="color"
                value={about.accent}
                onChange={(e) =>
                  updateAbout("accent", e.target.value)
                }
                className="h-12 w-16 cursor-pointer rounded border-0 bg-transparent"
              />

              <span className="text-sm text-emerald-100/70">
                {about.accent}
              </span>
            </div>
          </div>

          <div>
            <label className={labelClass}>Soft Color</label>

            <div className="flex items-center gap-3">
              <input
                type="color"
                value={about.soft}
                onChange={(e) =>
                  updateAbout("soft", e.target.value)
                }
                className="h-12 w-16 cursor-pointer rounded border-0 bg-transparent"
              />

              <span className="text-sm text-emerald-100/70">
                {about.soft}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SAVE */}
      <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={resetAbout}
          disabled={saving || uploading}
          className="flex items-center gap-2 rounded-lg border border-red-500/30 px-5 py-3 text-xs font-bold uppercase text-red-300 hover:bg-red-500/10 disabled:opacity-50"
        >
          <RotateCcw size={16} />
          Reset All
        </button>

        <button
          type="button"
          onClick={saveAbout}
          disabled={saving || uploading}
          className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save About"}
        </button>
      </div>
    </div>
  );
}