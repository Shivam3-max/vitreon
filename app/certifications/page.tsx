import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "ISO 9001:2015, ISO/IEC 17025:2017 NABL, CE and GMP — scopes, certificate numbers and what each actually covers.",
};

const CERTS = [
  {
    code: "ISO 9001:2015",
    body: "TÜV SÜD South Asia",
    ref: "Cert. 99 100 22417",
    scope:
      "Design, manufacture and supply of laboratory glassware, plasticware and scientific instruments.",
    covers:
      "The management system: documented processes, corrective action, supplier control, traceability of every production lot.",
  },
  {
    code: "ISO/IEC 17025:2017",
    body: "NABL (National Accreditation Board for Testing & Calibration Laboratories)",
    ref: "Scope CC-2214",
    scope:
      "Calibration of volumetric glassware 1 mL–2000 mL and density hydrometers, gravimetric method.",
    covers:
      "The calibration laboratory itself — this is what makes our certificates metrologically meaningful rather than decorative. Uncertainty budgets, inter-lab comparisons and NPL-traceable reference standards are audited annually.",
  },
  {
    code: "CE Marking",
    body: "Self-declared per EU directives, files audited by notified body",
    ref: "Technical file VTN-CE-2021",
    scope: "Volumetric product lines and electrical bench instruments.",
    covers:
      "European conformity for measuring-container directives (volumetric ware) and LVD/EMC for instruments.",
  },
  {
    code: "GMP Compliance",
    body: "Audited by customer QA teams (schedule on request)",
    ref: "Site master file available under NDA",
    scope: "Manufacturing practice for pharma-destined glassware.",
    covers:
      "Change control with customer notification, batch records, cleaning validation of packing lines — the paperwork your own GMP auditors will ask us for.",
  },
];

export default function CertificationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">Certifications</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        What each certificate{" "}
        <em className="font-serif-it">actually covers.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Certification logos are wallpaper until you read the scope line. Here
        are ours, scopes included, with the certificate numbers your vendor
        qualification team needs.
      </p>

      <div className="mt-12 space-y-px border border-hairline bg-hairline">
        {CERTS.map((c) => (
          <div key={c.code} className="grid gap-6 bg-white p-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xl text-flame">{c.code}</h2>
              <p className="mt-2 text-sm text-ink-soft">{c.body}</p>
              <p className="mt-1 font-mono text-[0.72rem] text-ink-faint">
                {c.ref}
              </p>
            </div>
            <div className="md:col-span-8">
              <p className="spec-label">Scope</p>
              <p className="mt-1 text-[0.9rem] text-ink">{c.scope}</p>
              <p className="spec-label mt-4">What it means for you</p>
              <p className="mt-1 text-[0.9rem] leading-relaxed text-ink-soft">
                {c.covers}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-ink bg-white p-8">
        <div>
          <h2 className="text-xl font-medium">
            Need certificate copies for vendor qualification?
          </h2>
          <p className="mt-1 text-sm text-ink-faint">
            PDF copies, site master file and audit scheduling — one email to{" "}
            {SITE.email}.
          </p>
        </div>
        <Link href="/contact" className="btn btn--flame">
          Request the compliance pack
        </Link>
      </div>
    </div>
  );
}
