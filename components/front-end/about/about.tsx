
"use client";

import {
  BackendCard,
  FrontendCard,
  SparkIcon,
  WordpressCard,
} from "@/components/icon/icon";

import { CheckIcon, MonitorIcon, QuoteIcon } from "lucide-react";
import { HiOutlineMapPin } from "react-icons/hi2";

const About = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#060b0a] px-6 py-8 text-white"
      style={{
        "--accent": "#84cc16",
        "--soft": "#86efac",
      } as React.CSSProperties}
    >
      <div className="mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="border-b border-white/10 pb-5">
          <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Developer Biography
          </p>

          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="mb-3 font-anton text-3xl [transform:scaleX(0.2)] [transform:scaleY(1.3)] uppercase leading-none text-emerald-50 sm:text-7xl">
              About Junayed Talha
            </h2>

            <div className="flex flex-wrap items-center gap-5 pb-2 font-mono text-xs font-bold text-[var(--soft)]">
              <span className="flex items-center gap-2">
                <HiOutlineMapPin />
                Mymensingh Sadar, Mymensingh, Bangladesh
              </span>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[430px_1fr]">

          {/* Left Profile */}
          <div>
            <div className="relative h-[620px] overflow-hidden rounded-[2rem] border border-[var(--accent)]/40 bg-[#0d1714]">
              <img
                src="/talha.png"
                alt="Junayed Talha"
                className="h-full w-full object-cover object-top"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/80 px-5 py-4 backdrop-blur">
                <div>
                  <p className="font-inter text-lg font-semibold">
                    Junayed Talha
                  </p>

                  <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-[var(--soft)]">
                    <HiOutlineMapPin />
                    Mymensingh, BD
                  </p>
                </div>

                <span className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available
                </span>
              </div>
            </div>

            {/* Dev Lab Card */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] px-5 py-4">
              <p className="flex items-center gap-3 font-mono text-xs text-[var(--soft)]">
                <MonitorIcon />
                Dev Lab: React, Next.js, TypeScript and Tailwind workflow
              </p>

              <span className="shrink-0 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase text-emerald-300">
                Daily Practice
              </span>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <p className="flex gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent)]">
              <SparkIcon />
              Modern Web Development
            </p>

            <h3 className="mt-4 mb-3 font-anton text-2xl [transform:scaleX(1)_scaleY(1)] uppercase leading-[1.05] text-emerald-50 sm:text-6xl">
              Building Digital Experiences
            </h3>

            {/* Descriptions */}
            <div className="mt-7 max-w-2xl space-y-4 font-inter text-[17px] leading-relaxed text-[var(--soft)]">
              <p>
                I&apos;m Junayed Talha, a Full-Stack Web Developer focused on building modern, responsive, and user-friendly web applications.
              </p>

              <p>
                I work with modern web technologies, including React, Next.js, TypeScript, and Tailwind CSS. I also work with WordPress to create functional and visually engaging websites.
              </p>

              <p>
                I enjoy turning ideas into practical digital solutions, with a focus on clean code, thoughtful design, and smooth user experiences.
              </p>
            </div>

            {/* Skill Cards */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">

              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-xl text-[var(--accent)]">
                  {FrontendCard.icon}
                </div>

                <h4 className="mt-4 font-mono text-xs font-bold uppercase tracking-wider">
                  Frontend Development
                </h4>

                <p className="mt-2 font-inter text-xs leading-relaxed text-[var(--soft)]">
                  Building responsive and modern user interfaces.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-xl text-[var(--accent)]">
                  {BackendCard.icon}
                </div>

                <h4 className="mt-4 font-mono text-xs font-bold uppercase tracking-wider">
                  Backend Development
                </h4>

                <p className="mt-2 font-inter text-xs leading-relaxed text-[var(--soft)]">
                  Creating functional applications and backend systems.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-xl text-[var(--accent)]">
                  {WordpressCard.icon}
                </div>

                <h4 className="mt-4 font-mono text-xs font-bold uppercase tracking-wider">
                  WordPress Development
                </h4>

                <p className="mt-2 font-inter text-xs leading-relaxed text-[var(--soft)]">
                  Creating functional and visually engaging websites.
                </p>
              </div>

            </div>

            {/* Quote Box */}
            <div className="relative mt-6 rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] p-7">
              <span className="absolute right-6 top-5 text-5xl text-[var(--accent)]/30">
                <QuoteIcon />
              </span>

              <p className="max-w-xl font-serif text-xl italic leading-relaxed text-emerald-50">
                “Good Responsive Websites is built with clean code, thoughtful design and real care for the people who use it.”
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="font-serif text-2xl italic text-[var(--accent)]">
                    Md. Junayed Talha
                  </p>

                  <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--soft)]">
                    Full-Stack Web Developer · Mymensingh, BD
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 font-mono text-[10px] font-bold">
                  <span className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 uppercase text-emerald-300">
                    <CheckIcon />
                    WordPress Developer
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    GitHub ↗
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
