import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Clients & Testimonials",
  description:
    "Pharma QC labs, research institutes, school networks and OEM partners — who standardises on Vitreon and why.",
};

const SEGMENTS = [
  { n: "220+", l: "pharma & biotech QC labs" },
  { n: "2,400+", l: "school and college laboratories" },
  { n: "48", l: "distribution partners worldwide" },
  { n: "19 yrs", l: "longest continuous OEM contract" },
];

const STORIES = [
  {
    quote:
      "Their serial-number portal ended a five-year argument with our auditors. We pull the certificate live, in the meeting, and the observation closes itself.",
    who: "Head of Quality Control",
    org: "Top-5 Indian formulations exporter · 14 sites standardised",
  },
  {
    quote:
      "We counted breakage for one term before switching. Their student-grade wall thickness halved our replacement budget, and the crate packaging means nothing arrives in shards.",
    who: "Head of Department, Chemistry",
    org: "National school network · 62 laboratories",
  },
  {
    quote:
      "Nineteen years of OEM supply and the joint tolerances have never drifted. Our brand goes on their glass because their glass never embarrasses our brand.",
    who: "Managing Director",
    org: "European laboratory equipment brand",
  },
  {
    quote:
      "The custom shop turned our sketch of a jacketed receiver into a working piece in twelve days. The second one, a year later, matched the first to the millimetre.",
    who: "Principal Investigator",
    org: "CSIR laboratory, process chemistry group",
  },
  {
    quote:
      "Rate-contract supply for a refinery lab means 2 a.m. breakage calls. Their consignment stock at our stores has answered every one for eight years.",
    who: "Laboratory Superintendent",
    org: "Public-sector refinery, western India",
  },
  {
    quote:
      "As a distributor, what sells Vitreon for me is the verification portal. I let the customer scan the serial in front of me. No other brand in my bag can do that.",
    who: "Proprietor",
    org: "Scientific supplies house, East Africa",
  },
];

export default function ClientsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="spec-label spec-label--flame">Clients</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        Trust, <em className="font-serif-it">on the record.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        We publish what customers say with their roles attached, and we can
        arrange reference calls for serious procurement — ask the export desk.
      </p>

      <div className="mt-12 grid grid-cols-2 gap-px border border-hairline bg-hairline md:grid-cols-4">
        {SEGMENTS.map((s) => (
          <div key={s.l} className="bg-white p-7 text-center">
            <p className="font-mono text-3xl text-flame">{s.n}</p>
            <p className="spec-label mt-2">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {STORIES.map((s, i) => (
          <Reveal key={i} delay={(i % 2) * 80}>
            <figure className="flex h-full flex-col border-l-2 border-flame bg-white p-8">
              <blockquote className="font-serif-it flex-1 text-xl leading-relaxed">
                &ldquo;{s.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-medium">{s.who}</p>
                <p className="spec-label mt-0.5">{s.org}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-ink bg-white p-8">
        <div>
          <h2 className="text-xl font-medium">Procurement due diligence?</h2>
          <p className="mt-1 text-sm text-ink-faint">
            Reference calls, sample lots and audit visits arranged within a week.
          </p>
        </div>
        <Link href="/contact" className="btn btn--flame">
          Talk to the export desk
        </Link>
      </div>
    </div>
  );
}
