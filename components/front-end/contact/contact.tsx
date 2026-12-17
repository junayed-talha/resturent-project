
"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";

import {
  contacts as defaultContacts,
  networks as defaultNetworks,
} from "./icon";

import {
  ArrowUpRight,
  BoltIcon,
  SendIcon,
  ShieldIcon,
} from "lucide-react";

import { toast } from "react-toastify";

/* COLORS */
const ACCENT = "#84cc16";
const SOFT = "#86efac";

const anton = "font-['Anton']";
const mono = "font-['JetBrains_Mono']";

/* LOCAL STORAGE */
const STORAGE_KEY = "portfolio-contact";
const CHANGE_EVENT = "portfolio-contact-change";

/* FORM STYLES */
const field =
  "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 font-['Inter'] text-sm text-emerald-50 placeholder:text-white/30 outline-none transition focus:border-[var(--accent)]";

const label = `${mono} mb-2 block text-[10px] font-bold uppercase tracking-wider text-[var(--soft)]`;

/* TYPES */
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

type FormData = {
  name: string;
  email: string;
  phone: string;
  category: string;
  details: string;
};

/* DEFAULT DATA */
const DEFAULT_DATA: ContactData = {
  sectionLabel: "Start a project",
  title: "Let's work Together",
  description:
    "Have a modern website, web application or WordPress project in mind? Reach out directly using the form or the contact details below.",
  formTitle: "Direct Inquiry Form",
  formDescription: "Fill in the form and I'll get back to you.",
  buttonText: "Send message",
  availability: "Available",
  contacts: [],
  networks: [],
};

/* LOCAL STORAGE SUBSCRIPTION */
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

/* READ SAVED DATA */
function getData(savedData: string | null): ContactData {
  if (!savedData) return DEFAULT_DATA;

  try {
    const parsed = JSON.parse(savedData);

    return {
      ...DEFAULT_DATA,
      ...parsed,
      contacts: Array.isArray(parsed.contacts)
        ? parsed.contacts
        : [],
      networks: Array.isArray(parsed.networks)
        ? parsed.networks
        : [],
    };
  } catch {
    return DEFAULT_DATA;
  }
}

/* CONTACT ICON */
function getContactIcon(index: number) {
  return defaultContacts[index]?.icon ?? null;
}

/* SOCIAL ICON */
function getNetworkIcon(index: number) {
  return defaultNetworks[index]?.icon ?? null;
}

/* CONTACT COMPONENT */
export default function Contact() {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const data = getData(savedData);

  /* CONTACT LIST */
  const contactItems: ContactItem[] =
    data.contacts.length > 0
      ? data.contacts
      : defaultContacts.map((item, index) => ({
          id: String(index),
          label: item.label,
          value: item.value,
          link: item.Link,
        }));

  /* SOCIAL NETWORK LIST */
  const networkItems: NetworkItem[] =
    data.networks.length > 0
      ? data.networks
      : defaultNetworks.map((item, index) => ({
          id: String(index),
          name: `Social ${index + 1}`,
          link: item.Link,
        }));

  /* FORM STATE */
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    category: "website",
    details: "",
  });

  const [sending, setSending] = useState(false);

  /* UPDATE FORM */
  function updateForm(
    fieldName: keyof FormData,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [fieldName]: value,
    }));
  }

  /* SUBMIT FORM */
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (sending) return;

    /* REQUIRED VALIDATION */
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.details.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    /* EMAIL VALIDATION */
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }

    /* CATEGORY NAMES */
    const categoryNames: Record<string, string> = {
      website: "Website Development",
      webapp: "Web Application",
      landing: "Landing Page",
      ecommerce: "E-commerce Development",
      wordpress: "WordPress Development",
      other: "Other",
    };

    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          category: categoryNames[form.category] || "Other",
          details: form.details.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(
          result.error || "Unable to send your message."
        );
        return;
      }

      toast.success("Message sent successfully!");

      /* RESET FORM */
      setForm({
        name: "",
        email: "",
        phone: "",
        category: "website",
        details: "",
      });
    } catch (error) {
      console.error("Contact form submission error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  /* DYNAMIC TITLE */
  const titleParts = data.title.trim().split(/\s+/);
  const highlightedWord = titleParts.pop() || "Together";
  const normalTitle = titleParts.join(" ");

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#060b0a] px-6 py-20 text-white"
      style={{
        ["--accent" as string]: ACCENT,
        ["--soft" as string]: SOFT,
      }}
    >
      {/* FONTS */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');`}
      </style>

      <div className="relative z-10 mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1fr_1.2fr]">

        {/* LEFT SIDE */}
        <div>
          <p
            className={`${mono} text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--soft)]`}
          >
            {data.sectionLabel}
          </p>

          <h2
            className={`${anton} mt-3 text-6xl uppercase leading-[0.95] text-emerald-50 sm:text-7xl`}
          >
            {normalTitle}
            <br />
            <span className="text-[var(--accent)]">
              {highlightedWord}
            </span>
          </h2>

          <p className="mt-6 max-w-md font-['Inter'] leading-relaxed text-[var(--soft)]">
            {data.description}
          </p>

          {/* CONTACT CARDS */}
          <div className="mt-8 space-y-3">
            {contactItems.map((c, i) => (
              <Link
                key={c.id}
                href={c.link || "#"}
                target={
                  c.link?.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  c.link?.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center gap-4 rounded-2xl border border-[var(--accent)]/20 bg-[#0d1714] px-4 py-3.5 transition hover:border-[var(--accent)]/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-lg text-emerald-300">
                  {getContactIcon(i)}
                </span>

                <span className="flex-1">
                  <span
                    className={`${mono} block text-[10px] font-bold uppercase tracking-wider text-[var(--soft)]`}
                  >
                    {c.label}
                  </span>

                  <span className="mt-0.5 block font-['Inter'] text-sm font-semibold text-emerald-50 duration-300 hover:text-[#10AE7A]">
                    {c.value}
                  </span>
                </span>

                <span className="text-[var(--soft)]/60 transition group-hover:text-[var(--accent)]">
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>

          {/* SOCIAL NETWORKS */}
          <p
            className={`${mono} mt-8 text-[10px] font-bold uppercase tracking-wider text-[var(--soft)]`}
          >
            Professional networks
          </p>

          <div className="mt-3 flex flex-wrap gap-3">
            {networkItems.map((item, i) => (
              <Link
                key={item.id}
                href={item.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-lg text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {getNetworkIcon(i)}
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div className="rounded-[2rem] border border-[var(--accent)]/25 bg-[#0d1714] p-8">

          {/* FORM HEADER */}
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <h3 className={`${anton} text-2xl uppercase text-emerald-50`}>
                {data.formTitle}
              </h3>

              <p
                className={`${mono} mt-1 text-[11px] font-bold text-[var(--soft)]`}
              >
                {data.formDescription}
              </p>
            </div>

            <span
              className={`${mono} flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase text-emerald-300`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {data.availability}
            </span>
          </div>

          {/* FORM */}
          <form className="mt-6" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">

              {/* NAME */}
              <div>
                <label className={label}>
                  Your name *
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    updateForm("name", e.target.value)
                  }
                  placeholder="Your Name"
                  className={field}
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className={label}>
                  Email address *
                </label>

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    updateForm("email", e.target.value)
                  }
                  placeholder="Your Email"
                  className={field}
                />
              </div>

              {/* PHONE */}
              <div>
                <label className={label}>
                  Phone / WhatsApp number *
                </label>

                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    updateForm("phone", e.target.value)
                  }
                  placeholder="Your Phone Number"
                  className={field}
                />
              </div>

              {/* CATEGORY */}
              <div>
                <label className={label}>
                  Project category
                </label>

                <select
                  className={field}
                  value={form.category}
                  onChange={(e) =>
                    updateForm("category", e.target.value)
                  }
                >
                  <option value="website" className="bg-[#0d1714]">
                    Website Development
                  </option>

                  <option value="webapp" className="bg-[#0d1714]">
                    Web Application
                  </option>

                  <option value="landing" className="bg-[#0d1714]">
                    Landing Page
                  </option>

                  <option value="ecommerce" className="bg-[#0d1714]">
                    E-commerce Development
                  </option>

                  <option value="wordpress" className="bg-[#0d1714]">
                    WordPress Development
                  </option>

                  <option value="other" className="bg-[#0d1714]">
                    Other
                  </option>
                </select>
              </div>
            </div>

            {/* PROJECT DETAILS */}
            <div className="mt-5">
              <label className={label}>
                Project details *
              </label>

              <textarea
                rows={4}
                required
                value={form.details}
                onChange={(e) =>
                  updateForm("details", e.target.value)
                }
                placeholder="Tell me about your project, timeline, and requirements..."
                className={`${field} resize-none`}
              />
            </div>

            {/* SEND MESSAGE */}
            <button
              type="submit"
              disabled={sending}
              className={`${mono} mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-4 text-xs font-bold uppercase tracking-widest text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <SendIcon size={17} />
              {sending ? "Sending..." : data.buttonText}
            </button>

            {/* FOOTER */}
            <div
              className={`${mono} mt-5 flex flex-wrap items-center justify-center gap-6 text-[11px] font-bold text-[var(--soft)]`}
            >
              <span className="flex items-center gap-2">
                <span className="text-emerald-400">
                  <ShieldIcon />
                </span>
                Direct & Confidential
              </span>

              <span className="flex items-center gap-2">
                <span className="text-emerald-400">
                  <BoltIcon />
                </span>
                Personal Reply
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
