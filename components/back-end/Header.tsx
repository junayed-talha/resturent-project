import { ArrowUpRight, Save } from "lucide-react";

const smallBtn =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-emerald-100 transition hover:border-[#84cc16] hover:text-[#84cc16]";

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase tracking-widest text-black transition hover:brightness-110";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 flex h-[76px] items-center justify-between gap-4 border-b border-white/10 bg-[#060b0a]/95 px-6 backdrop-blur">

      {/* LEFT */}
      <div className="flex min-w-0 items-center gap-4">
        <img
          src="/talha.png"
          alt="Logo"
          className="h-12 w-12 rounded-full border-2 border-[#84cc16] object-cover"
        />

        <span className="hidden font-['Anton'] text-2xl uppercase text-emerald-50 md:block">
          Junayed Talha
        </span>

        <span className="hidden h-8 w-px bg-white/15 md:block" />

        <h1 className="truncate font-['Anton'] text-2xl uppercase text-emerald-50">
          Admin <span className="text-[#84cc16]">Dashboard</span>
        </h1>
      </div>

      {/* RIGHT */}
      <div className="flex shrink-0 items-center gap-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className={smallBtn}
        >
          <span className="hidden sm:inline">View site</span>
          <ArrowUpRight size={16} />
        </a>

        <button type="button" className={primaryBtn}>
          <Save size={18} />
          <span className="hidden sm:inline">Save</span>
        </button>
      </div>

    </header>
  );
}