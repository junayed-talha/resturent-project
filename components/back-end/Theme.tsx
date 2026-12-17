"use client";

import { useState } from "react";
import { Palette, RotateCcw, Save } from "lucide-react";

const defaultColors = [
  { name: "Background", value: "#060b0a" },
  { name: "Card / Sidebar", value: "#0d1714" },
  { name: "Accent", value: "#84cc16" },
  { name: "Soft", value: "#86efac" },
  { name: "Text", value: "#ecfdf5" },
];

export default function Theme() {
  const [colors, setColors] = useState(defaultColors);

  function updateColor(index: number, value: string) {
    const updatedColors = [...colors];
    updatedColors[index].value = value;
    setColors(updatedColors);
  }

  function resetColors() {
    setColors(defaultColors);
  }

  return (
    <div className="space-y-8">

      {/* TITLE */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#84cc16]">
          Appearance Settings
        </p>

        <h2 className="font-['Anton'] text-3xl uppercase text-emerald-50">
          Website Theme
        </h2>

        <p className="mt-2 text-sm text-emerald-100/50">
          Customize your website colors.
        </p>
      </div>

      {/* COLOR SETTINGS */}
      <div className="rounded-xl border border-white/10 bg-[#0d1714] p-6">

        <div className="mb-6 flex items-center gap-3">
          <Palette className="text-[#84cc16]" size={22} />

          <h3 className="font-bold text-emerald-50">
            Color Settings
          </h3>
        </div>

        <div className="space-y-5">
          {colors.map((color, index) => (
            <div
              key={color.name}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4"
            >
              <label className="text-sm font-medium text-emerald-100">
                {color.name}
              </label>

              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={color.value}
                  onChange={(e) => updateColor(index, e.target.value)}
                  className="h-10 w-12 cursor-pointer rounded border-0 bg-transparent"
                />

                <span className="w-24 font-mono text-xs text-emerald-100/60">
                  {color.value.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex flex-wrap gap-3">

          <button
            onClick={resetColors}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-xs font-bold uppercase text-emerald-100 transition hover:border-[#84cc16]"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-[#84cc16] px-5 py-3 text-xs font-bold uppercase text-black transition hover:brightness-110"
          >
            <Save size={16} />
            Save Colors
          </button>

        </div>

      </div>
    </div>
  );
}