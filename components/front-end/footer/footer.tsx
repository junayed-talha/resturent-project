
"use client";

import Link from "next/link";

import {
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";

import { FaThreads } from "react-icons/fa6";
import { RiWhatsappLine } from "react-icons/ri";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#0a110f] px-6 pt-16 text-white"
      style={{
        "--accent": "#84cc16",
        "--soft": "#86efac",
      } as React.CSSProperties}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');
      `}</style>

      <div className="mx-auto max-w-[1280px]">

        {/* TOP SECTION */}
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.6fr_1fr]">

          {/* BRAND INFORMATION */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/talha.png"
                alt="Md. Junayed Talha"
                className="h-11 w-11 rounded-full border-2 border-[#a3e635] object-cover"
              />

              <h3 className="font-['Anton'] text-3xl uppercase text-emerald-50">
                Md. Junayed Talha
              </h3>
            </div>

            <p className="mt-5 max-w-md font-['Inter'] text-lg leading-relaxed text-[var(--soft)]">
              Building modern, responsive and user-friendly web applications from Mymensingh, Bangladesh.
            </p>

            <p className="mt-5 flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-bold text-emerald-50">
              <MapPin className="text-[var(--accent)]" size={18} />
              Mymensingh, Bangladesh
            </p>
          </div>

          {/* DIRECT REACH */}
          <div>
            <h4 className="font-['JetBrains_Mono'] text-xs font-bold uppercase tracking-[0.2em] text-emerald-50">
              Direct Reach
            </h4>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="mailto:junayedtalha@gmail.com"
                  className="flex items-center gap-3 font-['JetBrains_Mono'] text-xs text-[var(--soft)] transition-colors hover:text-[var(--accent)]"
                >
                  <Mail size={18} className="text-[var(--accent)]" />
                  junayedtalha@gmail.com
                </Link>
              </li>

              <li>
                <Link
                  href="https://wa.me/8801929110662"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-['JetBrains_Mono'] text-xs text-[var(--soft)] transition-colors hover:text-[var(--accent)]"
                >
                  <RiWhatsappLine size={18} className="text-[var(--accent)]" />
                  WhatsApp
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 py-8">

          <p className="font-['JetBrains_Mono'] text-xs text-[var(--soft)]">
            © 2026 Md. Junayed Talha. All rights reserved.
          </p>

          {/* SOCIAL LINKS */}
          <div className="flex items-center gap-3">

            <a
              href="https://github.com/junayed-talha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/junayed-talha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://facebook.com/junayed.talha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FaFacebook />
            </a>

            <a
              href="https://instagram.com/junayed.talha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FaInstagram />
            </a>

            <a
              href="https://threads.net/@junayed.talha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Threads"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FaThreads />
            </a>

            <a
              href="https://wa.me/8801929110662"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <RiWhatsappLine />
            </a>

            {/* BACK TO TOP */}
            <Link
              href="/#top"
              aria-label="Back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-lg text-black transition hover:brightness-110"
            >
              <ArrowUp />
            </Link>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
