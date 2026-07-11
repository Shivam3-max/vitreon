export type Resource = {
  slug: string;
  title: string;
  category: "Standards" | "Care & Use" | "Buying Guide";
  readMinutes: number;
  excerpt: string;
  body: { heading: string; text: string }[];
};

export const resources: Resource[] = [
  {
    slug: "class-a-vs-class-b",
    title: "Class A vs Class B: what the letter on your glassware actually buys you",
    category: "Standards",
    readMinutes: 6,
    excerpt:
      "The class letter is a tolerance contract. Here is what it means numerically, when Class B is genuinely good enough, and when it quietly ruins your results.",
    body: [
      {
        heading: "The tolerance contract",
        text: "Class A and Class B are defined in the ISO standards for each instrument type (ISO 1042 for flasks, ISO 385 for burettes, ISO 648 for pipettes). Class B tolerance is exactly twice Class A. A 100 mL Class A flask is guaranteed within ±0.10 mL; its Class B twin within ±0.20 mL. Neither is 'more accurate glass' — they are different guarantees from the same production line, separated by calibration effort and verification.",
      },
      {
        heading: "When Class B is the right call",
        text: "Preparing rinse solutions, rough dilutions, teaching labs, and any step whose error is swamped by a later gravimetric or instrumental measurement. Buying Class A for these is spending money on decimal places you will never read.",
      },
      {
        heading: "When Class A is non-negotiable",
        text: "Preparing standards for titration or calibration curves, pharmacopoeial assays (USP <31> explicitly requires Class A), and any measurement feeding an uncertainty budget. The tolerance term propagates into every result downstream — a Class B flask can double your combined uncertainty before you have pipetted anything.",
      },
      {
        heading: "The Vitreon difference",
        text: "Our Class A instruments do not just meet the tolerance band — each carries its measured value on a serialised certificate. Knowing your flask contains 100.021 mL, not just '100 ± 0.10', lets careful labs correct systematically and tighten budgets further.",
      },
    ],
  },
  {
    slug: "borosilicate-33-explained",
    title: "Borosilicate 3.3, explained: why the expansion coefficient is the whole story",
    category: "Standards",
    readMinutes: 7,
    excerpt:
      "The '3.3' is a thermal expansion coefficient, and it is the single number behind thermal shock resistance, chemical durability and why your flask survives the flame.",
    body: [
      {
        heading: "What 3.3 means",
        text: "Borosilicate 3.3 (ISO 3585) has a linear thermal expansion coefficient of 3.3 × 10⁻⁶ K⁻¹ — about a third of soda-lime glass. When one side of the wall is hot and the other cold, the stress generated is proportional to that coefficient. Lower expansion, lower stress, no crack. That is the entire magic trick.",
      },
      {
        heading: "Chemical durability",
        text: "The same B₂O₃-rich network that expands little also resists hydrolytic attack: borosilicate 3.3 is hydrolytic class HGB1 (ISO 719), releasing microgram-level alkali per gram of glass. For trace analysis this matters more than thermal performance — it is why stability samples live in Type I glass.",
      },
      {
        heading: "Its two real enemies",
        text: "Hydrofluoric acid at any concentration and hot concentrated alkali both dissolve the silica network itself. No borosilicate grade survives them — use PTFE or PP instead. Hot phosphoric acid above ~150 °C is the third, slower enemy.",
      },
      {
        heading: "Annealing: the invisible quality step",
        text: "Glass that cools unevenly traps internal stress that later becomes a spontaneous crack. Every Vitreon piece passes through a 570 °C annealing lehr on a logged temperature curve, and samples from each lot are checked between crossed polarisers where residual stress glows visibly.",
      },
    ],
  },
  {
    slug: "reading-a-meniscus",
    title: "Reading a meniscus correctly: the 30-second skill that fixes titration scatter",
    category: "Care & Use",
    readMinutes: 4,
    excerpt:
      "Half the 'random' scatter in student titrations is parallax. The fix costs nothing and takes one habit change.",
    body: [
      {
        heading: "Eye level or nothing",
        text: "The graduation ring on a flask and the scale lines on a burette are calibrated for a sight-line perpendicular to the instrument. Read from above and you overshoot; from below, you undershoot — by up to 0.2 mL on a 50 mL burette. Bring your eye to the mark, or the mark to your eye.",
      },
      {
        heading: "The bottom of the curve",
        text: "For clear liquids, set the lowest point of the meniscus tangent to the top edge of the graduation line. For opaque liquids (permanganate, milk), read the top edge instead — and be consistent across a series.",
      },
      {
        heading: "Use the Schellbach stripe",
        text: "Burettes with a Schellbach stripe show the meniscus as a pinched hourglass where the stripe's reflection narrows — an unmistakable reading point that removes most operator-to-operator variation. Order any Vitreon burette with suffix -SB.",
      },
      {
        heading: "A card behind the glass",
        text: "A white card with a thick black band, held so the band sits just below the meniscus, darkens the curve edge and makes the tangent point obvious even in poor light. Every Vitreon burette ships with one.",
      },
    ],
  },
  {
    slug: "cleaning-volumetric-glassware",
    title: "Cleaning volumetric glassware without destroying its calibration",
    category: "Care & Use",
    readMinutes: 6,
    excerpt:
      "Chromic acid is obsolete, dishwashers are riskier than they look, and a 300 °C drying oven will quietly re-anneal your tolerances away.",
    body: [
      {
        heading: "The cardinal rule: no heat",
        text: "Volumetric glassware is calibrated at a reference temperature. Drying above 150 °C relaxes the glass enough to shift volume measurably — a Class A flask dried at 300 °C repeatedly can drift outside tolerance. Air-dry volumetric ware, or use a drying cabinet below 60 °C. Ovens are for beakers.",
      },
      {
        heading: "Daily cleaning",
        text: "Warm laboratory detergent solution immediately after use, before residues dry. A water-break test tells you when you are done: pour water down the wall — if it sheets evenly without beading, the surface is grease-free and your meniscus will sit true.",
      },
      {
        heading: "Stubborn residues",
        text: "Alkaline lab cleaners (short contact, rinse thoroughly — see our compatibility checker) handle grease; dilute nitric or hydrochloric acid handles metal deposits and water stain. Chromic acid mixtures are effective but carcinogenic and environmentally banned in most jurisdictions — modern peroxydisulfate cleaners match them without the chromium.",
      },
      {
        heading: "PTFE stopcocks",
        text: "Never soak assembled PTFE keys in strong alkali — the barrel etches microscopically and the key seizes. Disassemble, clean parts separately, reassemble finger-tight. No grease, ever: grease is a contamination source and PTFE does not need it.",
      },
    ],
  },
  {
    slug: "autoclaving-labware",
    title: "Autoclaving glass and plastic labware: what survives, what warps, what explodes",
    category: "Care & Use",
    readMinutes: 5,
    excerpt:
      "121 °C at 15 psi is gentle for borosilicate and violent for the wrong plastic. A materials-honest guide to the steam cycle.",
    body: [
      {
        heading: "Glass: loosen everything",
        text: "Borosilicate 3.3 shrugs off autoclave temperatures — the danger is trapped pressure. Loosen GL45 caps a full turn, remove stoppers from volumetric flasks, never autoclave a sealed vessel. A closed 1 L bottle at 121 °C is a pressure vessel you did not design.",
      },
      {
        heading: "Plastics: know your resin",
        text: "PP and PTFE autoclave safely at 121 °C. LDPE wash bottles and most HDPE deform — wash and chemically disinfect instead. Our PP ware is rated for 20+ cycles; the moulded QR code survives and remains scannable throughout.",
      },
      {
        heading: "Volumetric ware caveat",
        text: "Occasional autoclaving of Class A volumetric ware is acceptable; the cycle peaks below annealing-relevant temperatures. What kills calibration is the drying oven afterwards. Autoclave, then air-dry — never 'just quickly' oven-dry at 200 °C.",
      },
    ],
  },
  {
    slug: "choosing-a-condenser",
    title: "Liebig, Graham or Allihn? Choosing the right condenser geometry",
    category: "Buying Guide",
    readMinutes: 5,
    excerpt:
      "Three classic geometries, three different jobs. Matching condenser to boiling point and orientation is a five-minute decision that prevents lost solvent and flooded benches.",
    body: [
      {
        heading: "Liebig: distillation default",
        text: "The straight-jacket Liebig has modest surface area but an unobstructed bore — condensate drains cleanly at any angle, making it the standard for downward distillation. For solvents boiling above ~80 °C, a 250–400 mm Liebig is all you need.",
      },
      {
        heading: "Graham: cold-trap performance, vertical only",
        text: "The coiled inner path multiplies surface area, catching low boilers (ether, DCM, pentane) a Liebig lets through. But the coil traps liquid in horizontal use — Graham condensers belong upright, as reflux or receiving condensers, never on a distillation arm.",
      },
      {
        heading: "Allihn: reflux workhorse",
        text: "Bulbs give area without trapping condensate in vertical orientation — the classic reflux and Soxhlet condenser. Condensate rains reliably back into the flask, and the bulbs slow vapour enough to stop flooding at vigorous boil.",
      },
      {
        heading: "Sizing rule of thumb",
        text: "Jacket length ≥ 10 mm per °C below 100 of the solvent's boiling point, then round up. Distilling DCM (40 °C)? That is 600 mm of Liebig — or a 300 mm Graham doing the same job in half the height.",
      },
    ],
  },
  {
    slug: "equipping-a-school-lab",
    title: "Equipping a school chemistry lab: a bill-of-materials approach",
    category: "Buying Guide",
    readMinutes: 8,
    excerpt:
      "A 12-bench senior secondary lab, itemised: what to buy per bench, what to buy per lab, and where breakage actually happens.",
    body: [
      {
        heading: "Think per-bench, then per-lab",
        text: "Per bench of two students: 6 beakers (spread 50–500 mL), 4 conical flasks, 2 measuring cylinders, a burette with stand, 2 pipettes with filler, a funnel, 12 test tubes with rack and holder, a wash bottle, glass rods and a spirit lamp or access to a hotplate. Per lab: reagent bottles in bulk, desiccator, distillation kit, balance access and demonstration glassware.",
      },
      {
        heading: "Where breakage happens",
        text: "Our replacement-order data across 2,400 school labs is unambiguous: test tubes, 10 mL measuring cylinders and 100 mL beakers account for 70 % of annual breakage. Order these at 2× initial quantity — the crate price beats emergency reorders and the lab never stalls mid-term.",
      },
      {
        heading: "Student grade vs Class B",
        text: "Students do not need Class B accuracy for salt analysis — they need glass that survives being dropped into a sink. Student-grade ware with thicker walls costs less and lasts longer. Reserve one Class B volumetric set per bench for the titration term.",
      },
      {
        heading: "Use the Lab Setup Wizard",
        text: "Our wizard turns bench count and syllabus into a complete itemised bill of materials with crate-level pricing in about two minutes, ready to attach to a tender or send as an RFQ.",
      },
    ],
  },
  {
    slug: "understanding-calibration-certificates",
    title: "How to actually read a calibration certificate (and spot a fake one)",
    category: "Standards",
    readMinutes: 7,
    excerpt:
      "Measured value, uncertainty, traceability chain: the three lines that matter, and the red flags auditors look for.",
    body: [
      {
        heading: "The three lines that matter",
        text: "A real calibration certificate states (1) the measured value — not just 'PASS'; (2) the expanded uncertainty with coverage factor (k=2 means ~95 % confidence); (3) the traceability chain — which balance, which reference weights, which national laboratory certified them. Missing any of the three, you are holding a compliance letter, not a calibration certificate.",
      },
      {
        heading: "Uncertainty must beat tolerance",
        text: "The calibration uncertainty should be at most a third of the instrument's tolerance (the TUR rule). A 100 mL Class A flask at ±0.10 mL needs measurement uncertainty near ±0.03 mL or better. A certificate quoting ±0.08 mL uncertainty on that flask technically proves nothing.",
      },
      {
        heading: "Red flags",
        text: "Identical measured values across a batch (real measurements scatter), round numbers everywhere, no serial number linking paper to glass, a 'certificate' with no accreditation scope. Auditors check whether the paper could survive a phone call to the issuing lab.",
      },
      {
        heading: "Verification as a feature",
        text: "Every serialised Vitreon instrument can be verified at vitreon — enter the serial, see the live record: measured value, uncertainty, operator, balance and its NPL-traceable certificate number. Your auditor does not have to take paper on faith, and neither do you.",
      },
    ],
  },
  {
    slug: "volumetric-temperature-effects",
    title: "Temperature and volumetric accuracy: when 3 °C costs you a decimal place",
    category: "Standards",
    readMinutes: 5,
    excerpt:
      "Glassware is calibrated at a reference temperature. Work far from it and both the glass and the liquid conspire against your fourth decimal.",
    body: [
      {
        heading: "Two expansion effects, one direction",
        text: "Water expands ~0.021 % per °C near room temperature; borosilicate ~0.001 %. The liquid dominates: 100 mL of water measured at 30 °C in a flask calibrated at 20 °C is short by roughly 0.21 mL — twice the Class A tolerance, from temperature alone.",
      },
      {
        heading: "Why Indian-market glass is calibrated at 27 °C",
        text: "IS standards specify 27 °C reference to match tropical lab reality; ISO uses 20 °C. Mixing glassware calibrated to different references inside one method introduces a systematic bias. Check the etched reference temperature — every Vitreon instrument states it beside the capacity.",
      },
      {
        heading: "Practical rules",
        text: "Let solutions equilibrate to room temperature before final dilution; never make up to the mark with warm liquid; for work at the fourth decimal, apply the correction table in our certificate portal or weigh instead of measuring.",
      },
    ],
  },
  {
    slug: "hydrometer-accuracy-guide",
    title: "Getting honest readings from a hydrometer: temperature, surface tension and technique",
    category: "Care & Use",
    readMinutes: 5,
    excerpt:
      "A hydrometer is a precision instrument pretending to be simple. Three systematic errors cause almost all wrong readings.",
    body: [
      {
        heading: "Temperature first",
        text: "Density changes ~0.02–0.05 % per °C for most aqueous solutions. Read the sample temperature with a real thermometer, not the room's, and apply the scale's stated reference (20 °C or 27 °C). Combined hydrometer-thermometer instruments exist precisely for this.",
      },
      {
        heading: "The meniscus climbs the stem",
        text: "Surface tension pulls liquid up the stem; scales are calibrated for reading at the flat liquid surface, sighting through from below the plane. A greasy stem exaggerates the climb — clean with ethanol, dry, and never touch the stem below the scale.",
      },
      {
        heading: "Spin it",
        text: "A gentle spin as you release the instrument shakes off adhering bubbles — an attached bubble reads the density measurably low. Wait for the float to settle dead-still before reading; in viscous samples that takes a full minute.",
      },
    ],
  },
];

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
