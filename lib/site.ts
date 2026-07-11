export const SITE = {
  name: "Vitreon",
  legalName: "Vitreon Scientific Glassworks Pvt. Ltd.",
  tagline: "Precision you can verify.",
  founded: 1987,
  hq: "Ambala Cantt, Haryana, India — the historic home of Indian scientific glassblowing",
  email: "sales@vitreonscientific.com",
  phone: "+91 171 4600 288",
  exportCountries: 72,
  skus: 3200,
  certifications: [
    { code: "ISO 9001:2015", scope: "Quality management systems" },
    { code: "ISO/IEC 17025:2017", scope: "NABL-accredited calibration laboratory" },
    { code: "CE MARK", scope: "European conformity, volumetric lines" },
    { code: "GMP", scope: "Pharma-grade manufacturing practice" },
  ],
  standards: ["ISO 1042", "ISO 385", "ISO 648", "ISO 4788", "DIN 12680", "ASTM E288", "ASTM E287", "USP <31>"],
} as const;
