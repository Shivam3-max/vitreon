/* ————— Tolerance lookup data (ISO/DIN/ASTM Class A & B) ————— */

export type ToleranceRow = {
  capacity: number; // mL
  classA: number; // ± mL
  classB: number; // ± mL
};

export type ToleranceTable = {
  id: string;
  instrument: string;
  standard: string;
  note: string;
  rows: ToleranceRow[];
};

export const toleranceTables: ToleranceTable[] = [
  {
    id: "volumetric-flask",
    instrument: "Volumetric flask (TC/IN)",
    standard: "ISO 1042 / ASTM E288",
    note: "Calibrated to contain at reference temperature 27 °C (IS) / 20 °C (ISO).",
    rows: [
      { capacity: 1, classA: 0.01, classB: 0.02 },
      { capacity: 2, classA: 0.015, classB: 0.03 },
      { capacity: 5, classA: 0.025, classB: 0.05 },
      { capacity: 10, classA: 0.025, classB: 0.05 },
      { capacity: 25, classA: 0.04, classB: 0.08 },
      { capacity: 50, classA: 0.06, classB: 0.12 },
      { capacity: 100, classA: 0.1, classB: 0.2 },
      { capacity: 250, classA: 0.15, classB: 0.3 },
      { capacity: 500, classA: 0.25, classB: 0.5 },
      { capacity: 1000, classA: 0.4, classB: 0.8 },
      { capacity: 2000, classA: 0.6, classB: 1.2 },
    ],
  },
  {
    id: "burette",
    instrument: "Burette (TD/EX)",
    standard: "ISO 385 / ASTM E287",
    note: "Delivery tolerance over total capacity; observe 30 s waiting time for Class A.",
    rows: [
      { capacity: 5, classA: 0.01, classB: 0.02 },
      { capacity: 10, classA: 0.02, classB: 0.05 },
      { capacity: 25, classA: 0.03, classB: 0.06 },
      { capacity: 50, classA: 0.05, classB: 0.1 },
      { capacity: 100, classA: 0.1, classB: 0.2 },
    ],
  },
  {
    id: "pipette",
    instrument: "One-mark pipette (TD/EX)",
    standard: "ISO 648 / ASTM E969",
    note: "Gravity delivery; outflow time limits apply per class.",
    rows: [
      { capacity: 1, classA: 0.008, classB: 0.015 },
      { capacity: 2, classA: 0.01, classB: 0.02 },
      { capacity: 5, classA: 0.015, classB: 0.03 },
      { capacity: 10, classA: 0.02, classB: 0.04 },
      { capacity: 20, classA: 0.03, classB: 0.06 },
      { capacity: 25, classA: 0.03, classB: 0.06 },
      { capacity: 50, classA: 0.05, classB: 0.1 },
      { capacity: 100, classA: 0.08, classB: 0.16 },
    ],
  },
  {
    id: "cylinder",
    instrument: "Measuring cylinder (TC/IN)",
    standard: "ISO 4788 / ASTM E1272",
    note: "Tall form, calibrated to contain.",
    rows: [
      { capacity: 5, classA: 0.05, classB: 0.1 },
      { capacity: 10, classA: 0.1, classB: 0.2 },
      { capacity: 25, classA: 0.25, classB: 0.5 },
      { capacity: 50, classA: 0.25, classB: 0.5 },
      { capacity: 100, classA: 0.5, classB: 1.0 },
      { capacity: 250, classA: 1.0, classB: 2.0 },
      { capacity: 500, classA: 2.5, classB: 5.0 },
      { capacity: 1000, classA: 5.0, classB: 10.0 },
      { capacity: 2000, classA: 10.0, classB: 20.0 },
    ],
  },
];

/* ————— Joint size registry ————— */

export type Joint = {
  code: string;
  diameter: number; // large-end mm
  length: number; // mm
  typicalUse: string;
};

export const joints: Joint[] = [
  { code: "NS 7/16", diameter: 7.5, length: 16, typicalUse: "Micro flasks, micro stoppers" },
  { code: "NS 10/19", diameter: 10, length: 19, typicalUse: "Small volumetric flasks, thermometer pockets" },
  { code: "NS 12/21", diameter: 12.5, length: 21, typicalUse: "50 mL volumetric flasks, small adapters" },
  { code: "NS 14/23", diameter: 14.5, length: 23, typicalUse: "Thermometer sockets, 50–100 mL flasks, micro-scale kits" },
  { code: "NS 19/26", diameter: 18.8, length: 26, typicalUse: "Mid-size flasks, separating funnels, UK-pattern kits" },
  { code: "NS 24/29", diameter: 24, length: 29, typicalUse: "The workhorse: RBFs, condensers, adapters (EU pattern)" },
  { code: "NS 29/32", diameter: 29.2, length: 32, typicalUse: "Large flasks, iodine flasks, sep funnels (EU large)" },
  { code: "NS 34/35", diameter: 34.5, length: 35, typicalUse: "Wide-mouth reagent bottles, large heads" },
  { code: "NS 45/40", diameter: 45, length: 40, typicalUse: "Wide-mouth storage, resin kettles" },
  { code: "NS 60/46", diameter: 60, length: 46, typicalUse: "Very wide bottles, desiccator taps" },
];

/* joints are compatible only when codes match exactly; adapters bridge sizes */
export const adapterBridges: { from: string; to: string; sku: string }[] = [
  { from: "NS 14/23", to: "NS 24/29", sku: "VTN-311 (expansion adapter)" },
  { from: "NS 19/26", to: "NS 24/29", sku: "VTN-311 (expansion adapter)" },
  { from: "NS 24/29", to: "NS 29/32", sku: "VTN-311 (expansion adapter)" },
  { from: "NS 24/29", to: "NS 14/23", sku: "VTN-311 (reduction adapter)" },
  { from: "NS 29/32", to: "NS 24/29", sku: "VTN-311 (reduction adapter)" },
  { from: "NS 24/29", to: "NS 19/26", sku: "VTN-311 (reduction adapter)" },
];

/* ————— Chemical compatibility matrix ————— */

export type Material = {
  id: string;
  name: string;
  maxTemp: string;
};

export const materials: Material[] = [
  { id: "boro", name: "Borosilicate 3.3", maxTemp: "500 °C (450 °C sustained)" },
  { id: "quartz", name: "Fused quartz", maxTemp: "1100 °C sustained" },
  { id: "porcelain", name: "Glazed porcelain", maxTemp: "1050 °C ignition" },
  { id: "pp", name: "Polypropylene (PP)", maxTemp: "121 °C autoclave / 135 °C brief" },
  { id: "ptfe", name: "PTFE", maxTemp: "250 °C sustained" },
];

export type CompatRating = "excellent" | "good" | "limited" | "avoid";

export type ChemicalRow = {
  chemical: string;
  ratings: Record<string, CompatRating>; // material id → rating
  note?: string;
};

export const compatibility: ChemicalRow[] = [
  {
    chemical: "Hydrochloric acid (conc.)",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "excellent", pp: "good", ptfe: "excellent" },
  },
  {
    chemical: "Sulfuric acid (conc., hot)",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "good", pp: "avoid", ptfe: "excellent" },
    note: "Hot concentrated H₂SO₄ attacks PP rapidly.",
  },
  {
    chemical: "Nitric acid (conc.)",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "excellent", pp: "limited", ptfe: "excellent" },
  },
  {
    chemical: "Hydrofluoric acid (any conc.)",
    ratings: { boro: "avoid", quartz: "avoid", porcelain: "avoid", pp: "good", ptfe: "excellent" },
    note: "HF dissolves all silicate materials — glass, quartz and porcelain are never acceptable.",
  },
  {
    chemical: "Phosphoric acid (hot, >100 °C)",
    ratings: { boro: "limited", quartz: "limited", porcelain: "good", pp: "good", ptfe: "excellent" },
    note: "Hot phosphoric etches borosilicate above ~150 °C.",
  },
  {
    chemical: "Sodium hydroxide (conc., hot)",
    ratings: { boro: "limited", quartz: "avoid", porcelain: "limited", pp: "excellent", ptfe: "excellent" },
    note: "Hot strong alkali dissolves silica; use PP or PTFE. Cold dilute NaOH in glass is acceptable for short contact.",
  },
  {
    chemical: "Ammonia solution",
    ratings: { boro: "good", quartz: "good", porcelain: "good", pp: "excellent", ptfe: "excellent" },
  },
  {
    chemical: "Acetone / ketones",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "excellent", pp: "limited", ptfe: "excellent" },
  },
  {
    chemical: "Chloroform / chlorinated solvents",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "excellent", pp: "avoid", ptfe: "excellent" },
  },
  {
    chemical: "Toluene / aromatics",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "excellent", pp: "limited", ptfe: "excellent" },
  },
  {
    chemical: "Ethanol / alcohols",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "excellent", pp: "excellent", ptfe: "excellent" },
  },
  {
    chemical: "Hydrogen peroxide (30 %)",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "good", pp: "good", ptfe: "excellent" },
  },
  {
    chemical: "Aqua regia",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "good", pp: "avoid", ptfe: "excellent" },
  },
  {
    chemical: "DMSO / polar aprotics",
    ratings: { boro: "excellent", quartz: "excellent", porcelain: "excellent", pp: "limited", ptfe: "excellent" },
  },
  {
    chemical: "Molten salts / fusions",
    ratings: { boro: "avoid", quartz: "limited", porcelain: "limited", pp: "avoid", ptfe: "limited" },
    note: "Alkaline fusions need nickel or zirconium crucibles; consult us for fusion work.",
  },
];

/* ————— Mock certificate database (verification portal) ————— */

export type Certificate = {
  serial: string;
  sku: string;
  product: string;
  capacity: string;
  cls: "A" | "B";
  nominal: number; // mL
  measured: number; // mL
  tolerance: number; // ± mL
  uncertainty: string;
  calibratedOn: string;
  operator: string;
  balance: string;
};

export const certificates: Certificate[] = [
  {
    serial: "VTN-A-240113",
    sku: "VTN-101-100",
    product: "Volumetric Flask, Class A",
    capacity: "100 mL",
    cls: "A",
    nominal: 100,
    measured: 100.021,
    tolerance: 0.1,
    uncertainty: "±0.012 mL (k=2)",
    calibratedOn: "2026-03-14",
    operator: "QC-07 · R. Sharma",
    balance: "Mettler XPR205 (5-fig), cert. NPL-2025-8841",
  },
  {
    serial: "VTN-A-240857",
    sku: "VTN-110-50",
    product: "Burette, Class A, PTFE Key",
    capacity: "50 mL",
    cls: "A",
    nominal: 50,
    measured: 49.987,
    tolerance: 0.05,
    uncertainty: "±0.008 mL (k=2)",
    calibratedOn: "2026-05-02",
    operator: "QC-03 · P. Verma",
    balance: "Mettler XPR205 (5-fig), cert. NPL-2025-8841",
  },
  {
    serial: "VTN-A-241002",
    sku: "VTN-120-500",
    product: "Measuring Cylinder, Class A, Hex Base",
    capacity: "500 mL",
    cls: "A",
    nominal: 500,
    measured: 500.94,
    tolerance: 2.5,
    uncertainty: "±0.31 mL (k=2)",
    calibratedOn: "2026-06-19",
    operator: "QC-07 · R. Sharma",
    balance: "Sartorius MSA225 (5-fig), cert. NPL-2026-0312",
  },
  {
    serial: "VTN-H-238841",
    sku: "VTN-1001-M50",
    product: "Density Hydrometer, L50 series",
    capacity: "1.000–1.050 g/mL",
    cls: "A",
    nominal: 1.025,
    measured: 1.0249,
    tolerance: 0.0005,
    uncertainty: "±0.0002 g/mL (k=2)",
    calibratedOn: "2026-01-28",
    operator: "QC-11 · S. Iqbal",
    balance: "Reference hydrometer set NPL-traceable",
  },
];

export function findCertificate(serial: string) {
  const norm = serial.trim().toUpperCase().replace(/\s+/g, "");
  return certificates.find((c) => c.serial === norm);
}

export const DEMO_SERIALS = certificates.map((c) => c.serial);
