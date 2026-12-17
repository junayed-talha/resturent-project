
"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, ElementType } from "react";
import Link from "next/link";

import { createClient } from "@/lib/supabase/client";

import { Button } from "@/components/ui/button";

import {
  HiOutlineArrowDown,
  HiOutlineArrowUpRight,
  HiOutlineDocumentText,
  HiOutlineMapPin,
  HiOutlineArrowDownTray,
} from "react-icons/hi2";

import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import { SiThreads } from "react-icons/si";

const DEFAULT_HERO = {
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

type HeroData = typeof DEFAULT_HERO;

const SOCIAL_ICONS: Record<string, ElementType> = {
  github: FaGithub,
  whatsapp: FaWhatsapp,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  instagram: FaInstagram,
  threads: SiThreads,
};

export default function Hero() {
  const [hero, setHero] = useState<HeroData>(DEFAULT_HERO);
  const [isLoaded, setIsLoaded] = useState(false);

  // Supabase Database থেকে Hero Data Load
  useEffect(() => {
    let isMounted = true;

    async function loadHero() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("site_content")
          .select("content")
          .eq("section", "hero")
          .maybeSingle();

        if (error) {
          throw error;
        }

        if (!isMounted) return;

        if (data?.content) {
          const parsed = data.content as Partial<HeroData>;

          setHero({
            ...DEFAULT_HERO,
            ...parsed,

            profileImage:
              typeof parsed.profileImage === "string"
                ? parsed.profileImage
                : DEFAULT_HERO.profileImage,

            socials: Array.isArray(parsed.socials)
              ? parsed.socials
              : DEFAULT_HERO.socials,

            stats: Array.isArray(parsed.stats)
              ? parsed.stats
              : DEFAULT_HERO.stats,
          });
        } else {
          setHero(DEFAULT_HERO);
        }
      } catch (error) {
        console.error("Hero data could not be loaded:", error);
      } finally {
        if (isMounted) {
          setIsLoaded(true);
        }
      }
    }

    loadHero();

    return () => {
      isMounted = false;
    };
  }, []);

  const anton = "font-anton";
  const mono = "font-mono";
  const serif = "font-serif";

  if (!isLoaded) {
    return (
      <section
        className="min-h-screen bg-[#060b0a]"
        aria-label="Loading Hero"
      />
    );
  }

  return (
    <section
      id="hero"
      className="relative top-0 min-h-screen overflow-hidden text-white"
      style={
        {
          backgroundColor: hero.background,
          "--accent": hero.accent,
          "--soft": hero.soft,
        } as CSSProperties
      }
    >
      {/* Background Watermark */}
      <h1
        className={`${anton} pointer-events-none absolute inset-0 z-0 flex h-full w-full select-none items-center justify-center whitespace-nowrap text-[14vw] leading-none text-[var(--accent)] opacity-20 [transform:scaleX(1.7)_scaleY(1.7)]`}
      >
        {hero.watermark}
      </h1>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1280px] flex-col px-6 py-6">

        {/* Top Bar */}
        <div
          className={`${mono} flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 text-[11px] font-bold uppercase tracking-[0.15em]`}
        >
          <div className="flex items-center gap-2 text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {hero.topLabel}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {hero.badgeText}
            </span>

            <span className="text-[var(--soft)]">
              {hero.readyText}
            </span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.2fr_auto_1fr]">

          {/* Left Content */}
          <div>
            <p className={`${serif} text-4xl italic text-[var(--accent)]`}>
              {hero.greeting}
            </p>

            <h2
              className={`${anton} text-7xl uppercase leading-[0.95] text-emerald-50 sm:text-8xl`}
            >
              {hero.firstName}
              <br />
              <span className="text-[var(--accent)]">
                {hero.lastName}
              </span>
            </h2>

            <p
              className={`${mono} mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]`}
            >
              {hero.developerTitle}
            </p>

            <p className="mt-4 max-w-md font-sans leading-relaxed text-[var(--soft)]">
              {hero.description}
            </p>

            <p
              className={`${mono} mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider`}
            >
              <HiOutlineMapPin
                size={17}
                className="text-[var(--accent)]"
              />
              {hero.location}
            </p>

            {/* Main Button */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={hero.mainButtonLink || "#projects"}>
                <Button className="h-auto w-57 justify-between rounded-xl bg-[var(--accent)] px-5 py-4 text-sm font-semibold uppercase text-black transition hover:bg-lime-400">
                  {hero.mainButtonText}
                  <HiOutlineArrowUpRight size={19} />
                </Button>
              </Link>
            </div>

            {/* Resume Buttons */}
            <div className={`${mono} mt-5 flex flex-wrap gap-2 text-xs`}>

              <Link
                href={hero.resumeLink || "/resume.pdf"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full border-white/10 bg-white/5 font-bold text-white hover:bg-white/10 hover:text-white"
                >
                  <HiOutlineDocumentText size={15} />
                  {hero.resumeText}
                </Button>
              </Link>

              <Link
                href={hero.cvLink || "/cv.pdf"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full border-white/10 bg-white/5 font-bold text-white hover:bg-white/10 hover:text-white"
                >
                  <HiOutlineDocumentText size={15} />
                  {hero.cvText}
                </Button>
              </Link>

              <Link
                href={hero.downloadLink || "/resume.pdf"}
                download
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full border-emerald-500/40 bg-emerald-500/10 font-bold text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-300"
                >
                  <HiOutlineArrowDownTray size={15} />
                  {hero.downloadText}
                </Button>
              </Link>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {hero.socials.map((social, index) => {
                const Icon =
                  SOCIAL_ICONS[social.label.toLowerCase()] ||
                  HiOutlineArrowUpRight;

                return (
                  <Link
                    key={`${social.label}-${index}`}
                    href={social.href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Icon size={19} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex flex-col items-center">
            <div className="relative h-[460px] w-[340px] overflow-hidden rounded-[2rem] border border-[var(--accent)]/30 bg-black/30">

              {hero.profileImage ? (
                <img
                  src={hero.profileImage}
                  alt={hero.profileName || "Profile Image"}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-emerald-300">
                  No Profile Image
                </div>
              )}

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/80 px-4 py-3 backdrop-blur">
                <span className={`${mono} text-xs font-bold`}>
                  {hero.profileName}
                </span>

                <span
                  className={`${mono} rounded-md bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold uppercase text-black`}
                >
                  {hero.profileBadge}
                </span>
              </div>
            </div>

            {/* View Counter */}
            <div
              className={`${mono} mt-5 flex items-center gap-3 text-[10px] font-bold`}
            >
              <span className="tracking-widest text-emerald-300">
                {hero.viewLabel}
              </span>

              <span className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-xs text-black">
                {hero.viewOne}
              </span>

              <span className="rounded-md bg-white/10 px-4 py-1.5 text-xs text-white">
                {hero.viewTwo}
              </span>
            </div>
          </div>

          {/* Right Content */}
          <div className="text-left lg:text-right">
            <p
              className={`${mono} text-xs font-bold uppercase tracking-[0.2em] text-[var(--soft)]`}
            >
              {hero.statementTitle}
            </p>

            <p className="ml-auto mt-3 max-w-xs text-[var(--soft)]">
              {hero.statementDescription}
            </p>

            {/* Statistics */}
            <div className="mt-8">
              {hero.stats.map((stat, index) => (
                <div
                  key={`${stat.label}-${index}`}
                  className={`py-4 ${
                    index !== 0
                      ? "border-t border-[var(--accent)]/20"
                      : ""
                  }`}
                >
                  <div
                    className={`${anton} text-7xl leading-none text-[var(--accent)]`}
                  >
                    {stat.value}
                  </div>

                  <div
                    className={`${mono} mt-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-50`}
                  >
                    {stat.label}{" "}
                    {index < 2 && (
                      <span className="text-emerald-400">•</span>
                    )}
                  </div>

                  {stat.sub && (
                    <div className={`${mono} mt-1 text-xs text-emerald-400`}>
                      {stat.sub}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div
          className={`${mono} flex items-center justify-end gap-2 pb-2 text-xs font-bold uppercase tracking-widest text-emerald-300`}
        >
          {hero.bottomText}
          <HiOutlineArrowDown size={17} />
        </div>
      </div>
    </section>
  );
}
