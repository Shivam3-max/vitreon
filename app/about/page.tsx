import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vitreon Scientific Glassworks — four decades of Ambala glassblowing craft, industrialised without being hollowed out.",
};

const TIMELINE = [
  {
    year: "1987",
    event:
      "Founded as a six-person lampwork shop in Ambala Cantt, supplying burettes to Punjab University laboratories.",
  },
  {
    year: "1994",
    event:
      "First automated forming line commissioned; catalogue crosses 200 SKUs.",
  },
  {
    year: "2003",
    event:
      "First export container — school glassware to Kenya. The export desk has not been quiet since.",
  },
  {
    year: "2009",
    event: "ISO 9001 certification; in-house calibration laboratory established.",
  },
  {
    year: "2015",
    event:
      "NABL accreditation to ISO/IEC 17025 — our certificates become metrology, not marketing.",
  },
  {
    year: "2019",
    event:
      "Laser serialisation line commissioned; every Class A instrument becomes individually traceable.",
  },
  {
    year: "2024",
    event:
      "The public verification registry goes live — the industry's first customer-queryable calibration database.",
  },
  {
    year: "Today",
    event: `${SITE.skus.toLocaleString()} SKUs, ${SITE.exportCountries} countries, and the same rule the founder set: if the number on the glass can't be defended, the glass doesn't ship.`,
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">About Vitreon</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        Craft, industrialised —{" "}
        <em className="font-serif-it">not hollowed out.</em>
      </h1>
      <div className="mt-8 grid gap-10 md:grid-cols-12">
        <div className="space-y-5 leading-relaxed text-ink-soft md:col-span-7">
          <p>
            Ambala has been India&rsquo;s scientific glassblowing town since
            the 1940s, when instrument makers displaced by Partition settled
            around its railway junction and started pulling glass. Vitreon
            began four decades later as one of its smallest workshops — six
            people, one lathe, and a contract for university burettes.
          </p>
          <p>
            What we industrialised was the process. What we refused to
            industrialise was the standard: a piece of volumetric glassware is
            a measuring instrument, and an instrument whose stated accuracy
            cannot be defended is a lie with a graduation mark. That
            conviction eventually became our calibration laboratory, then our
            NABL accreditation, then the serialisation line, and finally the
            public registry where any customer can check any serial we have
            ever issued.
          </p>
          <p>
            Today the third generation runs the works. The lampwork stations
            still sit forty metres from the five-figure balances — craft and
            metrology within shouting distance, which is roughly our entire
            management philosophy.
          </p>
        </div>
        <div className="md:col-span-5">
          <div className="border border-hairline bg-white p-7">
            <p className="spec-label">At a glance</p>
            <dl className="mt-4 space-y-3">
              {[
                ["Founded", String(SITE.founded)],
                ["Headquarters", "Ambala Cantt, Haryana, India"],
                ["Catalogue", `${SITE.skus.toLocaleString()} SKUs`],
                ["Export reach", `${SITE.exportCountries} countries`],
                ["Accreditations", SITE.certifications.map((c) => c.code).join(" · ")],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-hairline pb-2">
                  <dt className="spec-label">{k}</dt>
                  <dd className="text-right font-mono text-[0.78rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <p className="spec-label spec-label--flame">Timeline</p>
        <div className="mt-6">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 40}>
              <div className="grid gap-2 border-b border-hairline py-5 md:grid-cols-12">
                <p className="font-mono text-lg text-flame md:col-span-2">
                  {t.year}
                </p>
                <p className="text-[0.95rem] leading-relaxed text-ink-soft md:col-span-10">
                  {t.event}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-14 flex flex-wrap gap-3">
        <Link href="/quality" className="btn btn--flame">
          How we work
        </Link>
        <Link href="/clients" className="btn">
          Who we work with
        </Link>
      </div>
    </div>
  );
}
