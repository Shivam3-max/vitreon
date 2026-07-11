import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Lab Tools",
  description:
    "Certificate verification, RFQ builder, tolerance lookup, joint finder, chemical compatibility and lab setup wizard — free working tools for laboratory professionals.",
};

const TOOLS = [
  {
    href: "/tools/verify",
    no: "01",
    name: "Certificate Verification Portal",
    tag: "Industry first",
    desc: "Type the serial etched on any Vitreon Class A instrument and read its live calibration record — measured value, uncertainty, operator and balance traceability. Built for audit day.",
  },
  {
    href: "/rfq",
    no: "02",
    name: "RFQ Quote Builder",
    tag: "Commerce",
    desc: "A cart that builds a quotation instead of a checkout. Collect SKUs and quantities from anywhere in the catalogue, submit one structured enquiry, get a formal quote within a working day.",
  },
  {
    href: "/tools/tolerance",
    no: "03",
    name: "Tolerance & Standards Lookup",
    tag: "Reference",
    desc: "Volumetric flask, burette, pipette or cylinder — pick capacity and class, get the ISO/DIN/ASTM tolerance in ±mL with the governing standard cited. Bookmark it.",
  },
  {
    href: "/tools/joints",
    no: "04",
    name: "Joint Size Finder",
    tag: "Reference",
    desc: "What NS 24/29 actually measures, whether your condenser fits your flask, and which adapter bridges the gap when it doesn't.",
  },
  {
    href: "/tools/compatibility",
    no: "05",
    name: "Chemical Compatibility Checker",
    tag: "Safety",
    desc: "Borosilicate 3.3, quartz, porcelain, PP and PTFE rated against 15 common reagents — with the failure chemistry explained, not just a traffic light.",
  },
  {
    href: "/tools/lab-wizard",
    no: "06",
    name: "Lab Setup Wizard",
    tag: "Planning",
    desc: "Setting up a school, QC or research lab? Four questions produce a complete itemised bill of materials, ready to submit as an RFQ.",
  },
  {
    href: "/products/volumetric/volumetric-flask-class-a",
    no: "07",
    name: "Instrument Anatomy Viewer",
    tag: "On product pages",
    desc: "Every product page carries an interactive technical drawing — tap the numbered points to see why each detail exists. Try it on our Class A flask.",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="spec-label spec-label--flame">Working instruments</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        Tools that work{" "}
        <em className="font-serif-it">whether or not you buy.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        A catalogue you can only read is a brochure. These are the seven
        working instruments we built into the site — free, no login, no email
        gate.
      </p>

      <div className="mt-12 space-y-px border border-hairline bg-hairline">
        {TOOLS.map((t, i) => (
          <Reveal key={t.href} delay={i * 60}>
            <Link
              href={t.href}
              className="group grid gap-4 bg-white p-7 transition-colors hover:bg-flame-wash md:grid-cols-12 md:items-center"
            >
              <span className="font-mono text-xl text-flame md:col-span-1">
                {t.no}
              </span>
              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-medium">{t.name}</h2>
                  <span className="border border-flame/30 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-flame">
                    {t.tag}
                  </span>
                </div>
                <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-ink-faint">
                  {t.desc}
                </p>
              </div>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-flame opacity-0 transition-opacity group-hover:opacity-100 md:col-span-3 md:text-right">
                Open →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
