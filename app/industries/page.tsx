import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/data/industries";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Laboratory glassware programmes for pharma, research, education, chemical QC, food & beverage and distribution partners.",
};

export default function IndustriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="spec-label spec-label--flame">Who we equip</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        Six industries, six different{" "}
        <em className="font-serif-it">definitions of trust.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        A pharma auditor, a school principal and a refinery QC head do not buy
        glass the same way. We built a programme for each.
      </p>

      <div className="mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
        {industries.map((ind, i) => (
          <Reveal key={ind.slug} delay={(i % 2) * 80}>
            <Link
              href={`/industries/${ind.slug}`}
              className="group block h-full bg-white p-8 transition-colors hover:bg-flame-wash"
            >
              <span className="font-mono text-[0.7rem] text-flame">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 text-2xl font-semibold">{ind.name}</h2>
              <p className="font-serif-it mt-1 text-lg text-flame">
                {ind.headline}
              </p>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-faint">
                {ind.description.slice(0, 150)}…
              </p>
              <span className="mt-5 inline-block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-flame opacity-0 transition-opacity group-hover:opacity-100">
                Programme details →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
