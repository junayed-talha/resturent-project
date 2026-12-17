
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useSyncExternalStore } from "react";

const DEFAULT_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const DEFAULT_DATA = {
  name: "Md. Junayed Talha",
  logo: "/talha.png",
  links: DEFAULT_LINKS,
};

const STORAGE_KEY = "portfolio-navbar";
const LOGO_KEY = "portfolio-navbar-image";
const NAME_KEY = "portfolio-navbar-name";

// Local Storage থেকে তথ্য পড়বে
function getNavbarData() {
  try {
    const linksData = localStorage.getItem(STORAGE_KEY);
    const logo = localStorage.getItem(LOGO_KEY);
    const name = localStorage.getItem(NAME_KEY);

    let links = DEFAULT_LINKS;

    if (linksData) {
      const parsedLinks = JSON.parse(linksData);

      if (
        Array.isArray(parsedLinks) &&
        parsedLinks.every(
          (item) =>
            item &&
            typeof item.label === "string" &&
            typeof item.href === "string"
        )
      ) {
        links = parsedLinks;
      }
    }

    return JSON.stringify({
      name: name || DEFAULT_DATA.name,
      logo: logo || DEFAULT_DATA.logo,
      links,
    });
  } catch {
    return JSON.stringify(DEFAULT_DATA);
  }
}

// Server ও Browser-এর জন্য Default Data
const getServerData = () => JSON.stringify(DEFAULT_DATA);

// Local Storage পরিবর্তন হলে Update হবে
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
  };
}

export default function Navbar() {
  const pathname = usePathname();

  const savedData = useSyncExternalStore(
    subscribe,
    getNavbarData,
    getServerData
  );

  const navbarData = JSON.parse(savedData);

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
              src={navbarData.logo}
              alt={navbarData.name}
              className="h-10 w-10 rounded-full border-2 border-[#a3e635] object-cover"
            />

            <div className="leading-tight">
              <p className="text-sm font-bold text-white">
                {navbarData.name}
              </p>

              <p className="font-mono text-[10px] font-semibold tracking-wider text-[#a3e635]">
                FULL STACK WEB DEVELOPER
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navbarData.links.map(
              (item: { label: string; href: string }) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#253a1a] text-[#79b419]"
                        : "text-lime-300/90 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }
            )}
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
