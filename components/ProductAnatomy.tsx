"use client";

import { useState } from "react";
import type { DrawingKind } from "@/data/types";
import TechnicalDrawing from "./TechnicalDrawing";

type Hotspot = { x: number; y: number; label: string; detail: string };

const GENERIC: Hotspot[] = [
  {
    x: 50,
    y: 8,
    label: "Mouth / rim",
    detail:
      "Fire-polished and tooled — no sharp edges, no micro-cracks for stress to start from.",
  },
  {
    x: 62,
    y: 50,
    label: "Body wall",
    detail:
      "Blown to uniform wall thickness so heat spreads evenly instead of concentrating into a crack.",
  },
  {
    x: 50,
    y: 92,
    label: "Base",
    detail:
      "Annealed on a logged 570 °C curve; sample pieces are checked between crossed polarisers for residual stress.",
  },
];

const HOTSPOTS: Partial<Record<DrawingKind, Hotspot[]>> = {
  "volumetric-flask": [
    {
      x: 50,
      y: 6,
      label: "NS stopper",
      detail:
        "Interchangeable ground joint — any NS stopper of the same code seals. PE supplied, PTFE optional.",
    },
    {
      x: 58,
      y: 36,
      label: "Ring mark",
      detail:
        "A single sharp graduation ring, amber-stained into the glass. Set the meniscus tangent at eye level.",
    },
    {
      x: 50,
      y: 75,
      label: "Pear body",
      detail:
        "Maximum volume, minimum surface — the geometry that makes a flask 'to contain' stable and fast to mix.",
    },
    {
      x: 72,
      y: 94,
      label: "Laser serial",
      detail:
        "Unique serial etched near the base links this exact flask to its calibration record — verify it online.",
    },
  ],
  burette: [
    {
      x: 47,
      y: 10,
      label: "Filling mouth",
      detail: "Funnel-friendly flared mouth; zero line sits just below.",
    },
    {
      x: 46,
      y: 45,
      label: "Laser graduations",
      detail:
        "Scribed by machine, not screen-printed — they survive acid baths and autoclaves for the burette's lifetime.",
    },
    {
      x: 50,
      y: 76,
      label: "PTFE stopcock",
      detail:
        "Self-lubricating key: no grease to contaminate titrant, no frozen taps on Monday morning.",
    },
    {
      x: 50,
      y: 93,
      label: "Jet tip",
      detail:
        "Drawn and ground to control outflow time within ISO 385 limits — accuracy lives here.",
    },
  ],
  cylinder: [
    {
      x: 40,
      y: 8,
      label: "Pour spout",
      detail: "Tooled spout delivers a clean cut-off without dribble.",
    },
    {
      x: 44,
      y: 48,
      label: "Scale",
      detail:
        "Calibrated to contain at 27 °C; main-point graduations laser-scribed.",
    },
    {
      x: 50,
      y: 90,
      label: "Hex base",
      detail:
        "Heavy hexagonal foot — the cylinder that cannot roll off your bench.",
    },
  ],
  "condenser-liebig": [
    {
      x: 50,
      y: 8,
      label: "Ground cone",
      detail:
        "Precision-lapped NS joint mates with our flasks and heads without grease under normal duty.",
    },
    {
      x: 32,
      y: 66,
      label: "Water inlet",
      detail:
        "Counter-current cooling: water enters at the bottom, exits at the top. GL14 screw option available.",
    },
    {
      x: 55,
      y: 45,
      label: "Sealed jacket",
      detail:
        "Inner tube sealed directly into the jacket — no gaskets, nothing to perish.",
    },
  ],
  "sep-funnel": [
    {
      x: 50,
      y: 6,
      label: "PE stopper",
      detail: "Vent before you shake — pressure builds fast with volatile solvents.",
    },
    {
      x: 50,
      y: 55,
      label: "Pear body",
      detail:
        "Steep walls sweep both phases toward the key for a clean interface read.",
    },
    {
      x: 50,
      y: 82,
      label: "PTFE key",
      detail:
        "Knife-edge bore meets the barrel for a sharp cut-off; greaseless so your organic layer stays clean.",
    },
  ],
};

export default function ProductAnatomy({
  kind,
  name,
}: {
  kind: DrawingKind;
  name: string;
}) {
  const spots = HOTSPOTS[kind] ?? GENERIC;
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative mx-auto h-80 w-60 text-ink">
        <TechnicalDrawing
          kind={kind}
          animate
          className="h-full w-full"
          strokeWidth={1.1}
          title={`${name} — technical drawing`}
        />
        {spots.map((s, i) => (
          <button
            key={i}
            aria-label={s.label}
            onClick={() => setActive(i)}
            className={`absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[0.6rem] transition-all ${
              active === i
                ? "border-flame bg-flame text-white"
                : "border-flame/50 bg-white text-flame hover:border-flame"
            }`}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="mt-4 border border-hairline bg-white p-5">
        <p className="spec-label spec-label--flame">
          {active + 1} — {spots[active].label}
        </p>
        <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">
          {spots[active].detail}
        </p>
      </div>
    </div>
  );
}
