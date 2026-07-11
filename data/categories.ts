import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "volumetric",
    name: "Volumetric Glassware",
    drawing: "volumetric-flask",
    tagline: "Class A precision, individually certified",
    description:
      "Flasks, burettes, pipettes and cylinders calibrated to ISO, DIN and ASTM tolerances in our NABL-accredited laboratory. Every Class A instrument carries a unique batch number traceable to a downloadable calibration certificate.",
  },
  {
    slug: "beakers-flasks",
    name: "Beakers & Flasks",
    drawing: "erlenmeyer",
    tagline: "The daily workhorses, built to survive the flame",
    description:
      "Low-form beakers, Erlenmeyers, round- and flat-bottom flasks in borosilicate 3.3 — annealed at 570 °C for thermal shock resistance from −70 °C to 500 °C.",
  },
  {
    slug: "condensers-distillation",
    name: "Condensers & Distillation",
    drawing: "condenser-liebig",
    tagline: "Interchangeable joints, leak-tight by design",
    description:
      "Liebig, Graham, Allihn and coil condensers, distillation heads, receivers and complete assemblies with precision-ground standard taper joints.",
  },
  {
    slug: "filtration-sintered",
    name: "Filtration & Sintered Ware",
    drawing: "buchner",
    tagline: "Porosity graded G0–G5, documented per disc",
    description:
      "Sintered glass crucibles, Buchner funnels, filter flasks and vacuum filtration assemblies with certified pore-size distribution.",
  },
  {
    slug: "bottles-storage",
    name: "Bottles & Storage",
    drawing: "bottle-media",
    tagline: "From reagent shelf to autoclave",
    description:
      "GL45 media bottles, reagent bottles with interchangeable stoppers, weighing bottles and desiccators — autoclavable and chemically inert.",
  },
  {
    slug: "tubes",
    name: "Tubes & Culture Ware",
    drawing: "test-tube",
    tagline: "Uniform wall, uniform results",
    description:
      "Test tubes, centrifuge tubes, culture tubes and NMR tubes drawn to tight wall-thickness tolerance for even heating and reliable spinning.",
  },
  {
    slug: "quartzware",
    name: "Quartzware",
    drawing: "crucible",
    tagline: "Fused silica for the hottest work",
    description:
      "Crucibles, dishes, tubes and cuvettes in 99.98 % fused quartz — continuous service to 1100 °C with near-zero thermal expansion.",
  },
  {
    slug: "porcelain",
    name: "Porcelain & Silica",
    drawing: "dish",
    tagline: "Glazed, ground and gravimetric-grade",
    description:
      "Porcelain crucibles, evaporating dishes, mortars & pestles and combustion boats, fired above 1300 °C for ash-free ignition work.",
  },
  {
    slug: "plasticware",
    name: "Plasticware",
    drawing: "bottle-reagent",
    tagline: "PP, HDPE and PTFE — QR-traceable",
    description:
      "Autoclavable polypropylene measuring ware, wash bottles, carboys and PTFE labware. Each moulded batch carries a QR code linking to its resin certificate.",
  },
  {
    slug: "hydrometers-thermometers",
    name: "Hydrometers & Thermometers",
    drawing: "hydrometer",
    tagline: "Read the physics directly",
    description:
      "Density hydrometers, alcoholometers, lactometers, Brix and API scales, plus mercury-free laboratory thermometers — all individually scale-checked.",
  },
  {
    slug: "instruments",
    name: "Laboratory Instruments",
    drawing: "hotplate",
    tagline: "Bench instruments that match the glass",
    description:
      "Magnetic stirrers, hotplates, water stills, Kjeldahl units and heating mantles engineered around our glassware's geometry.",
  },
  {
    slug: "educational",
    name: "Educational Equipment",
    drawing: "kit",
    tagline: "Complete labs for schools & colleges",
    description:
      "Curriculum-mapped chemistry, physics and biology kits — durable student-grade glassware with teacher guides and spare-part guarantees.",
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
