
"use client";

import { useSyncExternalStore } from "react";
import {
  Plus,
  Trash2,
  Save,
  X,
} from "lucide-react";
import { toast } from "react-toastify";

type IconName =
  | "CodeIcon"
  | "WindowIcon"
  | "MonitorIcon"
  | "CartIcon"
  | "WrenchIcon"
  | "DatabaseIcon";

type Service = {
  id: string;
  title: string;
  desc: string;
  icon: IconName;
  color: string;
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

const DEFAULT_DATA: ServicesData = {
  sectionLabel: "Services",
  heading: "How I can help",
  description: "Solutions shaped around your goals.",
  services: [
    {
      id: "1",
      icon: "CodeIcon",
      color: "#84cc16",
      title: "Website development",
      desc: "Modern, responsive websites for businesses, individuals and personal brands.",
      points: [
        "Responsive design",
        "Modern UI",
        "Performance focused",
      ],
    },
    {
      id: "2",
      icon: "WindowIcon",
      color: "#34d399",
      title: "Web application",
      desc: "Interactive, scalable web apps designed to solve real-world problems.",
      points: [
        "Interactive interface",
        "Dynamic features",
        "Scalable structure",
      ],
    },
    {
      id: "3",
      icon: "MonitorIcon",
      color: "#2dd4bf",
      title: "Landing page development",
      desc: "Clean, focused pages that present your product or service clearly.",
      points: [
        "Responsive layout",
        "Modern design",
        "Conversion focused",
      ],
    },
    {
      id: "4",
      icon: "CartIcon",
      color: "#4ade80",
      title: "E-commerce development",
      desc: "Online stores with product management and smooth shopping experiences.",
      points: [
        "Product management",
        "Cart and checkout",
        "Order handling",
      ],
    },
    {
      id: "5",
      icon: "WrenchIcon",
      color: "#bef264",
      title: "Website maintenance",
      desc: "Keeping existing websites updated, secure and running smoothly.",
      points: [
        "Bug fixing",
        "Updates",
        "Improvements",
      ],
    },
    {
      id: "6",
      icon: "DatabaseIcon",
      color: "#6ee7b7",
      title: "API and backend development",
      desc: "Backend systems and APIs that connect your app to reliable data.",
      points: [
        "REST API",
        "Authentication",
        "Database design",
      ],
    },
  ],
};

const ICON_OPTIONS: { label: string; value: IconName }[] = [
  { label: "Code Icon", value: "CodeIcon" },
  { label: "Window Icon", value: "WindowIcon" },
  { label: "Monitor Icon", value: "MonitorIcon" },
  { label: "Cart Icon", value: "CartIcon" },
  { label: "Wrench Icon", value: "WrenchIcon" },
  { label: "Database Icon", value: "DatabaseIcon" },
];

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

function getData(savedData: string | null): ServicesData {
  if (!savedData) return DEFAULT_DATA;

  try {
    const parsed = JSON.parse(savedData);

    return {
      ...DEFAULT_DATA,
      ...parsed,
      services: Array.isArray(parsed.services)
        ? parsed.services.map(
            (service: Partial<Service>, index: number) => {
              const defaultService =
                DEFAULT_DATA.services[index] ??
                DEFAULT_DATA.services[0];

              return {
                ...defaultService,
                ...service,
                id: String(service.id ?? crypto.randomUUID()),
                points: Array.isArray(service.points)
                  ? service.points
                  : [],
              };
            }
          )
        : DEFAULT_DATA.services,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none transition focus:border-[#84cc16]";

const labelClass =
  "mb-2 block text-xs font-medium text-emerald-100/60";

export default function Services() {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const data = getData(savedData);

  function saveData(updatedData: ServicesData) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedData)
    );

    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  function updateSettings(
    field: keyof Omit<ServicesData, "services">,
    value: string
  ) {
    saveData({
      ...data,
      [field]: value,
    });
  }

  function updateService<K extends keyof Service>(
    index: number,
    field: K,
    value: Service[K]
  ) {
    const updatedServices = [...data.services];

    updatedServices[index] = {
      ...updatedServices[index],
      [field]: value,
    };

    saveData({
      ...data,
      services: updatedServices,
    });
  }

  // ADD SERVICE
  function addService() {
    const newService: Service = {
      id: crypto.randomUUID(),
      title: "",
      desc: "",
      icon: "CodeIcon",
      color: "#84cc16",
      points: [],
    };

    try {
      saveData({
        ...data,
        services: [...data.services, newService],
      });

      toast.success("New service added successfully!");
    } catch {
      toast.error("Failed to add service.");
    }
  }

  // DELETE SERVICE
  function deleteService(id: string) {
    try {
      saveData({
        ...data,
        services: data.services.filter(
          (service) => service.id !== id
        ),
      });

      toast.success("Service deleted successfully!");
    } catch {
      toast.error("Failed to delete service.");
    }
  }

  // ADD POINT
  function addPoint(index: number) {
    const updatedServices = [...data.services];

    updatedServices[index] = {
      ...updatedServices[index],
      points: [...updatedServices[index].points, ""],
    };

    saveData({
      ...data,
      services: updatedServices,
    });

    toast.success("New point added!");
  }

  // UPDATE POINT
  function updatePoint(
    serviceIndex: number,
    pointIndex: number,
    value: string
  ) {
    const updatedServices = [...data.services];

    const updatedPoints = [
      ...updatedServices[serviceIndex].points,
    ];

    updatedPoints[pointIndex] = value;

    updatedServices[serviceIndex] = {
      ...updatedServices[serviceIndex],
      points: updatedPoints,
    };

    saveData({
      ...data,
      services: updatedServices,
    });
  }

  // DELETE POINT
  function deletePoint(
    serviceIndex: number,
    pointIndex: number
  ) {
    const updatedServices = [...data.services];

    updatedServices[serviceIndex] = {
      ...updatedServices[serviceIndex],
      points: updatedServices[serviceIndex].points.filter(
        (_, i) => i !== pointIndex
      ),
    };

    saveData({
      ...data,
      services: updatedServices,
    });

    toast.success("Point removed successfully!");
  }

  // SAVE SERVICES
  function saveServices() {
    try {
      saveData(data);
      toast.success("Services saved successfully!");
    } catch {
      toast.error("Failed to save services.");
    }
  }

  return (
    <div className="space-y-8 text-white">

      {/* PAGE HEADER */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Portfolio Content
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Services Settings
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Manage your Services section and service information.
        </p>
      </div>

      {/* SECTION SETTINGS */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="font-bold text-emerald-50">
          Section Settings
        </h3>

        <div>
          <label className={labelClass}>Section Label</label>
          <input
            value={data.sectionLabel}
            onChange={(e) =>
              updateSettings("sectionLabel", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Section Heading</label>
          <input
            value={data.heading}
            onChange={(e) =>
              updateSettings("heading", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Section Description
          </label>
          <textarea
            rows={3}
            value={data.description}
            onChange={(e) =>
              updateSettings("description", e.target.value)
            }
            className={inputClass}
          />
        </div>
      </div>

      {/* SERVICES */}
      <div className="rounded-xl border border-white/10 bg-[#0d1714] p-6">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-emerald-50">
              Your Services
            </h3>
            <p className="mt-1 text-xs text-emerald-100/40">
              Total Services: {data.services.length}
            </p>
          </div>

          <button
            type="button"
            onClick={addService}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-2.5 text-xs font-bold uppercase text-black transition hover:brightness-110"
          >
            <Plus size={16} />
            Add Service
          </button>
        </div>

        <div className="space-y-6">

          {data.services.map((service, index) => (
            <div
              key={service.id}
              className="space-y-5 rounded-xl border border-white/10 p-5"
            >

              {/* SERVICE HEADER */}
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#84cc16]">
                  Service {index + 1}
                </h4>

                <button
                  type="button"
                  onClick={() => deleteService(service.id)}
                  className="rounded-lg border border-red-500/20 p-2 text-red-400 transition hover:bg-red-500/10"
                  aria-label="Delete service"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* TITLE */}
              <div>
                <label className={labelClass}>
                  Service Title
                </label>
                <input
                  value={service.title}
                  onChange={(e) =>
                    updateService(index, "title", e.target.value)
                  }
                  className={inputClass}
                  placeholder="Service Name"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className={labelClass}>
                  Service Description
                </label>
                <textarea
                  rows={3}
                  value={service.desc}
                  onChange={(e) =>
                    updateService(index, "desc", e.target.value)
                  }
                  className={inputClass}
                  placeholder="Service Description"
                />
              </div>

              {/* ICON SELECT */}
              <div>
                <label className={labelClass}>
                  Select Service Icon
                </label>

                <select
                  value={service.icon}
                  onChange={(e) =>
                    updateService(
                      index,
                      "icon",
                      e.target.value as IconName
                    )
                  }
                  className={inputClass}
                >
                  {ICON_OPTIONS.map((icon) => (
                    <option
                      key={icon.value}
                      value={icon.value}
                    >
                      {icon.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* POINTS */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="text-xs font-medium text-emerald-100/60">
                    Service Points
                  </label>

                  <button
                    type="button"
                    onClick={() => addPoint(index)}
                    className="flex items-center gap-2 rounded-lg border border-[#84cc16]/30 px-3 py-2 text-xs font-bold text-[#84cc16] transition hover:bg-[#84cc16]/10"
                  >
                    <Plus size={15} />
                    Add Point
                  </button>
                </div>

                {service.points.map((point, pointIndex) => (
                  <div
                    key={pointIndex}
                    className="flex items-center gap-2"
                  >
                    <input
                      value={point}
                      onChange={(e) =>
                        updatePoint(
                          index,
                          pointIndex,
                          e.target.value
                        )
                      }
                      className={inputClass}
                      placeholder="Write a service point..."
                    />

                    <button
                      type="button"
                      onClick={() =>
                        deletePoint(index, pointIndex)
                      }
                      className="shrink-0 rounded-lg border border-red-500/20 p-3 text-red-400 transition hover:bg-red-500/10"
                      aria-label="Delete point"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}

                {service.points.length === 0 && (
                  <p className="rounded-lg border border-dashed border-white/10 py-4 text-center text-xs text-emerald-100/30">
                    No points added yet.
                  </p>
                )}
              </div>

            </div>
          ))}

          {data.services.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/10 py-12 text-center text-sm text-emerald-100/40">
              No services added yet.
            </div>
          )}

        </div>

        {/* SAVE */}
        <div className="mt-6 flex justify-end border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={saveServices}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110"
          >
            <Save size={16} />
            Save Services
          </button>
        </div>

      </div>
    </div>
  );
}
