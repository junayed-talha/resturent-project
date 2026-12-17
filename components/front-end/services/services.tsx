
"use client";

import { useSyncExternalStore } from "react";
import { services as defaultServices } from "./service-data";

import { CartIcon, WindowIcon } from "@/components/icon/icon";
import {
  CodeIcon,
  DatabaseIcon,
  MonitorIcon,
  WrenchIcon,
} from "lucide-react";

const ACCENT = "#84cc16";
const SOFT = "#86efac";

const anton = "font-['Anton']";
const mono = "font-['JetBrains_Mono']";

type IconName =
  | "CodeIcon"
  | "WindowIcon"
  | "MonitorIcon"
  | "CartIcon"
  | "WrenchIcon"
  | "DatabaseIcon";

type Service = {
  id: string;
  icon: IconName;
  color: string;
  title: string;
  desc: string;
  points: string[];
};

type ServicesData = {
  sectionLabel: string;
  heading: string;
  description: string;
  services: Service[];
};

const STORAGE_KEY = "portfolio-services";
const CHANGE_EVENT = "portfolio-services-change";

const ICON_KEYS: IconName[] = [
  "CodeIcon",
  "WindowIcon",
  "MonitorIcon",
  "CartIcon",
  "WrenchIcon",
  "DatabaseIcon",
];

// DEFAULT SERVICES
const DEFAULT_SERVICES: Service[] = defaultServices.map(
  (service, index) => ({
    id: String(index + 1),
    icon: ICON_KEYS[index] ?? "CodeIcon",
    color: service.color,
    title: service.title,
    desc: service.desc,
    points: service.points,
  })
);

const DEFAULT_DATA: ServicesData = {
  sectionLabel: "Services",
  heading: "How I can help",
  description: "Solutions shaped around your goals.",
  services: DEFAULT_SERVICES,
};

// LISTEN FOR CHANGES
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

// GET SERVICES DATA
function getData(savedData: string | null): ServicesData {
  if (!savedData) return DEFAULT_DATA;

  try {
    const parsed = JSON.parse(savedData);

    return {
      ...DEFAULT_DATA,
      ...parsed,
      services: Array.isArray(parsed.services)
        ? parsed.services.map(
            (service: Partial<Service>, index: number) => ({
              ...DEFAULT_SERVICES[index % DEFAULT_SERVICES.length],
              ...service,
              id: String(service.id ?? index + 1),
              points: Array.isArray(service.points)
                ? service.points
                : [],
            })
          )
        : DEFAULT_SERVICES,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

// ICON MAPPING
function getServiceIcon(icon: IconName) {
  const icons = {
    CodeIcon: <CodeIcon />,
    WindowIcon: <WindowIcon />,
    MonitorIcon: <MonitorIcon />,
    CartIcon: <CartIcon />,
    WrenchIcon: <WrenchIcon />,
    DatabaseIcon: <DatabaseIcon />,
  };

  return icons[icon] ?? <CodeIcon />;
}

const Services = () => {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const data = getData(savedData);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#060b0a] px-6 py-20 text-white"
      style={{
        ["--accent" as string]: ACCENT,
        ["--soft" as string]: SOFT,
      }}
    >
      {/* FONT */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');`}</style>

      {/* BACKGROUND GRID */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* BACKGROUND LIGHT */}
      <div className="pointer-events-none absolute -right-32 top-1/4 z-0 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1280px]">

        {/* HEADER */}
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-[var(--accent)]" />

          <p className={`${mono} text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)]`}>
            {data.sectionLabel}
          </p>
        </div>

        <h2 className={`${anton} mt-3 text-5xl leading-none text-emerald-50 sm:text-6xl`}>
          {data.heading}
        </h2>

        <p className="mt-4 font-['Inter'] text-lg text-[var(--soft)]/80">
          {data.description}
        </p>

        {/* SERVICE CARDS */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {data.services.map((service) => (
            <div
              key={service.id}
              className="group rounded-3xl border border-white/10 bg-[#0d1714] p-8 transition hover:-translate-y-1 hover:border-[var(--c)]/60"
              style={{
                ["--c" as string]: service.color,
              }}
            >

              {/* ICON */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--c)]/40 bg-[var(--c)]/10 text-2xl text-[var(--c)]">
                {getServiceIcon(service.icon)}
              </div>

              {/* TITLE */}
              <h3 className={`${anton} mt-7 text-2xl leading-tight text-emerald-50`}>
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-3 font-['Inter'] text-[16px] leading-relaxed text-[var(--soft)]/80">
                {service.desc}
              </p>

              {/* POINTS */}
              <ul className="mt-5 space-y-2.5 font-['Inter'] text-sm text-emerald-50/90">

                {service.points.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--c)]" />
                    {point}
                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
