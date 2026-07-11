import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Calibration Laboratory",
  description:
    "Inside the NABL-accredited ISO/IEC 17025 laboratory where every Vitreon Class A instrument earns its certificate.",
};

const CHAIN = [
  { level: "BIPM / SI kilogram", detail: "International definition" },
  { level: "NPL India reference standards", detail: "National metrology institute" },
  { level: "Our E2 reference weight set", detail: "Cert. NPL-2025-8841, recalibrated annually" },
  { level: "Five-figure balances (XPR205, MSA225)", detail: "Daily drift checks, quarterly service" },
  { level: "Your instrument's measured value", detail: "Published to the verification registry" },
];

export default function CalibrationPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">
        ISO/IEC 17025 · NABL scope CC-2214
      </p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        The room where glass{" "}
        <em className="font-serif-it">becomes an instrument.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Calibration is a measurement, and a measurement is only as good as its
        traceability chain. Ours runs unbroken from the SI kilogram to the
        serial etched on your flask.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="spec-label">Traceability chain</p>
          <div className="mt-5">
            {CHAIN.map((c, i) => (
              <div key={c.level} className="relative flex gap-5 pb-8 last:pb-0">
                {i < CHAIN.length - 1 && (
                  <span className="absolute left-[15px] top-8 h-full w-px bg-hairline-dark" />
                )}
                <span className="step-no relative z-10 bg-paper">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-medium">{c.level}</p>
                  <p className="mt-0.5 font-mono text-[0.72rem] text-ink-faint">
                    {c.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 md:col-span-6">
          <div className="border border-hairline bg-white p-7">
            <p className="spec-label">Method</p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
              Gravimetric, per ISO 4787: the instrument is weighed empty, then
              filled to the mark with distilled water at a recorded
              temperature. Mass, water density, air density and glass
              expansion combine to give volume with an uncertainty budget
              computed per instrument — not copied per template.
            </p>
          </div>
          <div className="border border-hairline bg-white p-7">
            <p className="spec-label">Environment</p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
              27.0 ±0.5 °C, logged continuously; balances on granite anti-vibration
              tables; water conductivity checked each session. The room is
              audited annually by NABL assessors and, more usefully, every day
              by physics.
            </p>
          </div>
          <div className="border border-hairline bg-white p-7">
            <p className="spec-label">Also calibrated here</p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
              Third-party glassware. If your lab needs existing instruments
              recalibrated with NABL-scope certificates, we run a service
              queue with a five-day turnaround.
            </p>
            <Link href="/contact" className="btn btn--sm mt-4">
              Ask about recalibration service
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-ink bg-white p-8">
        <div>
          <h2 className="text-xl font-medium">
            Every number this lab produces is public.
          </h2>
          <p className="mt-1 text-sm text-ink-faint">
            Serial in, certificate out — that is the whole interface.
          </p>
        </div>
        <Link href="/tools/verify" className="btn btn--flame">
          Open the verification portal
        </Link>
      </div>
    </div>
  );
}
