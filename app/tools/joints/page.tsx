"use client";

import { useState } from "react";
import { joints, adapterBridges } from "@/data/tools";

export default function JointsPage() {
  const [a, setA] = useState("NS 24/29");
  const [b, setB] = useState("NS 14/23");

  const match = a === b;
  const bridge = adapterBridges.find((x) => x.from === a && x.to === b);
  const reverse = adapterBridges.find((x) => x.from === b && x.to === a);
  const jointA = joints.find((j) => j.code === a)!;

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <p className="spec-label spec-label--flame">Tool 04</p>
      <h1 className="display-tight mt-3 text-4xl font-semibold md:text-6xl">
        Joint size <em className="font-serif-it">finder.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        NS 24/29 means a ground cone 24 mm wide at the large end and 29 mm
        long, on a 1:10 taper. Two pieces mate only when both numbers match.
        Check yours below.
      </p>

      {/* compatibility checker */}
      <div className="mt-10 grid gap-6 border border-ink bg-white p-8 md:grid-cols-[1fr_auto_1fr]">
        <div>
          <p className="spec-label">Piece 1 (e.g. flask socket)</p>
          <select
            value={a}
            onChange={(e) => setA(e.target.value)}
            className="field mt-2 font-mono"
            aria-label="First joint"
          >
            {joints.map((j) => (
              <option key={j.code}>{j.code}</option>
            ))}
          </select>
        </div>
        <div className="flex items-end justify-center pb-2 font-mono text-2xl text-ink-faint">
          ×
        </div>
        <div>
          <p className="spec-label">Piece 2 (e.g. condenser cone)</p>
          <select
            value={b}
            onChange={(e) => setB(e.target.value)}
            className="field mt-2 font-mono"
            aria-label="Second joint"
          >
            {joints.map((j) => (
              <option key={j.code}>{j.code}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          {match ? (
            <p className="border border-ok/40 bg-white px-5 py-4 font-mono text-[0.85rem] text-ok">
              ✓ COMPATIBLE — {a} cone seats fully in {b} socket. Grease-free
              under normal duty; use PTFE sleeves for vacuum work.
            </p>
          ) : bridge || reverse ? (
            <p className="border border-amber/50 bg-white px-5 py-4 font-mono text-[0.85rem] text-amber">
              ◐ ADAPTER NEEDED — {a} and {b} do not mate directly. Bridge them
              with {(bridge ?? reverse)!.sku}.
            </p>
          ) : (
            <p className="border border-bad/40 bg-white px-5 py-4 font-mono text-[0.85rem] text-bad">
              ✗ NOT COMPATIBLE — no standard single adapter bridges {a} to{" "}
              {b}. Chain two adapters or ask us for a custom piece.
            </p>
          )}
        </div>
      </div>

      {/* dimensions of selected joint */}
      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="border border-hairline bg-white p-7">
            <p className="spec-label">Selected: {jointA.code}</p>
            {/* simple cone diagram */}
            <svg
              viewBox="0 0 200 150"
              className="mx-auto mt-4 h-40 text-ink"
              fill="none"
              stroke="currentColor"
            >
              <path d="M70 20 L130 20 L122 120 L78 120 Z" strokeWidth={1.4} />
              <line x1={70} y1={12} x2={130} y2={12} strokeWidth={0.8} />
              <text x={100} y={8} textAnchor="middle" fontSize={9} fill="var(--flame)" stroke="none" fontFamily="monospace">
                Ø {jointA.diameter} mm
              </text>
              <line x1={140} y1={20} x2={140} y2={120} strokeWidth={0.8} />
              <text x={148} y={74} fontSize={9} fill="var(--flame)" stroke="none" fontFamily="monospace">
                {jointA.length} mm
              </text>
              <text x={100} y={143} textAnchor="middle" fontSize={8.5} fill="var(--ink-faint)" stroke="none" fontFamily="monospace">
                taper 1:10
              </text>
            </svg>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">
              {jointA.typicalUse}
            </p>
          </div>
        </div>
        <div className="md:col-span-7">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Ø large end</th>
                <th>Length</th>
                <th>Typical use</th>
              </tr>
            </thead>
            <tbody>
              {joints.map((j) => (
                <tr
                  key={j.code}
                  onClick={() => setA(j.code)}
                  className="cursor-pointer"
                  style={
                    a === j.code
                      ? { background: "var(--flame-wash-2)" }
                      : undefined
                  }
                >
                  <td>{j.code}</td>
                  <td>{j.diameter} mm</td>
                  <td>{j.length} mm</td>
                  <td className="text-[0.78rem]">{j.typicalUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
