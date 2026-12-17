
"use client";

import { useSyncExternalStore } from "react";
import { toast } from "react-toastify";
import type { ElementType } from "react";

import {
  Plus,
  Trash2,
  Save,
  RotateCcw,
  Link as LinkIcon,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  MessageSquare,
  Send,
  Globe,
  Globe2,
  Briefcase,
  ArrowUp,
  Code,
  ExternalLink,
  AtSign,
  Smartphone,
  GitBranch,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaDribbble,
} from "react-icons/fa";

import { FaThreads } from "react-icons/fa6";
import { RiWhatsappLine } from "react-icons/ri";

const STORAGE_KEY = "portfolio-footer";
const CHANGE_EVENT = "portfolio-footer-change";

const ICONS: Record<string, ElementType> = {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  MessageSquare,
  Send,
  Github: FaGithub,
  Linkedin: FaLinkedin,
  Facebook: FaFacebook,
  Instagram: FaInstagram,
  Youtube: FaYoutube,
  Twitter: FaTwitter,
  Dribbble: FaDribbble,
  Whatsapp: RiWhatsappLine,
  Threads: FaThreads,
  Globe,
  Globe2,
  Briefcase,
  ArrowUp,
  Code,
  ExternalLink,
  AtSign,
  Smartphone,
  GitBranch,
  Link: LinkIcon,
};

const ICON_OPTIONS = Object.keys(ICONS);

type ReachItem = {
  id: string;
  text: string;
  link: string;
  icon: string;
};

type SocialItem = {
  id: string;
  name: string;
  link: string;
  icon: string;
};

type FooterData = {
  brandName: string;
  description: string;
  location: string;
  locationIcon: string;
  logo: string;
  reachTitle: string;
  reach: ReachItem[];
  socials: SocialItem[];
  copyright: string;
  copyrightYear: string;
  showBackToTop: boolean;
  backToTopIcon: string;
};

const DEFAULT_DATA: FooterData = {
  brandName: "Md. Junayed Talha",

  description:
    "Building modern, responsive and user-friendly web applications from Mymensingh, Bangladesh.",

  location: "Mymensingh, Bangladesh",
  locationIcon: "MapPin",
  logo: "/talha.png",

  reachTitle: "Direct Reach",

  reach: [
    {
      id: "reach-email",
      text: "junayedtalha@gmail.com",
      link: "mailto:junayedtalha@gmail.com",
      icon: "Mail",
    },
    {
      id: "reach-phone",
      text: "+880 1929 110662",
      link: "tel:+8801929110662",
      icon: "Phone",
    },
    {
      id: "reach-github",
      text: "GitHub",
      link: "https://github.com/junayed-talha",
      icon: "Github",
    },
    {
      id: "reach-linkedin",
      text: "linkedin.com/in/junayed-talha",
      link: "https://linkedin.com/in/junayed-talha",
      icon: "Linkedin",
    },
  ],

  socials: [
    {
      id: "social-github",
      name: "GitHub",
      link: "https://github.com/junayed-talha",
      icon: "Github",
    },
    {
      id: "social-linkedin",
      name: "LinkedIn",
      link: "https://linkedin.com/in/junayed-talha",
      icon: "Linkedin",
    },
    {
      id: "social-whatsapp",
      name: "WhatsApp",
      link: "https://wa.me/8801929110662",
      icon: "Whatsapp",
    },
    {
      id: "social-facebook",
      name: "Facebook",
      link: "https://www.facebook.com/profile.php?id=61594224729955",
      icon: "Facebook",
    },
    {
      id: "social-instagram",
      name: "Instagram",
      link: "https://www.instagram.com/junayedtalha662",
      icon: "Instagram",
    },
    {
      id: "social-threads",
      name: "Threads",
      link: "https://www.threads.net/@your-username",
      icon: "Threads",
    },
  ],

  copyright: "All rights reserved.",
  copyrightYear: "2026",

  showBackToTop: true,
  backToTopIcon: "ArrowUp",
};

function getSnapshot() {
  if (typeof window === "undefined") return null;

  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function parseData(value: string | null): FooterData {
  if (!value) return DEFAULT_DATA;

  try {
    const parsed = JSON.parse(value);

    return {
      ...DEFAULT_DATA,
      ...parsed,

      brandName: parsed.brandName ?? DEFAULT_DATA.brandName,
      description: parsed.description ?? DEFAULT_DATA.description,
      location: parsed.location ?? DEFAULT_DATA.location,
      locationIcon: parsed.locationIcon ?? DEFAULT_DATA.locationIcon,
      logo: parsed.logo ?? DEFAULT_DATA.logo,
      reachTitle: parsed.reachTitle ?? DEFAULT_DATA.reachTitle,

      reach: Array.isArray(parsed.reach)
        ? parsed.reach
        : DEFAULT_DATA.reach,

      socials: Array.isArray(parsed.socials)
        ? parsed.socials
        : DEFAULT_DATA.socials,

      copyright: parsed.copyright ?? DEFAULT_DATA.copyright,
      copyrightYear: parsed.copyrightYear ?? DEFAULT_DATA.copyrightYear,

      showBackToTop:
        parsed.showBackToTop ?? DEFAULT_DATA.showBackToTop,

      backToTopIcon:
        parsed.backToTopIcon ?? DEFAULT_DATA.backToTopIcon,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none transition focus:border-[#84cc16]";

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-emerald-100/70";

export default function Footer() {
  const storedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const data = parseData(storedData);

  function updateData(updated: FooterData, showToast = false) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    window.dispatchEvent(new Event(CHANGE_EVENT));

    if (showToast) {
      toast.success("Footer settings saved successfully!");
    }
  }

  function updateField<K extends keyof FooterData>(
    field: K,
    value: FooterData[K]
  ) {
    updateData({
      ...data,
      [field]: value,
    });
  }

  function updateReach(
    id: string,
    field: keyof ReachItem,
    value: string
  ) {
    const updated = data.reach.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );

    updateField("reach", updated);
  }

  function addReach() {
    updateField("reach", [
      ...data.reach,
      {
        id: createId(),
        text: "",
        link: "",
        icon: "Mail",
      },
    ]);
  }

  function deleteReach(id: string) {
    updateField(
      "reach",
      data.reach.filter((item) => item.id !== id)
    );
  }

  function updateSocial(
    id: string,
    field: keyof SocialItem,
    value: string
  ) {
    const updated = data.socials.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );

    updateField("socials", updated);
  }

  function addSocial() {
    updateField("socials", [
      ...data.socials,
      {
        id: createId(),
        name: "",
        link: "",
        icon: "Globe",
      },
    ]);
  }

  function deleteSocial(id: string) {
    updateField(
      "socials",
      data.socials.filter((item) => item.id !== id)
    );
  }

  function resetFooter() {
    const confirmed = window.confirm(
      "Are you sure you want to reset all Footer settings?"
    );

    if (!confirmed) return;

    updateData(DEFAULT_DATA);

    toast.success("Footer settings reset successfully!");
  }

  function saveFooter() {
    updateData(data, true);
  }

  const LocationIcon = ICONS[data.locationIcon] ?? MapPin;

  return (
    <div className="space-y-8 text-white">
      {/* HEADER */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Portfolio Content
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Footer Management
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Manage your website footer information and links.
        </p>
      </div>

      {/* BRAND INFORMATION */}
      <section className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="border-b border-white/10 pb-4 font-bold text-emerald-50">
          01. Brand Information
        </h3>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Website / Brand Name</label>

            <input
              className={inputClass}
              value={data.brandName}
              onChange={(e) => updateField("brandName", e.target.value)}
              placeholder="Your name"
            />
          </div>

          <div>
            <label className={labelClass}>Logo Image URL</label>

            <input
              className={inputClass}
              value={data.logo}
              onChange={(e) => updateField("logo", e.target.value)}
              placeholder="/talha.png"
            />
          </div>
        </div>

        {data.logo && (
          <div className="flex items-center gap-4">
            <img
              src={data.logo}
              alt="Footer logo preview"
              className="h-14 w-14 rounded-full border border-[#84cc16] object-cover"
            />

            <button
              type="button"
              onClick={() => updateField("logo", "")}
              className="text-xs text-red-400 hover:text-red-300"
            >
              Remove Logo
            </button>
          </div>
        )}

        <div>
          <label className={labelClass}>Short Description</label>

          <textarea
            className={inputClass}
            rows={3}
            value={data.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Write your footer description..."
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass}>Location Text</label>

            <input
              className={inputClass}
              value={data.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="Your location"
            />
          </div>

          <div>
            <label className={labelClass}>Location Icon</label>

            <select
              className={inputClass}
              value={data.locationIcon}
              onChange={(e) =>
                updateField("locationIcon", e.target.value)
              }
            >
              {ICON_OPTIONS.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#060b0a] p-4">
          <LocationIcon className="text-[#84cc16]" size={20} />

          <span className="text-sm text-emerald-100/70">
            {data.location || "Location preview"}
          </span>
        </div>
      </section>

      {/* DIRECT REACH */}
      <section className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <h3 className="font-bold text-emerald-50">
              02. Direct Reach
            </h3>

            <p className="mt-1 text-xs text-emerald-100/40">
              Manage your email, phone, WhatsApp and contact links.
            </p>
          </div>

          <button
            type="button"
            onClick={addReach}
            className="flex items-center gap-2 rounded-lg border border-dashed border-[#84cc16]/50 px-3 py-2 text-xs font-bold text-[#84cc16] hover:bg-[#84cc16]/10"
          >
            <Plus size={15} />
            Add Contact
          </button>
        </div>

        <div>
          <label className={labelClass}>Section Heading</label>

          <input
            className={inputClass}
            value={data.reachTitle}
            onChange={(e) => updateField("reachTitle", e.target.value)}
            placeholder="Direct Reach"
          />
        </div>

        {data.reach.map((item, index) => {
          const SelectedIcon = ICONS[item.icon] ?? LinkIcon;

          return (
            <div
              key={item.id}
              className="space-y-4 rounded-lg border border-white/10 bg-[#060b0a] p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-50">
                  <SelectedIcon size={17} className="text-[#84cc16]" />
                  Contact {index + 1}
                </div>

                <button
                  type="button"
                  onClick={() => deleteReach(item.id)}
                  className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
                  aria-label="Delete contact"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Display Text</label>

                  <input
                    className={inputClass}
                    value={item.text}
                    onChange={(e) =>
                      updateReach(item.id, "text", e.target.value)
                    }
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className={labelClass}>Link / URL</label>

                  <input
                    className={inputClass}
                    value={item.link}
                    onChange={(e) =>
                      updateReach(item.id, "link", e.target.value)
                    }
                    placeholder="mailto:you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Choose Icon</label>

                <select
                  className={inputClass}
                  value={item.icon}
                  onChange={(e) =>
                    updateReach(item.id, "icon", e.target.value)
                  }
                >
                  {ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}

        {data.reach.length === 0 && (
          <p className="rounded-lg border border-dashed border-white/10 py-8 text-center text-sm text-emerald-100/40">
            No contact information added yet.
          </p>
        )}
      </section>

      {/* SOCIAL LINKS */}
      <section className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <h3 className="font-bold text-emerald-50">
              03. Social Links
            </h3>

            <p className="mt-1 text-xs text-emerald-100/40">
              Manage your social media profiles and icons.
            </p>
          </div>

          <button
            type="button"
            onClick={addSocial}
            className="flex items-center gap-2 rounded-lg border border-dashed border-[#84cc16]/50 px-3 py-2 text-xs font-bold text-[#84cc16] hover:bg-[#84cc16]/10"
          >
            <Plus size={15} />
            Add Social Link
          </button>
        </div>

        {data.socials.map((item, index) => {
          const SelectedIcon = ICONS[item.icon] ?? LinkIcon;

          return (
            <div
              key={item.id}
              className="space-y-4 rounded-lg border border-white/10 bg-[#060b0a] p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-50">
                  <SelectedIcon size={17} className="text-[#84cc16]" />
                  Social Link {index + 1}
                </div>

                <button
                  type="button"
                  onClick={() => deleteSocial(item.id)}
                  className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
                  aria-label="Delete social link"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Platform Name</label>

                  <input
                    className={inputClass}
                    value={item.name}
                    onChange={(e) =>
                      updateSocial(item.id, "name", e.target.value)
                    }
                    placeholder="GitHub"
                  />
                </div>

                <div>
                  <label className={labelClass}>Profile URL</label>

                  <input
                    className={inputClass}
                    value={item.link}
                    onChange={(e) =>
                      updateSocial(item.id, "link", e.target.value)
                    }
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Choose Icon</label>

                <select
                  className={inputClass}
                  value={item.icon}
                  onChange={(e) =>
                    updateSocial(item.id, "icon", e.target.value)
                  }
                >
                  {ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}

        {data.socials.length === 0 && (
          <p className="rounded-lg border border-dashed border-white/10 py-8 text-center text-sm text-emerald-100/40">
            No social links added yet.
          </p>
        )}
      </section>

      {/* FOOTER BOTTOM */}
      <section className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="border-b border-white/10 pb-4 font-bold text-emerald-50">
          04. Footer Bottom
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass}>Copyright Text</label>

            <input
              className={inputClass}
              value={data.copyright}
              onChange={(e) => updateField("copyright", e.target.value)}
              placeholder="All rights reserved."
            />
          </div>

          <div>
            <label className={labelClass}>Copyright Year</label>

            <input
              className={inputClass}
              value={data.copyrightYear}
              onChange={(e) =>
                updateField("copyrightYear", e.target.value)
              }
              placeholder="2026"
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-3 text-sm text-emerald-100/70">
          <input
            type="checkbox"
            checked={data.showBackToTop}
            onChange={(e) =>
              updateField("showBackToTop", e.target.checked)
            }
            className="h-4 w-4 accent-[#84cc16]"
          />

          Show Back to Top Button
        </label>

        <div>
          <label className={labelClass}>Back to Top Icon</label>

          <select
            className={inputClass}
            value={data.backToTopIcon}
            onChange={(e) =>
              updateField("backToTopIcon", e.target.value)
            }
          >
            {ICON_OPTIONS.map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* SAVE / RESET */}
      <div className="flex flex-wrap justify-between gap-3 rounded-xl border border-white/10 bg-[#0d1714] p-5">
        <button
          type="button"
          onClick={resetFooter}
          className="flex items-center gap-2 rounded-lg border border-red-500/20 px-4 py-3 text-xs font-bold uppercase text-red-400 transition hover:bg-red-500/10"
        >
          <RotateCcw size={16} />
          Reset Default
        </button>

        <button
          type="button"
          onClick={saveFooter}
          className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-6 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110"
        >
          <Save size={16} />
          Save Footer
        </button>
      </div>
    </div>
  );
}
