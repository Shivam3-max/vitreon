export type Industry = {
  slug: string;
  name: string;
  headline: string;
  description: string;
  needs: string[];
  recommendedCategories: string[]; // category slugs
  proof: string;
};

export const industries: Industry[] = [
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical & Biotech",
    headline: "Audit-ready glass for GMP environments",
    description:
      "USP <31> compliant volumetric ware with individual certificates your QA team can verify online during an audit — no email chains, no scanned PDFs from three years ago. Amber lines for photosensitive APIs, Type I glass documentation for stability studies.",
    needs: [
      "USP <31>/<660> documentation on file",
      "Serialised instruments, online-verifiable",
      "Amber volumetric range for photosensitive work",
      "Change-control notification on process changes",
    ],
    recommendedCategories: ["volumetric", "bottles-storage", "instruments"],
    proof:
      "A top-5 Indian formulations exporter standardised 14 QC labs on our serialised Class A line after a single MHRA audit closed with zero glassware observations.",
  },
  {
    slug: "research",
    name: "Research Institutes",
    headline: "Instrument-grade glass for publishable numbers",
    description:
      "When your uncertainty budget is in the fourth decimal, glassware tolerance is not a footnote. Individually calibrated Class A ware with stated measured values — not just pass/fail — lets you tighten your error bars honestly.",
    needs: [
      "Measured-value certificates (not just compliance)",
      "Custom apparatus fabrication to drawing",
      "NMR and spectroscopy consumables",
      "Fast replacement of broken one-offs",
    ],
    recommendedCategories: ["volumetric", "condensers-distillation", "quartzware"],
    proof:
      "Our custom fabrication shop turns CAD drawings into working apparatus in 15 working days — CSIR and IIT workshops are our longest-standing accounts.",
  },
  {
    slug: "education",
    name: "Schools & Colleges",
    headline: "Complete labs, curriculum-mapped, breakage-covered",
    description:
      "From a single crate of starter glassware to a 12-bench senior secondary lab, our educational kits are mapped experiment-by-experiment to CBSE, ISC and state syllabi — with 10 % breakage cover in year one and guaranteed spare availability for five.",
    needs: [
      "Curriculum-mapped kit composition",
      "Tender documentation support",
      "Breakage cover and spares guarantee",
      "Teacher manuals and safety charts",
    ],
    recommendedCategories: ["educational", "beakers-flasks", "plasticware"],
    proof:
      "2,400+ school labs equipped across India and East Africa, including 340 government schools in a single state tender delivered in one academic term.",
  },
  {
    slug: "chemical",
    name: "Chemical & Industrial QC",
    headline: "Heavy-duty glass for round-the-clock benches",
    description:
      "Production QC labs run glassware harder than anyone. Heavy-wall patterns, PTFE keys that survive shift work, and consignment stock agreements that keep your bench supplied without purchase-order friction.",
    needs: [
      "Heavy-wall and bumper-guarded patterns",
      "Consignment / rate-contract supply",
      "Petroleum test glassware (IP/ASTM patterns)",
      "Distillation assemblies with spares",
    ],
    recommendedCategories: ["beakers-flasks", "condensers-distillation", "hydrometers-thermometers"],
    proof:
      "Rate contracts with three refinery labs have run continuously for over a decade — our ASTM distillation flasks are on their approved-make lists.",
  },
  {
    slug: "food-beverage",
    name: "Food & Beverage Testing",
    headline: "From dairy intake to distillery excise",
    description:
      "Lactometers at the milk dock, Brix hydrometers on the syrup line, Kjeldahl assemblies in the protein lab and alcoholometers the excise inspector recognises — all individually scale-checked.",
    needs: [
      "Excise-pattern alcoholometers",
      "Dairy and sugar-scale hydrometers",
      "Kjeldahl protein glassware & units",
      "Mercury-free thermometry",
    ],
    recommendedCategories: ["hydrometers-thermometers", "instruments", "volumetric"],
    proof:
      "Our alcoholometer sets are in daily use at 60+ distilleries and bottling plants; every instrument's scale check is on file and verifiable by serial number.",
  },
  {
    slug: "distributors",
    name: "Distributors & OEM",
    headline: "A catalogue you can build a business on",
    description:
      "3,200 SKUs, export documentation handled, private-label programmes with your branding fired into the glass — not stickered on. Protected territories and a dealer portal with live stock visibility.",
    needs: [
      "Private-label / OEM manufacturing",
      "Protected territory agreements",
      "Mixed-container export consolidation",
      "Marketing collateral & catalogue support",
    ],
    recommendedCategories: ["volumetric", "beakers-flasks", "plasticware"],
    proof:
      "48 distribution partners across 72 countries; our longest OEM relationship has carried a European brand's marque for 19 years.",
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
