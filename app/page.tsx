import Link from "next/link";
import { SITE } from "@/lib/site";
import { categories } from "@/data/categories";
import { featuredProducts } from "@/data/products";
import TechnicalDrawing from "@/components/TechnicalDrawing";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

const TOOLS = [
  {
    href: "/tools/verify",
    no: "01",
    name: "Certificate Verification",
    desc: "Enter any serial number etched on a Vitreon instrument and see its live calibration record — measured value, uncertainty, operator, balance traceability.",
    badge: "Industry first",
  },
  {
    href: "/rfq",
    no: "02",
    name: "RFQ Quote Builder",
    desc: "Build a quotation the way B2B actually buys: add SKUs and quantities across the catalogue, submit one structured enquiry.",
  },
  {
    href: "/tools/tolerance",
    no: "03",
    name: "Tolerance Lookup",
    desc: "Instrument, capacity, class — get the ISO/DIN/ASTM tolerance in ±mL instantly, with the standard cited.",
  },
  {
    href: "/tools/joints",
    no: "04",
    name: "Joint Size Finder",
    desc: "Decode NS 14/23 vs 24/29, check compatibility, find the adapter that bridges what you own to what you need.",
  },
  {
    href: "/tools/compatibility",
    no: "05",
    name: "Compatibility Checker",
    desc: "Borosilicate, quartz, porcelain, PP or PTFE against 15 common reagents — with the failure modes explained.",
  },
  {
    href: "/tools/lab-wizard",
    no: "06",
    name: "Lab Setup Wizard",
    desc: "Answer four questions, receive a complete bill of materials for your lab — ready to send as an RFQ.",
  },
] as const;

const TICKER = [
  "ISO 9001:2015 CERTIFIED",
  "ISO/IEC 17025:2017 NABL CALIBRATION",
  "DIN · ASTM · USP COMPLIANT",
  "EXPORTING TO 72 COUNTRIES",
  "EST. 1987 · AMBALA, INDIA",
  "EVERY CLASS A INSTRUMENT SERIALISED",
  "BOROSILICATE 3.3 · ISO 3585",
];

const STEPS = [
  {
    no: "01",
    name: "Raw glass audit",
    desc: "Every tubing lot is verified for expansion coefficient and hydrolytic class before it enters the shop floor.",
  },
  {
    no: "02",
    name: "Forming & annealing",
    desc: "Lampwork and automated forming, then a logged 570 °C annealing curve. Samples checked under crossed polarisers.",
  },
  {
    no: "03",
    name: "Calibration",
    desc: "Gravimetric calibration on 5-figure balances in our NABL-accredited ISO/IEC 17025 laboratory, at controlled 27 °C.",
  },
  {
    no: "04",
    name: "Serialisation",
    desc: "Class A instruments are laser-etched with a unique serial and the measured value is published to the verification portal.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Their serial-number portal ended a five-year argument with our auditors. We pull the certificate live, in the meeting.",
    who: "QC Head, top-5 Indian formulations exporter",
  },
  {
    quote:
      "We switched our entire teaching stock after counting breakage for one term. The student-grade wall thickness is simply different.",
    who: "HOD Chemistry, Delhi Public School network",
  },
  {
    quote:
      "Nineteen years of OEM supply and the joint tolerances have never drifted. That is why our brand stays on their glass.",
    who: "Managing Director, European labware brand",
  },
];

export default function Home() {
  return (
    <>
      {/* ————— HERO ————— */}
      <section className="relative overflow-hidden">
        <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-14 md:grid-cols-12 md:pb-24 md:pt-20">
          <div className="md:col-span-7">
            <p className="spec-label spec-label--flame rise rise-1">
              Est. {SITE.founded} · Ambala, India · ISO 9001:2015 · ISO/IEC 17025
            </p>
            <h1 className="display-tight rise rise-2 mt-5 text-5xl font-semibold md:text-7xl">
              Precision you can{" "}
              <em className="font-serif-it text-flame">verify.</em>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Laboratory glassware is a promise about numbers. We are the only
              manufacturer that lets you check the promise: every Class A
              instrument we ship carries a serial you can look up — measured
              value, uncertainty and traceability, live.
            </p>
            <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
              <Link href="/products" className="btn btn--flame">
                Browse catalogue
              </Link>
              <Link href="/tools/verify" className="btn">
                Verify a certificate
              </Link>
            </div>
            <div className="rise rise-5 mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-hairline pt-6">
              {[
                [`${SITE.exportCountries}`, "countries served"],
                [`${SITE.skus.toLocaleString()}`, "catalogue SKUs"],
                [`${new Date().getFullYear() - SITE.founded}`, "years of glass"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-mono text-2xl text-ink md:text-3xl">{n}</p>
                  <p className="spec-label mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* annotated hero drawing */}
          <div className="relative hidden md:col-span-5 md:block">
            <div className="relative mx-auto h-[420px] w-[315px] text-ink">
              <TechnicalDrawing
                kind="volumetric-flask"
                animate
                className="h-full w-full"
                strokeWidth={1.1}
                title="Volumetric flask, Class A — technical drawing"
              />
              {/* dimension annotations */}
              <div className="absolute left-[72%] top-[34%] flex items-center gap-2">
                <span className="block h-px w-8 bg-flame" />
                <span className="font-mono text-[0.65rem] text-flame">
                  ring mark · ±0.10 mL
                </span>
              </div>
              <div className="absolute left-[68%] top-[6%] flex items-center gap-2">
                <span className="block h-px w-10 bg-ink-faint" />
                <span className="font-mono text-[0.65rem] text-ink-faint">
                  NS 14/23
                </span>
              </div>
              <div className="absolute bottom-[8%] left-[74%] flex items-center gap-2">
                <span className="block h-px w-6 bg-ink-faint" />
                <span className="font-mono text-[0.65rem] text-ink-faint">
                  SN VTN-A-240113
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="tick-strip w-full" />
      </section>

      {/* ————— TRUST TICKER ————— */}
      <div className="hairline-b overflow-hidden bg-white py-3">
        <div className="ticker-track flex w-max gap-12">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="spec-label whitespace-nowrap">
              {t} <span className="text-flame">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ————— CATEGORY GRID ————— */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <p className="spec-label spec-label--flame">The catalogue</p>
          <h2 className="display-tight mt-3 max-w-2xl text-3xl font-semibold md:text-5xl">
            Twelve families.{" "}
            <em className="font-serif-it">Every bench covered.</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-px border border-hairline bg-hairline md:grid-cols-4">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}`}
              className="group relative bg-white p-6 transition-colors hover:bg-flame-wash"
            >
              <span className="font-mono text-[0.65rem] text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mx-auto my-4 h-24 w-20 text-ink-soft transition-colors group-hover:text-flame">
                <TechnicalDrawing kind={c.drawing} className="h-full w-full" />
              </div>
              <h3 className="text-sm font-medium leading-snug">{c.name}</h3>
              <p className="mt-1 text-[0.72rem] leading-relaxed text-ink-faint">
                {c.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ————— VERIFICATION BAND ————— */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <Reveal>
            <p className="spec-label" style={{ color: "var(--flame-bright)" }}>
              Industry first
            </p>
            <h2 className="display-tight mt-3 text-3xl font-semibold md:text-5xl">
              &ldquo;ISO certified&rdquo; is a claim.
              <br />
              <em className="font-serif-it text-flame-bright">
                This is a lookup.
              </em>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-paper/70">
              Every Class A instrument leaves Ambala with a laser-etched serial
              number. Type it into our portal and the calibration record
              appears: the measured value, the expanded uncertainty, the
              operator, the balance and its NPL-traceable certificate. Hand it
              to your auditor. We&rsquo;ll wait.
            </p>
            <Link href="/tools/verify" className="btn btn--flame mt-8">
              Try it — serial VTN-A-240113
            </Link>
          </Reveal>
          <Reveal delay={150}>
            <div className="border border-paper/20 bg-paper/5 p-8 font-mono text-[0.8rem] leading-loose">
              <p className="text-paper/50">$ verify VTN-A-240113</p>
              <p className="mt-3">
                <span className="text-paper/50">product</span> — Volumetric
                Flask, Class A, 100 mL
              </p>
              <p>
                <span className="text-paper/50">measured</span> —{" "}
                <span className="text-flame-bright">100.021 mL</span>{" "}
                <span className="text-paper/50">(tol. ±0.10)</span>
              </p>
              <p>
                <span className="text-paper/50">uncertainty</span> — ±0.012 mL
                (k=2)
              </p>
              <p>
                <span className="text-paper/50">balance</span> — Mettler XPR205
                · NPL-2025-8841
              </p>
              <p className="mt-3" style={{ color: "#4ade80" }}>
                ✓ RECORD VERIFIED · NABL SCOPE CC-2214
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ————— TOOLS ————— */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <p className="spec-label spec-label--flame">Working instruments</p>
          <h2 className="display-tight mt-3 max-w-2xl text-3xl font-semibold md:text-5xl">
            A site that <em className="font-serif-it">works like a lab.</em>
          </h2>
          <p className="mt-4 max-w-xl text-ink-soft">
            Six tools no glassware catalogue has bothered to build. Bookmark
            them — they work whether or not you ever buy from us.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
          {TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group bg-white p-7 transition-colors hover:bg-flame-wash"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.7rem] text-flame">
                  {t.no}
                </span>
                {"badge" in t && t.badge && (
                  <span className="border border-flame/30 bg-white px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-flame">
                    {t.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-medium">{t.name}</h3>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-faint">
                {t.desc}
              </p>
              <span className="mt-5 inline-block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-flame opacity-0 transition-opacity group-hover:opacity-100">
                Open tool →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ————— FEATURED PRODUCTS ————— */}
      <section className="hairline-t hairline-b bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="spec-label spec-label--flame">Bench references</p>
              <h2 className="display-tight mt-3 text-3xl font-semibold md:text-5xl">
                The instruments labs{" "}
                <em className="font-serif-it">standardise on.</em>
              </h2>
            </div>
            <Link href="/products" className="btn btn--ghost">
              Full catalogue
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.slice(0, 8).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ————— PROCESS ————— */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <p className="spec-label spec-label--flame">
            How trust is manufactured
          </p>
          <h2 className="display-tight mt-3 max-w-3xl text-3xl font-semibold md:text-5xl">
            From tubing lot to{" "}
            <em className="font-serif-it">verifiable serial</em> in four
            documented steps.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 100}>
              <div className="border-t-2 border-ink pt-5">
                <span className="step-no">{s.no}</span>
                <h3 className="mt-4 font-medium">{s.name}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-faint">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link href="/quality" className="btn">
            Read the full QA process
          </Link>
        </Reveal>
      </section>

      {/* ————— TESTIMONIALS ————— */}
      <section className="bg-flame-wash py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="spec-label spec-label--flame">On the record</p>
          </Reveal>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 120}>
                <figure className="flex h-full flex-col border-l-2 border-flame pl-6">
                  <blockquote className="font-serif-it flex-1 text-xl leading-relaxed text-ink">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="spec-label mt-5">{t.who}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————— CLOSING CTA ————— */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <Reveal>
          <h2 className="display-tight mx-auto max-w-3xl text-4xl font-semibold md:text-6xl">
            Put a number on it —{" "}
            <em className="font-serif-it text-flame">then check ours.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-ink-soft">
            Build a quote list from 3,200 SKUs, or start with the lab wizard
            and let it build one for you.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/rfq" className="btn btn--flame">
              Start a quotation
            </Link>
            <Link href="/tools/lab-wizard" className="btn">
              Lab setup wizard
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
