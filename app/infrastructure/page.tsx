import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "26,000 m² in Ambala: forming lines, annealing lehrs, a NABL calibration laboratory and a custom fabrication shop.",
};

const AREAS = [
  {
    name: "Forming & lampwork hall",
    size: "9,200 m²",
    detail:
      "Automated forming lines for high-volume patterns run alongside forty lampwork stations — because a Kjeldahl flask and a precision-bore burette are not made the same way. Glass moves from tubing store to formed ware without leaving climate control.",
  },
  {
    name: "Annealing lehrs",
    size: "4 continuous lehrs",
    detail:
      "Conveyor lehrs with logged multi-zone profiles carry every formed piece through the 570 °C stress-relief curve. The log ties to the lot number; the lot number ties to your delivery.",
  },
  {
    name: "Calibration laboratory",
    size: "ISO/IEC 17025 · NABL CC-2214",
    detail:
      "A 27.0 ±0.5 °C controlled room housing five-figure balances, reference weights with NPL-traceable certificates and the automated dosing rigs that gravimetrically calibrate every Class A instrument.",
  },
  {
    name: "Graduation & marking",
    size: "12 laser + screen lines",
    detail:
      "Laser scribing for permanent scales and serials; ceramic enamel screen printing for high-contrast graduations, fired to survive 500 autoclave cycles.",
  },
  {
    name: "Custom fabrication shop",
    size: "15 working days, drawing to dispatch",
    detail:
      "Master glassblowers translate CAD drawings and paper sketches into working apparatus — jacketed reactors, custom manifolds, one-off replacements for discontinued instruments.",
  },
  {
    name: "Export packing & warehouse",
    size: "6,800 m²",
    detail:
      "Moulded-pulp and foam packing engineered per product family. Mixed-container consolidation, pre-shipment inspection bay and documentation office under one roof.",
  },
];

export default function InfrastructurePage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="spec-label spec-label--flame">Infrastructure</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        26,000 m² of{" "}
        <em className="font-serif-it">controlled process.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Ambala has blown scientific glass since the 1940s; our works carries
        that craft on an industrial spine. Six areas, one uninterrupted chain
        of custody from tubing to crate.
      </p>

      <div className="mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
        {AREAS.map((a, i) => (
          <Reveal key={a.name} delay={(i % 2) * 80}>
            <div className="h-full bg-white p-8">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-medium">{a.name}</h2>
                <span className="whitespace-nowrap font-mono text-[0.72rem] text-flame">
                  {a.size}
                </span>
              </div>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                {a.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 border-l-2 border-flame bg-flame-wash p-8">
        <p className="spec-label spec-label--flame">Visit us</p>
        <p className="font-serif-it mt-2 max-w-2xl text-2xl leading-relaxed">
          Customer audits are welcome — most guests want to see the polariser
          bench and stay for the lampwork.
        </p>
        <Link href="/contact" className="btn btn--flame mt-6">
          Schedule a plant visit
        </Link>
      </div>
    </div>
  );
}
