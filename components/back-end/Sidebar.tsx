"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Palette,
  Menu,
  House,
  User,
  Zap,
  FolderKanban,
  BriefcaseBusiness,
  Mail,
  PanelBottom,
  Share2,
} from "lucide-react";

const menuItems = [
  { name: "Overview", href: "/back-end", icon: LayoutDashboard },
  { name: "Theme", href: "/back-end/theme", icon: Palette },
  { name: "Navbar", href: "/back-end/navbar", icon: Menu },
  { name: "Hero", href: "/back-end/hero", icon: House },
  { name: "About", href: "/back-end/about", icon: User },
  { name: "Skills", href: "/back-end/skills", icon: Zap },
  { name: "Projects", href: "/back-end/projects", icon: FolderKanban },
  { name: "Services", href: "/back-end/services", icon: BriefcaseBusiness },
  { name: "Contact", href: "/back-end/contact", icon: Mail },
  { name: "Footer", href: "/back-end/footer", icon: PanelBottom },
  { name: "Socials", href: "/back-end/socials", icon: Share2 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full border-b border-white/10 bg-[#0d1714] p-4 lg:min-h-[calc(100vh-76px)] lg:w-64 lg:border-r lg:border-b-0">

      <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[3px] text-emerald-700">
        Main Menu
      </p>

      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-[#84cc16]/10 text-[#84cc16]"
                  : "text-emerald-100/60 hover:bg-white/5 hover:text-[#84cc16]"
              }`}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

    </aside>
  );
}