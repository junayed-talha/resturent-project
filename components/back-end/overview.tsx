
import Link from "next/link";
import {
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
  ArrowUpRight,
  Activity,
  Settings,
} from "lucide-react";

const sections = [
  { name: "Theme", description: "Manage website colors and styles", href: "/back-end/theme", icon: Palette },
  { name: "Navbar", description: "Manage navigation links", href: "/back-end/navbar", icon: Menu },
  { name: "Hero", description: "Manage homepage hero section", href: "/back-end/hero", icon: House },
  { name: "About", description: "Manage your about information", href: "/back-end/about", icon: User },
  { name: "Skills", description: "Manage your skills", href: "/back-end/skills", icon: Zap },
  { name: "Projects", description: "Manage your projects", href: "/back-end/projects", icon: FolderKanban },
  { name: "Services", description: "Manage your services", href: "/back-end/services", icon: BriefcaseBusiness },
  { name: "Contact", description: "Manage contact information", href: "/back-end/contact", icon: Mail },
  { name: "Footer", description: "Manage website footer", href: "/back-end/footer", icon: PanelBottom },
  { name: "Socials", description: "Manage social media links", href: "/back-end/socials", icon: Share2 },
];

const statistics = [
  { name: "Projects", value: 2, icon: FolderKanban },
  { name: "Skills", value: 6, icon: Zap },
  { name: "Services", value: 3, icon: BriefcaseBusiness },
  { name: "Nav Links", value: 6, icon: Menu },
];
export default function Overview() {
  return (
    <div className="space-y-8">

      {/* TITLE */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Dashboard Overview
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Welcome Back!
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Manage your portfolio website from one place.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="rounded-xl border border-white/10 bg-[#0d1714] p-4 transition hover:border-[#84cc16]/40"
            >
              <div className="flex items-center justify-between">
                <Icon size={18} className="text-[#84cc16]" />
                <Activity size={15} className="text-emerald-100/30" />
              </div>

              <h3 className="mt-3 font-['Anton'] text-4xl text-[#84cc16]">
                {item.value}
              </h3>

              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-emerald-100/60">
                {item.name}
              </p>
            </div>
          );
        })}
      </div>

      {/* DASHBOARD INFORMATION */}
      <div className="grid gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-white/10 bg-[#0d1714] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#84cc16]/10 p-3 text-[#84cc16]">
              <Settings size={20} />
            </div>

            <div>
              <h3 className="font-bold text-emerald-50">
                Website Sections
              </h3>
              <p className="text-xs text-emerald-100/40">
                Available management sections
              </p>
            </div>
          </div>

          <p className="mt-5 font-['Anton'] text-4xl text-[#84cc16]">
            {sections.length}
          </p>

          <p className="mt-1 text-xs text-emerald-100/50">
            Total sections available in your dashboard.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0d1714] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#84cc16]/10 p-3 text-[#84cc16]">
              <Activity size={20} />
            </div>

            <div>
              <h3 className="font-bold text-emerald-50">
                Dashboard Status
              </h3>
              <p className="text-xs text-emerald-100/40">
                Admin panel overview
              </p>
            </div>
          </div>

          <p className="mt-5 text-xl font-bold text-[#84cc16]">
            UI Ready
          </p>

          <p className="mt-1 text-xs text-emerald-100/50">
            Database connection and saving are not configured yet.
          </p>
        </div>

      </div>

      {/* SECTION CARDS */}
      <div>
        <div className="mb-5">
          <h3 className="font-['Anton'] text-2xl uppercase text-emerald-50">
            Quick Access
          </h3>

          <p className="mt-1 text-sm text-emerald-100/40">
            Quickly manage your website sections.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <Link
                key={section.href}
                href={section.href}
                className="group rounded-xl border border-white/10 bg-[#0d1714] p-5 transition hover:border-[#84cc16]/50 hover:bg-[#101e19]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-lg bg-[#84cc16]/10 p-3 text-[#84cc16]">
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-emerald-100/30 transition group-hover:text-[#84cc16]"
                  />
                </div>

                <h3 className="text-base font-bold text-emerald-50">
                  {section.name}
                </h3>

                <p className="mt-2 text-sm text-emerald-100/40">
                  {section.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}
