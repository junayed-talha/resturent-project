
"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

import {
  BackendCard,
  FrontendCard,
  SparkIcon,
  WordpressCard,
} from "@/components/icon/icon";

import { CheckIcon, MonitorIcon, QuoteIcon } from "lucide-react";
import { HiOutlineMapPin } from "react-icons/hi2";

const ACCENT = "#84cc16";
const SOFT = "#86efac";

const STORAGE_KEY = "portfolio-about";
const CHANGE_EVENT = "portfolio-about-change";

const anton = "font-anton";
const mono = "font-mono";
const serif = "font-serif";

/* ---------- Default Data ---------- */

const DEFAULT_ABOUT = {
  accent: ACCENT,
  soft: SOFT,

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

type AboutData = {
  [K in keyof typeof DEFAULT_ABOUT]: (typeof DEFAULT_ABOUT)[K];
};

type AboutCard = {
  icon: string;
  title: string;
  text: string;
};

/* ---------- Load Data from localStorage ---------- */

function getStoredAbout(): AboutData {
  if (typeof window === "undefined") {
    return DEFAULT_ABOUT;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return DEFAULT_ABOUT;
    }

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

/* ---------- Skill Icons ---------- */

const ICONS = {
  frontend: FrontendCard.icon,
  backend: BackendCard.icon,
  wordpress: WordpressCard.icon,
};

/* ---------- About Component ---------- */

const About = () => {
  const [about, setAbout] = useState<AboutData>(DEFAULT_ABOUT);
  const [isLoaded, setIsLoaded] = useState(false);

  // localStorage থেকে About Data Load এবং Update Listen করবে
  useEffect(() => {
    const loadData = () => {
      setAbout(getStoredAbout());
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        loadData();
      }
    };

    // একই ব্রাউজারে Admin Panel থেকে Save হলে
    window.addEventListener(CHANGE_EVENT, loadData);

    // অন্য Browser Tab থেকে পরিবর্তন হলে
    window.addEventListener("storage", handleStorageChange);

    // প্রথমবার Data Load
    const timer = window.setTimeout(() => {
      loadData();
      setIsLoaded(true);
    }, 0);

    return () => {
      window.clearTimeout(timer);

      window.removeEventListener(CHANGE_EVENT, loadData);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  if (!isLoaded) {
    return (
      <section
        id="about"
        className="min-h-screen bg-[#060b0a]"
        aria-label="Loading About"
      />
    );
  }

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#060b0a] px-6 py-8 text-white"
      style={
        {
          "--accent": about.accent || ACCENT,
          "--soft": about.soft || SOFT,
        } as CSSProperties
      }
    >
      <div className="mx-auto max-w-[1280px]">

        {/* ---------- Header ---------- */}

        <div className="border-b border-white/10 pb-5">
          <p
            className={`${mono} mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]`}
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {about.subtitle}
          </p>

          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2
              className={`${anton} mb-3 text-3xl [transform:scaleX(0.2)] [transform:scaleY(1.3)] uppercase leading-none text-emerald-50 sm:text-7xl`}
            >
              {about.title}
            </h2>

            <div
              className={`${mono} flex flex-wrap items-center gap-5 pb-2 text-xs font-bold text-[var(--soft)]`}
            >
              <span className="flex items-center gap-2">
                <HiOutlineMapPin />
                {about.location}
              </span>
            </div>
          </div>
        </div>

        {/* ---------- Main Grid ---------- */}

        <div className="mt-10 grid gap-10 lg:grid-cols-[430px_1fr]">

          {/* ---------- Left Profile ---------- */}

          <div>
            <div className="relative h-[620px] overflow-hidden rounded-[2rem] border border-[var(--accent)]/40 bg-[#0d1714]">

              {about.profileImage ? (
                <img
                  src={about.profileImage}
                  alt={about.profileName}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-emerald-100/50">
                  No Profile Image
                </div>
              )}

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/80 px-5 py-4 backdrop-blur">
                <div>
                  <p className="font-inter text-lg font-semibold">
                    {about.profileName}
                  </p>

                  <p
                    className={`${mono} mt-1 flex items-center gap-1 text-[10px] text-[var(--soft)]`}
                  >
                    <HiOutlineMapPin />
                    {about.profileLocation}
                  </p>
                </div>

                <span
                  className={`${mono} flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-bold uppercase text-emerald-300`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {about.availability}
                </span>
              </div>
            </div>

            {/* ---------- Dev Lab Card ---------- */}

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] px-5 py-4">
              <p
                className={`${mono} flex items-center gap-3 text-xs text-[var(--soft)]`}
              >
                <MonitorIcon />
                {about.labText}
              </p>

              <span
                className={`${mono} shrink-0 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-bold uppercase text-emerald-300`}
              >
                {about.labBadge}
              </span>
            </div>
          </div>

          {/* ---------- Right Content ---------- */}

          <div>
            <p
              className={`${mono} flex gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent)]`}
            >
              <SparkIcon />
              {about.rightSubtitle}
            </p>

            <h3
              className={`${anton} mt-4 mb-3 text-2xl [transform:scaleX(1)_scaleY(1)] uppercase leading-[1.05] text-emerald-50 sm:text-6xl`}
            >
              {about.rightTitle}
            </h3>

            {/* ---------- Descriptions ---------- */}

            <div className="mt-7 max-w-2xl space-y-4 font-inter text-[17px] leading-relaxed text-[var(--soft)]">
              {about.descriptions.map((description: string, index: number) => (
                <p key={index}>{description}</p>
              ))}
            </div>

            {/* ---------- Skill Cards ---------- */}

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {about.cards.map((card: AboutCard, index: number) => {
                const CardIcon =
                  ICONS[card.icon as keyof typeof ICONS] ||
                  FrontendCard.icon;

                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] p-5"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-xl text-[var(--accent)]">
                      {CardIcon}
                    </div>

                    <h4
                      className={`${mono} mt-4 text-xs font-bold uppercase tracking-wider`}
                    >
                      {card.title}
                    </h4>

                    <p className="mt-2 font-inter text-xs leading-relaxed text-[var(--soft)]">
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* ---------- Quote Box ---------- */}

            <div className="relative mt-6 rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] p-7">
              <span className="absolute right-6 top-5 text-5xl text-[var(--accent)]/30">
                <QuoteIcon />
              </span>

              <p
                className={`${serif} max-w-xl text-xl italic leading-relaxed text-emerald-50`}
              >
                “{about.quote}”
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className={`${serif} text-2xl italic text-[var(--accent)]`}>
                    {about.quoteAuthor}
                  </p>

                  <p
                    className={`${mono} mt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--soft)]`}
                  >
                    {about.quoteRole}
                  </p>
                </div>

                <div className={`${mono} flex flex-wrap gap-3 text-[10px] font-bold`}>
                  <span className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 uppercase text-emerald-300">
                    <CheckIcon />
                    {about.wordpressBadge}
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    {about.githubBadge}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
