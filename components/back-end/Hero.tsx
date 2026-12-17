"use client";

import { useEffect, useState } from "react";
import { Save, Plus, Trash2, ImagePlus, X } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { createClient } from "@/lib/supabase/client";

type Social = {
  label: string;
  href: string;
};

type Stat = {
  value: string;
  label: string;
  sub: string;
};

type HeroData = {
  accent: string;
  soft: string;
  background: string;
  watermark: string;
  topLabel: string;
  badgeText: string;
  readyText: string;
  greeting: string;
  firstName: string;
  lastName: string;
  developerTitle: string;
  description: string;
  location: string;
  mainButtonText: string;
  mainButtonLink: string;
  resumeText: string;
  resumeLink: string;
  cvText: string;
  cvLink: string;
  downloadText: string;
  downloadLink: string;
  profileImage: string;
  profileName: string;
  profileBadge: string;
  viewLabel: string;
  viewOne: string;
  viewTwo: string;
  statementTitle: string;
  statementDescription: string;
  bottomText: string;
  socials: Social[];
  stats: Stat[];
};

const DEFAULT_HERO: HeroData = {
  accent: "#84cc16",
  soft: "#86efac",
  background: "#060b0a",
  watermark: "PORTFOLIO",
  topLabel: "CUSTOM WEB & DASHBOARD DEVELOPER",
  badgeText: "CLEAN CODE • SCALABLE UI",
  readyText: "✦ READY TO BUILD",
  greeting: "Hello, I'm",
  firstName: "JUNAYED",
  lastName: "TALHA",
  developerTitle: "FULL-STACK WEB DEVELOPER",
  description:
    "Hi, I'm Junayed Talha. Building fast, responsive and production-ready web apps with React, TypeScript and Tailwind CSS, with clean code and pixel-perfect design.",
  location: "MYMENSINGH SADAR, MYMENSINGH, BANGLADESH",
  mainButtonText: "Responsive Websites",
  mainButtonLink: "/#projects",
  resumeText: "View Resume",
  resumeLink: "/resume.pdf",
  cvText: "View CV",
  cvLink: "/cv.pdf",
  downloadText: "Resume PDF",
  downloadLink: "/resume.pdf",
  profileImage: "/talha.png",
  profileName: "Md. Junayed Talha",
  profileBadge: "Developer",
  viewLabel: "VIEW:",
  viewOne: "01",
  viewTwo: "02",
  statementTitle: "✦ Statement",
  statementDescription:
    "Turning complex business requirements into powerful, high-converting digital applications.",
  bottomText: "Scroll to explore",

  socials: [
    { label: "GitHub", href: "https://github.com/junayed-talha" },
    { label: "WhatsApp", href: "https://wa.me/8801929110662" },
    { label: "LinkedIn", href: "https://linkedin.com/in/junayed-talha" },
    { label: "Facebook", href: "https://facebook.com/junayed.talha" },
    { label: "Instagram", href: "https://instagram.com/junayed.talha" },
    { label: "Threads", href: "https://threads.net/@junayed.talha" },
  ],

  stats: [
    { value: "2026", label: "STARTED IN", sub: "" },
    { value: "1.0Y", label: "YEARS EXP", sub: "" },
    { value: "04+", label: "PROJECTS", sub: "" },
    { value: "0+", label: "CLIENTS", sub: "" },
  ],
};

export default function Hero() {
  const [hero, setHero] = useState<HeroData>(DEFAULT_HERO);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Load Hero Data from Supabase
  useEffect(() => {
    async function loadHero() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("site_content")
          .select("content")
          .eq("section", "hero")
          .maybeSingle();

        if (error) throw error;

        if (data?.content) {
          const parsed = data.content as Partial<HeroData>;

          setHero({
            ...DEFAULT_HERO,
            ...parsed,
            socials: Array.isArray(parsed.socials)
              ? parsed.socials
              : DEFAULT_HERO.socials,
            stats: Array.isArray(parsed.stats)
              ? parsed.stats
              : DEFAULT_HERO.stats,
          });
        }
      } catch (error) {
        console.error("Hero load error:", error);
        toast.error("Could not load Hero settings.");
      } finally {
        setIsLoaded(true);
      }
    }

    loadHero();
  }, []);

  // Update Hero Field
  function updateHero(field: keyof HeroData, value: string) {
    setHero((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  // Social Links
  function updateSocial(index: number, field: keyof Social, value: string) {
    setHero((prev) => ({
      ...prev,
      socials: prev.socials.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  }

  function addSocial() {
    setHero((prev) => ({
      ...prev,
      socials: [...prev.socials, { label: "", href: "" }],
    }));
  }

  function removeSocial(index: number) {
    setHero((prev) => ({
      ...prev,
      socials: prev.socials.filter((_, i) => i !== index),
    }));

    toast.info("Social link removed.");
  }

  // Statistics
  function updateStat(index: number, field: keyof Stat, value: string) {
    setHero((prev) => ({
      ...prev,
      stats: prev.stats.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  }

  function addStat() {
    setHero((prev) => ({
      ...prev,
      stats: [...prev.stats, { value: "", label: "", sub: "" }],
    }));
  }

  function removeStat(index: number) {
    setHero((prev) => ({
      ...prev,
      stats: prev.stats.filter((_, i) => i !== index),
    }));

    toast.info("Statistic removed.");
  }

  // Upload Image to Supabase Storage
  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    try {
      setIsUploading(true);

      const supabase = createClient();

      const fileExtension = file.name.split(".").pop() || "jpg";
      const fileName = `hero-${Date.now()}.${fileExtension}`;

      const { error: uploadError } = await supabase.storage
        .from("hero-images")
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("hero-images")
        .getPublicUrl(fileName);

      updateHero("profileImage", data.publicUrl);

      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Image upload failed. Please try again.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  }

  // Remove Image
  function removeImage() {
    updateHero("profileImage", "");
    toast.info("Image removed. Save Hero to confirm.");
  }

  // Save Hero Data to Supabase
  async function saveHero() {
    try {
      setIsSaving(true);

      const supabase = createClient();

      const { error } = await supabase
        .from("site_content")
        .upsert(
          {
            section: "hero",
            content: hero,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: "section",
          }
        );

      if (error) throw error;

      toast.success("Hero settings saved successfully!");
    } catch (error) {
      console.error("Hero save error:", error);
      toast.error("Could not save Hero settings.");
    } finally {
      setIsSaving(false);
    }
  }

  // Input
  function input(
    label: string,
    field: keyof HeroData,
    placeholder = ""
  ) {
    return (
      <div>
        <label className="mb-2 block text-xs font-bold uppercase text-emerald-100/70">
          {label}
        </label>

        <input
          value={String(hero[field])}
          onChange={(e) => updateHero(field, e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
        />
      </div>
    );
  }

  // Textarea
  function textarea(label: string, field: keyof HeroData) {
    return (
      <div>
        <label className="mb-2 block text-xs font-bold uppercase text-emerald-100/70">
          {label}
        </label>

        <textarea
          rows={4}
          value={String(hero[field])}
          onChange={(e) => updateHero(field, e.target.value)}
          className="w-full resize-y rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
        />
      </div>
    );
  }

  // Section Title
  function sectionTitle(title: string) {
    return (
      <h3 className="border-b border-white/10 pb-3 text-sm font-bold uppercase tracking-wider text-[#84cc16]">
        {title}
      </h3>
    );
  }

  if (!isLoaded) {
    return (
      <div className="p-6 text-sm text-emerald-100/60">
        Loading Hero Settings...
        <ToastContainer position="top-right" theme="dark" />
      </div>
    );
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="dark"
        newestOnTop
      />

      <div className="space-y-8">
        {/* HEADER */}
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
            Homepage Settings
          </p>

          <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
            Hero Section
          </h2>

          <p className="mt-2 text-sm text-emerald-100/50">
            Manage all your homepage Hero contents.
          </p>
        </div>

        <div className="space-y-8 rounded-xl border border-white/10 bg-[#0d1714] p-6">
          {/* COLORS */}
          <div className="space-y-5">
            {sectionTitle("01. Background & Colors")}

            <div className="grid gap-5 md:grid-cols-3">
              {(
                [
                  ["Background Color", "background"],
                  ["Accent Color", "accent"],
                  ["Soft Color", "soft"],
                ] as const
              ).map(([label, field]) => (
                <div key={field}>
                  <label className="mb-2 block text-xs font-bold uppercase text-emerald-100/70">
                    {label}
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={hero[field]}
                      onChange={(e) => updateHero(field, e.target.value)}
                      className="h-11 w-14 cursor-pointer rounded border border-white/10 bg-transparent"
                    />

                    <input
                      value={hero[field]}
                      onChange={(e) => updateHero(field, e.target.value)}
                      className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#060b0a] px-3 text-sm text-white outline-none focus:border-[#84cc16]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {input("Background Watermark", "watermark")}
          </div>

          {/* TOP BAR */}
          <div className="space-y-5">
            {sectionTitle("02. Top Bar")}

            <div className="grid gap-5 md:grid-cols-2">
              {input("Top Label", "topLabel")}
              {input("Badge Text", "badgeText")}
              {input("Ready Status", "readyText")}
            </div>
          </div>

          {/* INTRODUCTION */}
          <div className="space-y-5">
            {sectionTitle("03. Introduction")}

            <div className="grid gap-5 md:grid-cols-2">
              {input("Greeting Text", "greeting")}
              {input("First Name", "firstName")}
              {input("Last Name", "lastName")}
              {input("Developer Title", "developerTitle")}
            </div>

            {textarea("Description", "description")}
            {input("Location", "location")}
          </div>

          {/* MAIN BUTTON */}
          <div className="space-y-5">
            {sectionTitle("04. Main Button")}

            <div className="grid gap-5 md:grid-cols-2">
              {input("Button Text", "mainButtonText")}
              {input("Button Link", "mainButtonLink")}
            </div>
          </div>

          {/* RESUME */}
          <div className="space-y-5">
            {sectionTitle("05. Resume & CV Buttons")}

            <div className="grid gap-5 md:grid-cols-2">
              {input("Resume Button Text", "resumeText")}
              {input("Resume PDF Link", "resumeLink")}
              {input("CV Button Text", "cvText")}
              {input("CV PDF Link", "cvLink")}
              {input("Download Button Text", "downloadText")}
              {input("Download PDF Link", "downloadLink")}
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="space-y-5">
            {sectionTitle("06. Profile Image")}

            <div className="flex flex-wrap items-center gap-5">
              {hero.profileImage ? (
                <img
                  src={hero.profileImage}
                  alt="Hero Profile"
                  className="h-36 w-28 rounded-xl border border-[#84cc16]/40 object-cover object-top"
                />
              ) : (
                <div className="flex h-36 w-28 items-center justify-center rounded-xl border border-dashed border-white/20 text-xs text-emerald-100/40">
                  No Image
                </div>
              )}

              <div className="space-y-3">
                <label
                  className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-3 text-xs font-bold uppercase text-black hover:brightness-110 ${
                    isUploading
                      ? "cursor-not-allowed bg-gray-400"
                      : "bg-[#84cc16]"
                  }`}
                >
                  <ImagePlus size={17} />
                  {isUploading ? "Uploading..." : "Upload Image"}

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUploading}
                    className="hidden"
                  />
                </label>

                <p className="text-xs text-emerald-100/50">
                  Maximum image size: 5 MB.
                </p>

                <button
                  type="button"
                  onClick={removeImage}
                  disabled={!hero.profileImage || isUploading}
                  className="flex items-center gap-2 text-xs font-bold text-red-400 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <X size={15} />
                  Remove Image
                </button>

                <button
                  type="button"
                  onClick={() => {
                    updateHero("profileImage", DEFAULT_HERO.profileImage);
                    toast.info("Default image restored.");
                  }}
                  className="text-xs font-bold text-emerald-300 hover:text-emerald-200"
                >
                  Reset to Default Image
                </button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {input("Profile Name", "profileName")}
              {input("Profile Badge", "profileBadge")}
            </div>
          </div>

          {/* VIEW */}
          <div className="space-y-5">
            {sectionTitle("07. View Counter")}

            <div className="grid gap-5 md:grid-cols-3">
              {input("View Label", "viewLabel")}
              {input("First Number", "viewOne")}
              {input("Second Number", "viewTwo")}
            </div>
          </div>

          {/* SOCIAL LINKS */}
          <div className="space-y-5">
            {sectionTitle("08. Social Links")}

            {hero.socials.map((social, index) => (
              <div
                key={index}
                className="grid gap-3 rounded-lg border border-white/10 bg-[#060b0a] p-4 md:grid-cols-[1fr_2fr_auto]"
              >
                <input
                  value={social.label}
                  onChange={(e) =>
                    updateSocial(index, "label", e.target.value)
                  }
                  placeholder="Social Name"
                  className="min-w-0 rounded-lg border border-white/10 bg-[#0d1714] px-3 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
                />

                <input
                  value={social.href}
                  onChange={(e) =>
                    updateSocial(index, "href", e.target.value)
                  }
                  placeholder="Social URL"
                  className="min-w-0 rounded-lg border border-white/10 bg-[#0d1714] px-3 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
                />

                <button
                  type="button"
                  onClick={() => removeSocial(index)}
                  className="flex items-center justify-center rounded-lg border border-red-500/20 px-4 text-red-400 hover:bg-red-500/10"
                  aria-label="Delete social link"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addSocial}
              className="flex items-center gap-2 rounded-lg border border-[#84cc16]/30 px-4 py-3 text-xs font-bold text-[#84cc16] hover:bg-[#84cc16]/10"
            >
              <Plus size={16} />
              Add Social Link
            </button>
          </div>

          {/* STATEMENT */}
          <div className="space-y-5">
            {sectionTitle("09. Statement")}

            {input("Statement Title", "statementTitle")}
            {textarea("Statement Description", "statementDescription")}
          </div>

          {/* STATISTICS */}
          <div className="space-y-5">
            {sectionTitle("10. Statistics")}

            {hero.stats.map((stat, index) => (
              <div
                key={index}
                className="space-y-4 rounded-lg border border-white/10 bg-[#060b0a] p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#84cc16]">
                    STATISTIC {index + 1}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeStat(index)}
                    className="text-red-400 hover:text-red-300"
                    aria-label="Delete statistic"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <input
                    value={stat.value}
                    onChange={(e) =>
                      updateStat(index, "value", e.target.value)
                    }
                    placeholder="Value (04+)"
                    className="min-w-0 rounded-lg border border-white/10 bg-[#0d1714] px-3 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
                  />

                  <input
                    value={stat.label}
                    onChange={(e) =>
                      updateStat(index, "label", e.target.value)
                    }
                    placeholder="Label (PROJECTS)"
                    className="min-w-0 rounded-lg border border-white/10 bg-[#0d1714] px-3 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
                  />

                  <input
                    value={stat.sub}
                    onChange={(e) =>
                      updateStat(index, "sub", e.target.value)
                    }
                    placeholder="Subtext (Optional)"
                    className="min-w-0 rounded-lg border border-white/10 bg-[#0d1714] px-3 py-3 text-sm text-white outline-none focus:border-[#84cc16]"
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addStat}
              className="flex items-center gap-2 rounded-lg border border-[#84cc16]/30 px-4 py-3 text-xs font-bold text-[#84cc16] hover:bg-[#84cc16]/10"
            >
              <Plus size={16} />
              Add Statistic
            </button>
          </div>

          {/* BOTTOM TEXT */}
          <div className="space-y-5">
            {sectionTitle("11. Bottom Text")}
            {input("Scroll Text", "bottomText")}
          </div>

          {/* SAVE */}
          <div className="flex justify-end border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={saveHero}
              disabled={isUploading || isSaving}
              className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-6 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={16} />
              {isSaving ? "Saving..." : "Save Hero"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}