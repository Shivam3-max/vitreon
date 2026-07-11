import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Quality Assurance",
  description:
    "Seven documented checkpoints between raw tubing and your bench — the Vitreon QA process in full.",
};

const CHECKS = [
  {
    no: "01",
    name: "Raw glass verification",
    detail:
      "Each incoming tubing lot is sampled for coefficient of expansion (dilatometry) and hydrolytic resistance (ISO 719 grain test). Lots outside borosilicate 3.3 limits are rejected before they touch the shop floor — about 2 % are.",
    metric: "COE 3.3 ±0.1 ×10⁻⁶/K · HGB1",
  },
  {
    no: "02",
    name: "Dimensional gauging",
    detail:
      "Wall thickness, concentricity and outer diameter checked against pattern drawings with digital gauges at forming stations. Ground joints are lapped, then gauged against master cones and sockets.",
    metric: "Joint gauge fit ≤ 0.05 mm",
  },
  {
    no: "03",
    name: "Annealing verification",
    detail:
      "Every lehr run is temperature-logged through the 570 °C curve. Samples from each batch pass between crossed polarisers, where residual stress appears as birefringent colour — visible proof the batch will not crack in your autoclave.",
    metric: "Residual stress < 10 nm/cm path",
  },
  {
    no: "04",
    name: "Thermal shock sampling",
    detail:
      "Statistical samples cycle from 200 °C into 27 °C water. A single failure quarantines the production lot for 100 % re-inspection.",
    metric: "ΔT 173 °C survival, AQL 0.65",
  },
  {
    no: "05",
    name: "Gravimetric calibration",
    detail:
      "Volumetric instruments are calibrated with distilled water on 5-figure balances in our NABL-accredited ISO/IEC 17025 laboratory at a controlled 27.0 ±0.5 °C, with air buoyancy correction applied.",
    metric: "TUR ≥ 3:1 against class tolerance",
  },
  {
    no: "06",
    name: "Scale & marking durability",
    detail:
      "Enamel and stain graduations endure a 121 °C autoclave cycle series and an acid dip before a pattern is approved. Laser-scribed serials are permanent by construction.",
    metric: "500-cycle legibility test",
  },
  {
    no: "07",
    name: "Serialisation & release",
    detail:
      "Class A instruments receive a laser-etched serial; the measured value, uncertainty, operator and balance ID are written to the public verification registry at the moment of QC release. Then — and only then — the instrument ships.",
    metric: "100 % of Class A serialised",
  },
];

export default function QualityPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="spec-label spec-label--flame">Quality assurance</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        Seven checkpoints.{" "}
        <em className="font-serif-it">Zero folklore.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Quality systems fail in the gaps between documents. Ours is built as a
        chain of measured hand-offs — each step records a number, and the last
        number is published where you can read it.
      </p>

      <div className="mt-14 space-y-px border border-hairline bg-hairline">
        {CHECKS.map((c, i) => (
          <Reveal key={c.no} delay={i * 40}>
            <div className="grid gap-4 bg-white p-7 md:grid-cols-12 md:items-start">
              <span className="step-no md:col-span-1">{c.no}</span>
              <div className="md:col-span-7">
                <h2 className="text-lg font-medium">{c.name}</h2>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                  {c.detail}
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <p className="spec-label">Control limit</p>
                <p className="mt-1 font-mono text-[0.85rem] text-flame">
                  {c.metric}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
        <Link href="/certifications" className="group bg-white p-7 transition-colors hover:bg-flame-wash">
          <p className="spec-label spec-label--flame">Continue</p>
          <h3 className="mt-2 font-medium">Certifications & scopes →</h3>
        </Link>
        <Link href="/calibration" className="group bg-white p-7 transition-colors hover:bg-flame-wash">
          <p className="spec-label spec-label--flame">Continue</p>
          <h3 className="mt-2 font-medium">Inside the calibration lab →</h3>
        </Link>
        <Link href="/tools/verify" className="group bg-white p-7 transition-colors hover:bg-flame-wash">
          <p className="spec-label spec-label--flame">Continue</p>
          <h3 className="mt-2 font-medium">Verify a serial number →</h3>
        </Link>
      </div>
    </div>
  );
}
