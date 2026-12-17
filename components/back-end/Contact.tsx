
"use client";

import { useSyncExternalStore } from "react";
import {
  Save,
  Plus,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Link as LinkIcon,
} from "lucide-react";
import { toast } from "react-toastify";

const STORAGE_KEY = "portfolio-contact";
const CHANGE_EVENT = "portfolio-contact-change";

type ContactItem = {
  id: string;
  label: string;
  value: string;
  link: string;
};

type NetworkItem = {
  id: string;
  name: string;
  link: string;
};

type ContactData = {
  sectionLabel: string;
  title: string;
  description: string;
  formTitle: string;
  formDescription: string;
  buttonText: string;
  availability: string;
  contacts: ContactItem[];
  networks: NetworkItem[];
};

const DEFAULT_DATA: ContactData = {
  sectionLabel: "Start a project",
  title: "Let's work Together",
  description:
    "Have a modern website, web application or WordPress project in mind? Reach out directly using the form or the contact details below.",
  formTitle: "Direct Inquiry Form",
  formDescription: "Fill in the form and I'll get back to you.",
  buttonText: "Send message",
  availability: "Available",
  contacts: [
    {
      id: "1",
      label: "Email",
      value: "junayedtalha662@gmail.com",
      link: "mailto:junayedtalha662@gmail.com",
    },
    {
      id: "2",
      label: "Phone",
      value: "+880 1929 110662",
      link: "tel:+8801929110662",
    },
    {
      id: "3",
      label: "Location",
      value: "Mymensingh, Bangladesh",
      link: "#",
    },
  ],
  networks: [
    { id: "1", name: "GitHub", link: "https://github.com/junayed-talha" },
    { id: "2", name: "LinkedIn", link: "https://linkedin.com/in/junayed-talha" },
  ],
};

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

function getData(savedData: string | null): ContactData {
  if (!savedData) return DEFAULT_DATA;

  try {
    const parsed = JSON.parse(savedData);

    return {
      ...DEFAULT_DATA,
      ...parsed,
      contacts: Array.isArray(parsed.contacts)
        ? parsed.contacts
        : DEFAULT_DATA.contacts,
      networks: Array.isArray(parsed.networks)
        ? parsed.networks
        : DEFAULT_DATA.networks,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

export default function Contact() {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const data = getData(savedData);

  function saveData(updatedData: ContactData) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      toast.error("Failed to save contact settings.");
      return false;
    }

    return true;
  }

  function updateField(field: keyof ContactData, value: string) {
    const updatedData = { ...data, [field]: value };
    saveData(updatedData);
  }

  function updateContact(
    index: number,
    field: keyof ContactItem,
    value: string
  ) {
    const updatedContacts = data.contacts.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );

    saveData({ ...data, contacts: updatedContacts });
  }

  function addContact() {
    const updatedContacts = [
      ...data.contacts,
      {
        id: crypto.randomUUID(),
        label: "",
        value: "",
        link: "",
      },
    ];

    saveData({ ...data, contacts: updatedContacts });
    toast.success("Contact added successfully!");
  }

  function deleteContact(index: number) {
    const updatedContacts = data.contacts.filter(
      (_, i) => i !== index
    );

    if (saveData({ ...data, contacts: updatedContacts })) {
      toast.success("Contact deleted successfully!");
    }
  }

  function updateNetwork(
    index: number,
    field: keyof NetworkItem,
    value: string
  ) {
    const updatedNetworks = data.networks.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );

    saveData({ ...data, networks: updatedNetworks });
  }

  function addNetwork() {
    const updatedNetworks = [
      ...data.networks,
      {
        id: crypto.randomUUID(),
        name: "",
        link: "",
      },
    ];

    saveData({ ...data, networks: updatedNetworks });
    toast.success("Social network added successfully!");
  }

  function deleteNetwork(index: number) {
    const updatedNetworks = data.networks.filter(
      (_, i) => i !== index
    );

    if (saveData({ ...data, networks: updatedNetworks })) {
      toast.success("Social network deleted successfully!");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[#060b0a] px-4 py-3 text-sm text-white outline-none transition focus:border-[#84cc16]";

  const labelClass =
    "mb-2 block text-xs font-bold uppercase tracking-wider text-emerald-100/70";

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Portfolio Content
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Contact Settings
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Manage your contact section, information and inquiry form.
        </p>
      </div>

      {/* SECTION CONTENT */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="font-['Anton'] text-xl uppercase text-emerald-50">
          Section Content
        </h3>

        <div>
          <label className={labelClass}>Section Label</label>
          <input
            value={data.sectionLabel}
            onChange={(e) =>
              updateField("sectionLabel", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Section Title</label>
          <input
            value={data.title}
            onChange={(e) => updateField("title", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Description</label>
          <textarea
            rows={4}
            value={data.description}
            onChange={(e) =>
              updateField("description", e.target.value)
            }
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      {/* CONTACT INFORMATION */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-['Anton'] text-xl uppercase text-emerald-50">
              Contact Information
            </h3>
            <p className="mt-1 text-xs text-emerald-100/50">
              Manage your email, phone and other contact details.
            </p>
          </div>

          <button
            type="button"
            onClick={addContact}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-2.5 text-xs font-bold uppercase text-black hover:brightness-110"
          >
            <Plus size={16} />
            Add Contact
          </button>
        </div>

        {data.contacts.map((item, index) => (
          <div
            key={item.id}
            className="space-y-4 rounded-xl border border-white/10 bg-[#060b0a] p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#84cc16]">
                Contact #{index + 1}
              </span>

              <button
                type="button"
                onClick={() => deleteContact(index)}
                className="rounded-lg border border-red-500/20 p-2 text-red-400 hover:bg-red-500/10"
                aria-label={`Delete contact ${index + 1}`}
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>Label</label>
                <input
                  value={item.label}
                  onChange={(e) =>
                    updateContact(index, "label", e.target.value)
                  }
                  placeholder="Email"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Value</label>
                <input
                  value={item.value}
                  onChange={(e) =>
                    updateContact(index, "value", e.target.value)
                  }
                  placeholder="hello@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Contact Link</label>
              <input
                value={item.link}
                onChange={(e) =>
                  updateContact(index, "link", e.target.value)
                }
                placeholder="mailto:hello@example.com"
                className={inputClass}
              />
            </div>
          </div>
        ))}
      </div>

      {/* SOCIAL NETWORKS */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-['Anton'] text-xl uppercase text-emerald-50">
              Professional Networks
            </h3>
            <p className="mt-1 text-xs text-emerald-100/50">
              Manage your social profile links.
            </p>
          </div>

          <button
            type="button"
            onClick={addNetwork}
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-4 py-2.5 text-xs font-bold uppercase text-black hover:brightness-110"
          >
            <Plus size={16} />
            Add Network
          </button>
        </div>

        {data.networks.map((item, index) => (
          <div
            key={item.id}
            className="grid gap-4 rounded-xl border border-white/10 bg-[#060b0a] p-4 md:grid-cols-[1fr_1.5fr_auto]"
          >
            <div>
              <label className={labelClass}>Platform Name</label>
              <input
                value={item.name}
                onChange={(e) =>
                  updateNetwork(index, "name", e.target.value)
                }
                placeholder="GitHub"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Profile URL</label>
              <input
                value={item.link}
                onChange={(e) =>
                  updateNetwork(index, "link", e.target.value)
                }
                placeholder="https://github.com/username"
                className={inputClass}
              />
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() => deleteNetwork(index)}
                className="rounded-lg border border-red-500/20 p-3 text-red-400 hover:bg-red-500/10"
                aria-label={`Delete network ${index + 1}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* INQUIRY FORM */}
      <div className="space-y-5 rounded-xl border border-white/10 bg-[#0d1714] p-6">
        <h3 className="font-['Anton'] text-xl uppercase text-emerald-50">
          Inquiry Form Settings
        </h3>

        <div>
          <label className={labelClass}>Form Heading</label>
          <input
            value={data.formTitle}
            onChange={(e) =>
              updateField("formTitle", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Form Description</label>
          <textarea
            rows={2}
            value={data.formDescription}
            onChange={(e) =>
              updateField("formDescription", e.target.value)
            }
            className={`${inputClass} resize-none`}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass}>Button Text</label>
            <input
              value={data.buttonText}
              onChange={(e) =>
                updateField("buttonText", e.target.value)
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Availability Text</label>
            <input
              value={data.availability}
              onChange={(e) =>
                updateField("availability", e.target.value)
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* SAVE */}
      <div className="flex justify-end border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => {
            if (saveData(data)) {
              toast.success("Contact settings saved successfully!");
            }
          }}
          className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110"
        >
          <Save size={16} />
          Save Contact
        </button>
      </div>
    </div>
  );
}
