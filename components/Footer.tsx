import Link from "next/link";
import { SITE } from "@/lib/site";
import { categories } from "@/data/categories";

const TOOL_LINKS = [
  { href: "/tools/verify", label: "Verify a certificate" },
  { href: "/rfq", label: "Request a quotation" },
  { href: "/tools/tolerance", label: "Tolerance lookup" },
  { href: "/tools/joints", label: "Joint size finder" },
  { href: "/tools/compatibility", label: "Compatibility checker" },
  { href: "/tools/lab-wizard", label: "Lab setup wizard" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About Vitreon" },
  { href: "/quality", label: "Quality assurance" },
  { href: "/certifications", label: "Certifications" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/calibration", label: "Calibration laboratory" },
  { href: "/exports", label: "Global exports" },
  { href: "/distributors", label: "Become a distributor" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="tick-strip--flame tick-strip" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-2xl font-semibold tracking-[-0.02em]">
              VITREON<span className="text-flame-bright">.</span>
            </p>
            <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/50">
              Scientific Glassworks · Est. {SITE.founded}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/70">
              Class A borosilicate 3.3 laboratory glassware, manufactured and
              calibrated in Ambala and dispatched to {SITE.exportCountries}{" "}
              countries. Every volumetric instrument ships with a
              batch-verifiable calibration certificate.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SITE.certifications.map((c) => (
                <span
                  key={c.code}
                  className="border border-paper/25 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-paper/70"
                >
                  {c.code}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/50">
              Products
            </p>
            <ul className="mt-4 space-y-2.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="text-sm text-paper/75 hover:text-white link-meniscus"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/50">
              Tools
            </p>
            <ul className="mt-4 space-y-2.5">
              {TOOL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-paper/75 hover:text-white link-meniscus"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/50">
              Company
            </p>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-paper/75 hover:text-white link-meniscus"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[0.72rem] leading-relaxed text-paper/50">
              {SITE.phone}
              <br />
              {SITE.email}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-paper/15 pt-6 md:flex-row">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/40">
            © {new Date().getFullYear()} {SITE.legalName}
          </p>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/40">
            {SITE.standards.join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
