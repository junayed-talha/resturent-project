
"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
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

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative top-0 min-h-screen overflow-hidden text-white"
      style={{
        backgroundColor: "#060b0a",
        "--accent": "#84cc16",
        "--soft": "#86efac",
      } as CSSProperties}
    >
      {/* Background Watermark */}
      <h1 className="pointer-events-none absolute inset-0 z-0 flex h-full w-full select-none items-center justify-center whitespace-nowrap font-anton text-[14vw] leading-none text-[var(--accent)] opacity-20 [transform:scaleX(1.7)_scaleY(1.7)]">
        PORTFOLIO
      </h1>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1280px] flex-col px-6 py-6">

        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] font-bold uppercase tracking-[0.15em]">
          <div className="flex items-center gap-2 text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            CUSTOM WEB & DASHBOARD DEVELOPER
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              CLEAN CODE • SCALABLE UI
            </span>

            <span className="text-[var(--soft)]">
              ✦ READY TO BUILD
            </span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.2fr_auto_1fr]">

          {/* Left Content */}
          <div>
            <p className="font-serif text-4xl italic text-[var(--accent)]">
              Hello, I&apos;m
            </p>

            <h2 className="font-anton text-7xl uppercase leading-[0.95] text-emerald-50 sm:text-8xl">
              JUNAYED
              <br />
              <span className="text-[var(--accent)]">TALHA</span>
            </h2>

            <p className="mt-8 font-mono text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              FULL-STACK WEB DEVELOPER
            </p>

            <p className="mt-4 max-w-md font-sans leading-relaxed text-[var(--soft)]">
              Hi, I&apos;m Junayed Talha. Building fast, responsive and production-ready web apps with React, TypeScript and Tailwind CSS, with clean code and pixel-perfect design.
            </p>

            <p className="mt-6 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider">
              <HiOutlineMapPin size={17} className="text-[var(--accent)]" />
              MYMENSINGH SADAR, MYMENSINGH, BANGLADESH
            </p>

            {/* Main Button */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#projects">
                <Button className="h-auto w-57 justify-between rounded-xl bg-[var(--accent)] px-5 py-4 text-sm font-semibold uppercase text-black transition hover:bg-lime-400">
                  Responsive Websites
                  <HiOutlineArrowUpRight size={19} />
                </Button>
              </Link>
            </div>

            {/* Resume Buttons */}
            <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
              <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="outline" className="rounded-full border-white/10 bg-white/5 font-bold text-white hover:bg-white/10 hover:text-white">
                  <HiOutlineDocumentText size={15} />
                  View Resume
                </Button>
              </Link>

              <Link href="/cv.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="outline" className="rounded-full border-white/10 bg-white/5 font-bold text-white hover:bg-white/10 hover:text-white">
                  <HiOutlineDocumentText size={15} />
                  View CV
                </Button>
              </Link>

              <Link href="/resume.pdf" download>
                <Button size="sm" variant="outline" className="rounded-full border-emerald-500/40 bg-emerald-500/10 font-bold text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-300">
                  <HiOutlineArrowDownTray size={15} />
                  Resume PDF
                </Button>
              </Link>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="https://github.com/junayed-talha" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <FaGithub size={19} />
              </Link>

              <Link href="https://wa.me/8801929110662" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <FaWhatsapp size={19} />
              </Link>

              <Link href="https://linkedin.com/in/junayed-talha" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <FaLinkedin size={19} />
              </Link>

              <Link href="https://facebook.com/junayed.talha" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <FaFacebook size={19} />
              </Link>

              <Link href="https://instagram.com/junayed.talha" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <FaInstagram size={19} />
              </Link>

              <Link href="https://threads.net/@junayed.talha" target="_blank" rel="noopener noreferrer" aria-label="Threads" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <SiThreads size={19} />
              </Link>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex flex-col items-center">
            <div className="relative h-[460px] w-[340px] overflow-hidden rounded-[2rem] border border-[var(--accent)]/30 bg-black/30">
              <img
                src="/talha.png"
                alt="Md. Junayed Talha"
                className="h-full w-full object-cover object-top"
              />

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/80 px-4 py-3 backdrop-blur">
                <span className="font-mono text-xs font-bold">
                  Md. Junayed Talha
                </span>

                <span className="rounded-md bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                  Developer
                </span>
              </div>
            </div>

            {/* View Counter */}
            <div className="mt-5 flex items-center gap-3 font-mono text-[10px] font-bold">
              <span className="tracking-widest text-emerald-300">VIEW:</span>
              <span className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-xs text-black">01</span>
              <span className="rounded-md bg-white/10 px-4 py-1.5 text-xs text-white">02</span>
            </div>
          </div>

          {/* Right Content */}
          <div className="text-left lg:text-right">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--soft)]">
              ✦ Statement
            </p>

            <p className="ml-auto mt-3 max-w-xs text-[var(--soft)]">
              Turning complex business requirements into powerful, high-converting digital applications.
            </p>

            {/* Statistics */}
            <div className="mt-8">
              <div className="py-4">
                <div className="font-anton text-7xl leading-none text-[var(--accent)]">2026</div>
                <div className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-50">
                  STARTED IN <span className="text-emerald-400">•</span>
                </div>
              </div>

              <div className="border-t border-[var(--accent)]/20 py-4">
                <div className="font-anton text-7xl leading-none text-[var(--accent)]">1.0Y</div>
                <div className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-50">
                  YEARS EXP <span className="text-emerald-400">•</span>
                </div>
              </div>

              <div className="border-t border-[var(--accent)]/20 py-4">
                <div className="font-anton text-7xl leading-none text-[var(--accent)]">04+</div>
                <div className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-50">
                  PROJECTS
                </div>
              </div>

              <div className="border-t border-[var(--accent)]/20 py-4">
                <div className="font-anton text-7xl leading-none text-[var(--accent)]">0+</div>
                <div className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-50">
                  CLIENTS
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="flex items-center justify-end gap-2 pb-2 font-mono text-xs font-bold uppercase tracking-widest text-emerald-300">
          Scroll to explore
          <HiOutlineArrowDown size={17} />
        </div>
      </div>
    </section>
  );
}
