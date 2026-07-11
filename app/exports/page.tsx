import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Global Exports",
  description:
    "72 countries, mixed-container consolidation, complete export documentation — how Vitreon glass travels.",
};

const REGIONS = [
  {
    name: "Africa",
    countries: 24,
    note: "Education tenders and hospital labs; Mombasa and Lagos are weekly lanes.",
  },
  {
    name: "Middle East",
    countries: 11,
    note: "Pharma QC and oil & gas laboratories; GSO conformity documentation handled.",
  },
  {
    name: "Southeast Asia",
    countries: 13,
    note: "Distributor networks and OEM programmes; consolidated LCL every fortnight.",
  },
  {
    name: "Europe",
    countries: 14,
    note: "OEM and private-label lines under CE technical files; REACH declarations on file.",
  },
  {
    name: "Latin America",
    countries: 7,
    note: "Growing distributor base; Spanish-language catalogues and COAs available.",
  },
  {
    name: "Oceania & other",
    countries: 3,
    note: "University and research supply through partner houses.",
  },
];

const DOCS = [
  "Commercial invoice & packing list",
  "Certificate of origin",
  "Batch calibration certificates (Class A lines)",
  "Material composition / REACH declaration",
  "Fumigation & phytosanitary (wooden crates)",
  "Insurance certificate (CIF/CIP)",
  "LC negotiation documents through our bankers",
];

export default function ExportsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">Global exports</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        {SITE.exportCountries} countries.{" "}
        <em className="font-serif-it">Zero paperwork left to you.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Since our first container in 2003, exports have grown into two-thirds
        of production. The export desk quotes in your Incoterm, consolidates
        mixed containers, and produces the full document set your customs
        broker expects.
      </p>

      <div className="mt-12 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
        {REGIONS.map((r) => (
          <div key={r.name} className="bg-white p-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-medium">{r.name}</h2>
              <span className="font-mono text-2xl text-flame">
                {r.countries}
              </span>
            </div>
            <p className="spec-label mt-0.5">countries</p>
            <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft">
              {r.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div className="border border-hairline bg-white p-8">
          <p className="spec-label">Documentation, standard with every shipment</p>
          <ul className="mt-4 space-y-2.5">
            {DOCS.map((d) => (
              <li key={d} className="flex gap-3 text-[0.9rem] text-ink-soft">
                <span className="mt-2 block h-px w-4 shrink-0 bg-flame" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between border border-hairline bg-white p-8">
          <div>
            <p className="spec-label">Packing philosophy</p>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Glass that survives 9,000 km of ocean and one enthusiastic
              forklift is a packaging problem, and we treat it as an
              engineering one: moulded-pulp cradles per product family,
              drop-tested master cartons, and a pre-shipment inspection bay
              where random crates are opened, photographed and re-sealed
              before container stuffing. Transit breakage across the last
              three years: 0.3 %.
            </p>
          </div>
          <Link href="/rfq" className="btn btn--flame mt-8 w-fit">
            Get an export quotation
          </Link>
        </div>
      </div>
    </div>
  );
}
