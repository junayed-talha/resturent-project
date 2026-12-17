
"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Trash2, Save, Upload, ImagePlus } from "lucide-react";

const STORAGE_KEY = "portfolio-navbar";
const IMAGE_KEY = "portfolio-navbar-image";
const NAME_KEY = "portfolio-navbar-name";

const defaultLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

type Link = {
  name: string;
  href: string;
};

function getSavedLinks(): Link[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultLinks;

    const parsed = JSON.parse(saved);

    if (
      Array.isArray(parsed) &&
      parsed.every(
        (item) =>
          item &&
          typeof item.name === "string" &&
          typeof item.href === "string"
      )
    ) {
      return parsed;
    }
  } catch {}

  return defaultLinks;
}

function getSavedLogo(): string {
  try {
    return localStorage.getItem(IMAGE_KEY) || "";
  } catch {
    return "";
  }
}

function getSavedName(): string {
  try {
    return localStorage.getItem(NAME_KEY) || "My Portfolio";
  } catch {
    return "My Portfolio";
  }
}

export default function Navbar() {
  // প্রথম Render-এ Server এবং Client একই Default Data ব্যবহার করবে
  const [links, setLinks] = useState<Link[]>(defaultLinks);
  const [logo, setLogo] = useState("");
  const [websiteName, setWebsiteName] = useState("My Portfolio");
  const [saved, setSaved] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Browser Render হওয়ার পর localStorage থেকে Data লোড হবে
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLinks(getSavedLinks());
      setLogo(getSavedLogo());
      setWebsiteName(getSavedName());
      setIsLoaded(true);
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  function updateLink(
    index: number,
    field: "name" | "href",
    value: string
  ) {
    const updated = [...links];
    updated[index] = { ...updated[index], [field]: value };

    setLinks(updated);
    setSaved(false);
  }

  function addLink() {
    setLinks([...links, { name: "", href: "" }]);
    setSaved(false);
  }

  function deleteLink(index: number) {
    setLinks(links.filter((_, i) => i !== index));
    setSaved(false);
  }

  function uploadLogo(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogo(reader.result);
        setSaved(false);
      }
    };

    reader.readAsDataURL(file);
  }

  function removeLogo() {
    setLogo("");
    setSaved(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function saveNavbar() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
      localStorage.setItem(NAME_KEY, websiteName);

      if (logo) {
        localStorage.setItem(IMAGE_KEY, logo);
      } else {
        localStorage.removeItem(IMAGE_KEY);
      }

      setSaved(true);
    } catch {
      alert("Storage is full. Please use a smaller image.");
    }
  }

  return (
    <div className="space-y-8">

      {/* TITLE */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Website Navigation
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Navbar Settings
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Manage your website navigation links.
        </p>
      </div>

      {/* WEBSITE NAME */}
      <div className="rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="mb-5 font-bold text-emerald-50">
          Website Name
        </h3>

        <input
          type="text"
          value={websiteName}
          onChange={(e) => {
            setWebsiteName(e.target.value);
            setSaved(false);
          }}
          placeholder="Enter Website Name"
          className="w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
        />

        <p className="mt-2 text-xs text-emerald-100/40">
          Change the name displayed in your website navbar.
        </p>
      </div>

      {/* LOGO SETTINGS */}
      <div className="rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="mb-5 font-bold text-emerald-50">
          Navbar Logo / Image
        </h3>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

          <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#060b0a]">
            {logo ? (
              <img
                src={logo}
                alt="Navbar Logo Preview"
                className="h-full w-full object-contain"
              />
            ) : (
              <ImagePlus size={32} className="text-emerald-100/30" />
            )}
          </div>

          <div className="space-y-3">
            <p className="text-sm text-emerald-100/60">
              Upload or change your navbar image.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-2.5 text-xs font-bold uppercase text-black hover:brightness-110"
              >
                <Upload size={16} />
                Upload Image
              </button>

              {logo && (
                <button
                  type="button"
                  onClick={removeLogo}
                  className="flex items-center gap-2 rounded-lg border border-red-500/20 px-4 py-2.5 text-xs font-bold uppercase text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              )}
            </div>

            <p className="text-xs text-emerald-100/40">
              PNG, JPG, SVG or WebP. Maximum size 5 MB.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                uploadLogo(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>
        </div>
      </div>

      {/* NAVIGATION LINKS */}
      <div className="rounded-xl border border-white/10 bg-[#0d1714] p-6">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-bold text-emerald-50">
            Navigation Links
          </h3>

          <button
            type="button"
            onClick={addLink}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-2.5 text-xs font-bold uppercase text-black hover:brightness-110"
          >
            <Plus size={16} />
            Add Link
          </button>
        </div>

        <div className="space-y-4">
          {links.map((link, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-lg border border-white/10 p-4 md:grid-cols-[1fr_1fr_auto] md:items-center"
            >
              <input
                type="text"
                value={link.name}
                onChange={(e) =>
                  updateLink(index, "name", e.target.value)
                }
                placeholder="Link Name"
                className="rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
              />

              <input
                type="text"
                value={link.href}
                onChange={(e) =>
                  updateLink(index, "href", e.target.value)
                }
                placeholder="Link URL"
                className="rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
              />

              <button
                type="button"
                onClick={() => deleteLink(index)}
                className="flex items-center justify-center rounded-lg border border-red-500/20 p-3 text-red-400 hover:bg-red-500/10"
                aria-label="Delete link"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* SAVE */}
        <div className="mt-6 flex items-center justify-end gap-4">
          {saved && (
            <span className="text-sm text-[#84cc16]">
              Saved Successfully!
            </span>
          )}

          <button
            type="button"
            onClick={saveNavbar}
            disabled={!isLoaded}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase text-black hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} />
            Save Navbar
          </button>
        </div>

      </div>
    </div>
  );
}
