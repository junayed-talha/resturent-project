
"use client";

import React, { useEffect, useState } from "react";
import type { ReactNode, ElementType } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  MessageSquare,
  Send,
  Globe,
  Globe2,
  Briefcase,
  Code,
  ExternalLink,
  AtSign,
  Smartphone,
  GitBranch,
  Link as LinkIcon,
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
import { HiOutlineMapPin } from "react-icons/hi2";

import { reach, socials } from "./icon";

const STORAGE_KEY = "portfolio-footer";
const CHANGE_EVENT = "portfolio-footer-change";

/* রঙ বদলাতে শুধু এই দুটো লাইন */
const ACCENT = "#84cc16";
const SOFT = "#86efac";

const anton = "font-['Anton']";
const mono = "font-['JetBrains_Mono']";

type FooterItem = {
  id?: string;
  text?: string;
  name?: string;
  link: string;
  icon: string | ReactNode;
};

type FooterData = {
  brandName: string;
  description: string;
  location: string;
  locationIcon: string;
  logo: string;
  reachTitle: string;
  reach: FooterItem[];
  socials: FooterItem[];
  copyright: string;
  copyrightYear: string;
  showBackToTop: boolean;
  backToTopIcon: string;
};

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

const DEFAULT_DATA: FooterData = {
  brandName: "Md. Junayed Talha",

  description:
    "Building modern, responsive and user-friendly web applications from Mymensingh, Bangladesh.",

  location: "Mymensingh, Bangladesh",
  locationIcon: "MapPin",
  logo: "/talha.png",

  reachTitle: "Direct Reach",

  reach: reach as FooterItem[],
  socials: socials as FooterItem[],

  copyright: "All rights reserved.",
  copyrightYear: "2026",

  showBackToTop: true,
  backToTopIcon: "ArrowUp",
};

const Footer = () => {
  const [footer, setFooter] = useState<FooterData>(DEFAULT_DATA);

  // Admin Panel থেকে Footer data load করবে
  useEffect(() => {
    const loadFooterData = () => {
      try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
          setFooter(DEFAULT_DATA);
          return;
        }

        const parsedData = JSON.parse(savedData);

        setFooter({
          ...DEFAULT_DATA,
          ...parsedData,

          reach: Array.isArray(parsedData.reach)
            ? parsedData.reach
            : DEFAULT_DATA.reach,

          socials: Array.isArray(parsedData.socials)
            ? parsedData.socials
            : DEFAULT_DATA.socials,
        });
      } catch (error) {
        console.error("Footer data loading error:", error);
        setFooter(DEFAULT_DATA);
      }
    };

    loadFooterData();

    // একই ব্রাউজারে Admin Panel থেকে পরিবর্তন হলে
    window.addEventListener(CHANGE_EVENT, loadFooterData);

    // অন্য Browser Tab থেকে পরিবর্তন হলে
    window.addEventListener("storage", loadFooterData);

    return () => {
      window.removeEventListener(CHANGE_EVENT, loadFooterData);
      window.removeEventListener("storage", loadFooterData);
    };
  }, []);

  // Icon name অনুযায়ী icon দেখাবে
  const renderIcon = (icon: string | ReactNode, size = 18) => {
    if (React.isValidElement(icon)) {
      return icon;
    }

    if (typeof icon === "string") {
      const IconComponent = ICONS[icon];

      if (IconComponent) {
        return <IconComponent size={size} />;
      }
    }

    return <ExternalLink size={size} />;
  };

  // External link হলে নতুন Tab-এ খুলবে
  const isExternalLink = (url: string) =>
    url.startsWith("http://") || url.startsWith("https://");

  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#0a110f] px-6 pt-16 text-white"
      style={{
        ["--accent" as string]: ACCENT,
        ["--soft" as string]: SOFT,
      }}
    >
      {/* ফন্ট লোড */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');
      `}</style>

      <div className="mx-auto max-w-[1280px]">

        {/* ---------- উপরের অংশ ---------- */}
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.6fr_1fr]">

          {/* বাম: Brand Information */}
          <div>
            <div className="flex items-center gap-3">

              {footer.logo ? (
                <img
                  src={footer.logo}
                  alt={footer.brandName}
                  className="h-11 w-11 rounded-full border-2 border-[#a3e635] object-cover"
                />
              ) : (
                <span
                  className={`${anton} flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--accent)]/10 text-lg text-[var(--accent)]`}
                >
                  {footer.brandName?.charAt(0) || "J"}
                </span>
              )}

              <h3 className={`${anton} text-3xl uppercase text-emerald-50`}>
                {footer.brandName}
              </h3>
            </div>

            <p className="mt-5 max-w-md font-['Inter'] text-lg leading-relaxed text-[var(--soft)]">
              {footer.description}
            </p>

            {footer.location && (
              <p
                className={`${mono} mt-5 flex items-center gap-2 text-xs font-bold text-emerald-50`}
              >
                <span className="text-[var(--accent)]">
                  {footer.locationIcon === "MapPin" ? (
                    <HiOutlineMapPin />
                  ) : (
                    renderIcon(footer.locationIcon)
                  )}
                </span>

                {footer.location}
              </p>
            )}
          </div>

          {/* ডান: Direct Reach */}
          <div>
            <h4
              className={`${mono} text-xs font-bold uppercase tracking-[0.2em] text-emerald-50`}
            >
              {footer.reachTitle}
            </h4>

            <ul className="mt-5 space-y-3">
              {footer.reach.map((item, index) => (
                <li key={item.id || index}>
                  <a
                    href={item.link || "#"}
                    target={
                      isExternalLink(item.link || "")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      isExternalLink(item.link || "")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`${mono} flex cursor-pointer items-center gap-3 text-xs text-[var(--soft)] transition-colors hover:text-[var(--accent)]`}
                  >
                    <span className="text-base text-[var(--accent)]">
                      {renderIcon(item.icon)}
                    </span>

                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- নিচের বার ---------- */}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 py-8">

          <p className={`${mono} text-xs text-[var(--soft)]`}>
            © {footer.copyrightYear} {footer.brandName}.{" "}
            {footer.copyright}
          </p>

          <div className="flex items-center gap-3">

            {/* Social Links */}
            {footer.socials.map((social, index) => (
              <a
                key={social.id || index}
                href={social.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name || "Social link"}
                title={social.name || ""}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {renderIcon(social.icon)}
              </a>
            ))}

            {/* Back to Top */}
            {footer.showBackToTop && (
              <Link
                href="/#top"
                aria-label="Back to top"
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-lg text-black transition hover:brightness-110"
              >
                {renderIcon(footer.backToTopIcon || "ArrowUp")}
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
