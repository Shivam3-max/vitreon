"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getProduct } from "@/data/products";
import { useRfq } from "@/lib/rfq-context";

type LabType = "school" | "pharma" | "research" | "industrial";

type BomLine = {
  slug: string;
  variant: number; // index into product.variants
  perBench: number;
  perLab: number;
  why: string;
};

const BOM: Record<LabType, BomLine[]> = {
  school: [
    { slug: "beaker-low-form", variant: 2, perBench: 6, perLab: 0, why: "Daily workhorse, 100 mL" },
    { slug: "erlenmeyer-narrow-mouth", variant: 3, perBench: 4, perLab: 0, why: "Titration & general prep" },
    { slug: "measuring-cylinder-class-b", variant: 3, perBench: 2, perLab: 0, why: "Routine measuring" },
    { slug: "test-tube-rimless", variant: 2, perBench: 1, perLab: 0, why: "1 pack of 100 per bench — highest breakage item" },
    { slug: "student-volumetric-set", variant: 0, perBench: 1, perLab: 0, why: "Titration term, Class B set" },
    { slug: "filter-funnel-plain", variant: 1, perBench: 2, perLab: 0, why: "Filtration exercises" },
    { slug: "wash-bottle-ldpe", variant: 0, perBench: 1, perLab: 0, why: "Distilled water at every bench" },
    { slug: "reagent-bottle-narrow", variant: 1, perBench: 0, perLab: 24, why: "Reagent shelf stock" },
    { slug: "chemistry-lab-kit-senior", variant: 0, perBench: 0, perLab: 1, why: "Demonstration & spares crate" },
    { slug: "lab-thermometer-spirit", variant: 0, perBench: 0, perLab: 2, why: "Packs of 10, shared" },
  ],
  pharma: [
    { slug: "volumetric-flask-class-a", variant: 4, perBench: 6, perLab: 0, why: "Standard prep — serialised 100 mL" },
    { slug: "volumetric-flask-amber", variant: 2, perBench: 2, perLab: 0, why: "Photosensitive standards" },
    { slug: "burette-class-a-ptfe", variant: 2, perBench: 1, perLab: 0, why: "Assay titrations, 50 mL" },
    { slug: "one-mark-pipette-class-a", variant: 3, perBench: 1, perLab: 0, why: "Pack of 10 × 10 mL per analyst" },
    { slug: "measuring-cylinder-class-a", variant: 3, perBench: 2, perLab: 0, why: "Serialised 100 mL" },
    { slug: "media-bottle-gl45", variant: 2, perBench: 4, perLab: 0, why: "Mobile phase & buffers" },
    { slug: "beaker-low-form", variant: 3, perBench: 4, perLab: 0, why: "General duty 250 mL" },
    { slug: "vacuum-filtration-assembly", variant: 0, perBench: 0, perLab: 2, why: "Mobile-phase filtration" },
    { slug: "quartz-cuvette", variant: 0, perBench: 0, perLab: 2, why: "UV assays, matched pairs" },
    { slug: "vacuum-desiccator", variant: 1, perBench: 0, perLab: 2, why: "Sample conditioning" },
  ],
  research: [
    { slug: "round-bottom-flask", variant: 2, perBench: 4, perLab: 0, why: "Synthesis, NS 24/29" },
    { slug: "liebig-condenser", variant: 1, perBench: 2, perLab: 0, why: "Distillation, 250 mm" },
    { slug: "allihn-condenser", variant: 0, perBench: 1, perLab: 0, why: "Reflux duty" },
    { slug: "separating-funnel", variant: 1, perBench: 2, perLab: 0, why: "Workups, 250 mL" },
    { slug: "receiver-adapter-set", variant: 1, perBench: 1, perLab: 0, why: "NS 24/29 adapter kit" },
    { slug: "erlenmeyer-narrow-mouth", variant: 3, perBench: 6, perLab: 0, why: "General prep" },
    { slug: "beaker-low-form", variant: 3, perBench: 6, perLab: 0, why: "General duty" },
    { slug: "magnetic-stirrer-hotplate", variant: 0, perBench: 1, perLab: 0, why: "One per fume hood" },
    { slug: "nmr-tube-5mm", variant: 0, perBench: 0, perLab: 4, why: "Packs of 25, shared" },
    { slug: "distillation-assembly", variant: 0, perBench: 0, perLab: 1, why: "Solvent recovery station" },
  ],
  industrial: [
    { slug: "beaker-low-form", variant: 4, perBench: 6, perLab: 0, why: "Heavy duty 500 mL" },
    { slug: "measuring-cylinder-class-a", variant: 5, perBench: 2, perLab: 0, why: "500 mL with bumper guards" },
    { slug: "burette-class-a-ptfe", variant: 2, perBench: 1, perLab: 0, why: "Shift-proof PTFE keys" },
    { slug: "kjeldahl-flask", variant: 1, perBench: 2, perLab: 0, why: "Digestions" },
    { slug: "filter-flask", variant: 1, perBench: 1, perLab: 0, why: "Vacuum filtration" },
    { slug: "buchner-funnel-sintered", variant: 1, perBench: 1, perLab: 0, why: "G3 sintered, no paper ash" },
    { slug: "density-hydrometer-set", variant: 0, perBench: 0, perLab: 1, why: "Certified set, intake QC" },
    { slug: "lab-thermometer-spirit", variant: 2, perBench: 0, perLab: 2, why: "Process temperature checks" },
    { slug: "water-still-4l", variant: 0, perBench: 0, perLab: 1, why: "Feed water for the bench" },
    { slug: "carboy-hdpe-stopcock", variant: 1, perBench: 0, perLab: 2, why: "Purified water dispensing" },
  ],
};

const LAB_LABELS: Record<LabType, { name: string; desc: string }> = {
  school: {
    name: "School / college teaching lab",
    desc: "Student-grade durability, curriculum-mapped, breakage-planned",
  },
  pharma: {
    name: "Pharma / QC laboratory",
    desc: "Serialised Class A, USP compliance, audit-ready paper trail",
  },
  research: {
    name: "Research / synthesis lab",
    desc: "Interchangeable joints, reflux & distillation, NMR consumables",
  },
  industrial: {
    name: "Industrial / process QC",
    desc: "Heavy-wall patterns, hydrometers, round-the-clock duty",
  },
};

export default function LabWizardPage() {
  const { add } = useRfq();
  const [step, setStep] = useState(1);
  const [labType, setLabType] = useState<LabType | null>(null);
  const [benches, setBenches] = useState(6);
  const [addedAll, setAddedAll] = useState(false);

  const bom = useMemo(() => {
    if (!labType) return [];
    return BOM[labType]
      .map((line) => {
        const p = getProduct(line.slug);
        if (!p) return null;
        const v = p.variants[Math.min(line.variant, p.variants.length - 1)];
        const qty = line.perBench * benches + line.perLab;
        return qty > 0 ? { product: p, variantObj: v, qty, why: line.why } : null;
      })
      .filter(Boolean) as {
      product: NonNullable<ReturnType<typeof getProduct>>;
      variantObj: NonNullable<ReturnType<typeof getProduct>>["variants"][number];
      qty: number;
      why: string;
    }[];
  }, [labType, benches]);

  const addAll = () => {
    bom.forEach((l) =>
      add(
        { sku: l.variantObj.code, name: l.product.name, variant: l.variantObj.capacity },
        l.qty
      )
    );
    setAddedAll(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <p className="spec-label spec-label--flame">Tool 06</p>
      <h1 className="display-tight mt-3 text-4xl font-semibold md:text-6xl">
        Lab setup <em className="font-serif-it">wizard.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Equipping a lab from scratch is a hundred small decisions. Answer two
        questions and we&rsquo;ll draft the bill of materials — you adjust
        quantities on the quote list afterwards.
      </p>

      {/* progress */}
      <div className="mt-10 flex gap-px border border-hairline bg-hairline">
        {["Lab type", "Scale", "Bill of materials"].map((s, i) => (
          <div
            key={s}
            className={`flex-1 px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] ${
              step === i + 1
                ? "bg-ink text-paper"
                : step > i + 1
                  ? "bg-flame-wash text-flame"
                  : "bg-white text-ink-faint"
            }`}
          >
            {i + 1} · {s}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="mt-8 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
          {(Object.keys(LAB_LABELS) as LabType[]).map((t) => (
            <button
              key={t}
              onClick={() => {
                setLabType(t);
                setStep(2);
              }}
              className={`bg-white p-7 text-left transition-colors hover:bg-flame-wash ${
                labType === t ? "outline outline-2 -outline-offset-2 outline-flame" : ""
              }`}
            >
              <h3 className="font-medium">{LAB_LABELS[t].name}</h3>
              <p className="mt-1.5 text-[0.82rem] text-ink-faint">
                {LAB_LABELS[t].desc}
              </p>
            </button>
          ))}
        </div>
      )}

      {step === 2 && labType && (
        <div className="mt-8 border border-hairline bg-white p-8">
          <p className="spec-label">
            {labType === "school" ? "Benches (2 students each)" : "Analyst workstations"}
          </p>
          <div className="mt-5 flex items-center gap-6">
            <input
              type="range"
              min={1}
              max={24}
              value={benches}
              onChange={(e) => setBenches(Number(e.target.value))}
              className="w-full max-w-md accent-[var(--flame)]"
              aria-label="Number of benches"
            />
            <span className="font-mono text-4xl text-flame">{benches}</span>
          </div>
          <div className="mt-8 flex gap-3">
            <button onClick={() => setStep(3)} className="btn btn--flame">
              Draft my bill of materials
            </button>
            <button onClick={() => setStep(1)} className="btn btn--ghost">
              Back
            </button>
          </div>
        </div>
      )}

      {step === 3 && labType && (
        <div className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="spec-label">
                {LAB_LABELS[labType].name} · {benches}{" "}
                {labType === "school" ? "benches" : "workstations"}
              </p>
              <h2 className="mt-1 text-2xl font-semibold">
                {bom.length} lines ·{" "}
                {bom.reduce((n, l) => n + l.qty, 0).toLocaleString()} pieces
              </h2>
            </div>
            <button onClick={() => setStep(2)} className="btn btn--ghost btn--sm">
              Adjust scale
            </button>
          </div>
          <table className="spec-table mt-6">
            <thead>
              <tr>
                <th>Cat. no.</th>
                <th>Item</th>
                <th>Why it&rsquo;s here</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {bom.map((l) => (
                <tr key={l.variantObj.code}>
                  <td>{l.variantObj.code}</td>
                  <td>
                    <Link
                      href={`/products/${l.product.category}/${l.product.slug}`}
                      className="link-meniscus"
                    >
                      {l.product.name}
                    </Link>
                    <span className="block font-mono text-[0.7rem] text-ink-faint">
                      {l.variantObj.capacity}
                    </span>
                  </td>
                  <td className="text-[0.78rem]">{l.why}</td>
                  <td className="font-mono">{l.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {addedAll ? (
              <Link href="/rfq" className="btn btn--flame">
                ✓ Added — open quote list
              </Link>
            ) : (
              <button onClick={addAll} className="btn btn--flame">
                Add all {bom.length} lines to quote list
              </button>
            )}
            <p className="text-[0.78rem] text-ink-faint">
              Quantities are editable on the quote list before you submit.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
