"use client";

import { useState } from "react";
import { compatibility, materials, type CompatRating } from "@/data/tools";

const RATING_STYLE: Record<CompatRating, { label: string; cls: string }> = {
  excellent: { label: "Excellent", cls: "bg-[#e7f5ec] text-ok" },
  good: { label: "Good", cls: "bg-[#eef3fe] text-flame" },
  limited: { label: "Limited", cls: "bg-[#fdf3e2] text-amber" },
  avoid: { label: "Avoid", cls: "bg-[#fdeceb] text-bad" },
};

export default function CompatibilityPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const row = compatibility.find((c) => c.chemical === selected);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">Tool 05</p>
      <h1 className="display-tight mt-3 text-4xl font-semibold md:text-6xl">
        Chemical <em className="font-serif-it">compatibility.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Five labware materials against fifteen common reagents. Click a row
        for the failure chemistry — a traffic light without a reason is just
        decoration.
      </p>

      <div className="mt-10 overflow-x-auto">
        <table className="spec-table min-w-[760px]">
          <thead>
            <tr>
              <th>Reagent</th>
              {materials.map((m) => (
                <th key={m.id}>{m.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compatibility.map((c) => (
              <tr
                key={c.chemical}
                onClick={() =>
                  setSelected(selected === c.chemical ? null : c.chemical)
                }
                className="cursor-pointer"
                style={
                  selected === c.chemical
                    ? { background: "var(--flame-wash-2)" }
                    : undefined
                }
              >
                <td>{c.chemical}</td>
                {materials.map((m) => {
                  const r = RATING_STYLE[c.ratings[m.id]];
                  return (
                    <td key={m.id}>
                      <span
                        className={`inline-block px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] ${r.cls}`}
                      >
                        {r.label}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {row?.note && (
        <div className="mt-6 border-l-2 border-flame bg-flame-wash p-6">
          <p className="spec-label spec-label--flame">{row.chemical}</p>
          <p className="mt-2 max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft">
            {row.note}
          </p>
        </div>
      )}

      <div className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
        {materials.map((m) => (
          <div key={m.id} className="bg-white p-5">
            <p className="font-medium">{m.name}</p>
            <p className="spec-label mt-1.5">max temp</p>
            <p className="font-mono text-[0.78rem] text-ink-soft">
              {m.maxTemp}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-[0.78rem] leading-relaxed text-ink-faint">
        Ratings assume room temperature and standard concentrations unless
        noted, and are guidance — not a substitute for your own risk
        assessment. For an unusual reagent, temperature or duty cycle, ask us:
        materials advice is free and occasionally saves a fume hood.
      </p>
    </div>
  );
}
