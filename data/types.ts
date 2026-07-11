export type DrawingKind =
  | "volumetric-flask"
  | "beaker"
  | "erlenmeyer"
  | "rbf"
  | "cylinder"
  | "burette"
  | "pipette"
  | "test-tube"
  | "condenser-liebig"
  | "condenser-coil"
  | "funnel"
  | "sep-funnel"
  | "buchner"
  | "bottle-reagent"
  | "bottle-media"
  | "desiccator"
  | "crucible"
  | "dish"
  | "watch-glass"
  | "kjeldahl"
  | "dropper"
  | "hydrometer"
  | "thermometer"
  | "hotplate"
  | "still"
  | "kit"
  | "tube-glass"
  | "stopcock";

export type Variant = {
  code: string;
  capacity: string;
  cls?: "A" | "B" | "—";
  tolerance?: string;
  graduation?: string;
  joint?: string;
  pack: number;
};

export type Product = {
  slug: string;
  sku: string;
  name: string;
  category: string;
  drawing: DrawingKind;
  blurb: string;
  description: string;
  material: string;
  standards: string[];
  features: string[];
  variants: Variant[];
  certifiable?: boolean; // ships with batch calibration certificate
  featured?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  drawing: DrawingKind;
  tagline: string;
  description: string;
};
