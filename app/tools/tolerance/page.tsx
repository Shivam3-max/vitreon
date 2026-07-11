"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toleranceTables } from "@/data/tools";

export default function TolerancePage() {
  const [tableId, setTableId] = useState(toleranceTables[0].id);
  const [cls, setCls] = useState<"A" | "B">("A");
  const table = useMemo(
    () => toleranceTables.find((t) => t.id === tableId)!,
    [tableId]
  );
  const [capacity, setCapacity] = useState<number | null>(null);

  const row = table.rows.find((r) => r.capacity === capacity);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <p className="spec-label spec-label--flame">Tool 03</p>
      <h1 className="display-tight mt-3 text-4xl font-semibold md:text-6xl">
        Tolerance <em className="font-serif-it">lookup.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        The permitted error of volumetric glassware, straight from the
        standards. Pick an instrument, a capacity and a class — no PDF
        spelunking required.
      </p>

      {/* instrument tabs */}
      <div className="mt-10 flex flex-wrap gap-px border border-hairline bg-hairline">
        {toleranceTables.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setTableId(t.id);
              setCapacity(null);
            }}
            className={`flex-1 whitespace-nowrap px-5 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-colors ${
              tableId === t.id
                ? "bg-ink text-paper"
                : "bg-white text-ink-soft hover:bg-flame-wash"
            }`}
          >
            {t.instrument.split(" (")[0]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="flex items-center justify-between">
            <p className="spec-label">{table.standard}</p>
            <div className="flex border border-hairline-dark">
              {(["A", "B"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCls(c)}
                  className={`px-4 py-1.5 font-mono text-[0.75rem] transition-colors ${
                    cls === c ? "bg-flame text-white" : "text-ink-soft"
                  }`}
                >
                  Class {c}
                </button>
              ))}
            </div>
          </div>
          <table className="spec-table mt-4">
            <thead>
              <tr>
                <th>Capacity</th>
                <th>Class A</th>
                <th>Class B</th>
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr
                  key={r.capacity}
                  onClick={() => setCapacity(r.capacity)}
                  className="cursor-pointer"
                  style={
                    capacity === r.capacity
                      ? { background: "var(--flame-wash-2)" }
                      : undefined
                  }
                >
                  <td>{r.capacity} mL</td>
                  <td
                    style={cls === "A" ? { color: "var(--flame)" } : undefined}
                  >
                    ±{r.classA} mL
                  </td>
                  <td
                    style={cls === "B" ? { color: "var(--flame)" } : undefined}
                  >
                    ±{r.classB} mL
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[0.78rem] text-ink-faint">{table.note}</p>
        </div>

        {/* readout card */}
        <div className="md:col-span-5">
          <div className="sticky top-32 border border-ink bg-white p-7">
            <p className="spec-label">Readout</p>
            {row ? (
              <>
                <p className="mt-3 font-medium">
                  {table.instrument} · {row.capacity} mL · Class {cls}
                </p>
                <p className="mt-4 font-mono text-5xl text-flame">
                  ±{cls === "A" ? row.classA : row.classB}
                  <span className="text-lg text-ink-faint"> mL</span>
                </p>
                <p className="mt-3 font-mono text-[0.78rem] text-ink-faint">
                  = ±
                  {(
                    ((cls === "A" ? row.classA : row.classB) / row.capacity) *
                    100
                  ).toFixed(3)}
                  &nbsp;% of nominal
                </p>
                <p className="mt-5 border-t border-hairline pt-4 text-[0.82rem] leading-relaxed text-ink-soft">
                  Per {table.standard}. Class B is twice the Class A band.
                  Vitreon Class A instruments additionally state their measured
                  value on a serialised certificate.
                </p>
                <Link
                  href={`/products/volumetric`}
                  className="btn btn--flame btn--sm mt-5"
                >
                  Shop Class {cls} volumetric
                </Link>
              </>
            ) : (
              <p className="font-serif-it mt-4 text-xl text-ink-faint">
                Select a capacity row to read its tolerance.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
