
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 w-full px-3 sm:px-6">
      <div className="mx-auto max-w-[1380px] rounded-full border border-lime-400/15 bg-[#0a0f0a]/95 px-3 py-2 shadow-xl backdrop-blur-md">

        <div className="flex items-center justify-between gap-3">

          {/* Logo and Profile */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
          >
            <img
              src="/talha.png"
              alt="Md. Junayed Talha"
              className="h-10 w-10 rounded-full border-2 border-[#a3e635] object-cover"
            />

            <div className="leading-tight">
              <p className="text-sm font-bold text-white">
                Md. Junayed Talha
              </p>

              <p className="font-mono text-[10px] font-semibold tracking-wider text-[#a3e635]">
                FULL STACK WEB DEVELOPER
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-xs font-medium transition-colors text-lime-300/90 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="flex items-center gap-2">

            <Link
              href="https://github.com/junayed-talha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border bg-[#141a14] px-3.5 py-2 font-mono text-[11px] font-semibold transition border-lime-500/90 text-lime-500/90 hover:bg-lime-300/30"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-200" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-bold text-white transition bg-lime-500/90 hover:bg-lime-500/60"
            >
              LET&apos;S TALK
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-200" />
            </Link>

          </div>

        </div>
      </div>
    </header>
  );
}
