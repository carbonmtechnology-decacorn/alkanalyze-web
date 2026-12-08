export type Stage = {
  id: string;
  /** Short name used in the progress rail. */
  name: string;
  /** Carbon-chain note shown beside the headline. */
  chain: string;
  title: string;
  body: string;
  /** Plain facts that sit under the body copy. */
  facts?: string[];
  inDevelopment?: boolean;
  /** Where the stage links to. */
  href: string;
  linkLabel: string;
};

export const stages: Stage[] = [
  {
    id: "waste",
    name: "Waste",
    chain: "Polymer chains thousands of carbons long",
    title: "Plastic nobody wants.",
    body: "Multilayer packaging, films and mixed polyethylene, polypropylene and polystyrene. This is the low-value plastic that would otherwise end up in landfills or incinerators. We treat it as a carbon source.",
    facts: ["MLP", "PE", "PP", "PS"],
    href: "/technology",
    linkLabel: "How we process it",
  },
  {
    id: "yieldboost",
    name: "YieldBoost",
    chain: "Long chains crack into liquid-range hydrocarbons",
    title: "Pyrolysis that adapts.",
    body: "YieldBoost tunes reactor conditions as the waste mix changes, so more of every tonne leaves as oil. Each run feeds the next.",
    facts: ["70% oil yield", "1M+ process datapoints"],
    href: "/technology/yieldboost",
    linkLabel: "Inside YieldBoost",
  },
  {
    id: "magnet",
    name: "Magnet",
    chain: "Contaminants out, hydrocarbons kept",
    title: "Clean oil, by design.",
    body: "Magnet is our patent-filed purification platform. It strips the contaminants that keep pyrolysis oil out of real applications and standardises what is left.",
    facts: ["76% less chloride", "67% less carbon residue"],
    href: "/technology/magnet",
    linkLabel: "Inside Magnet",
  },
  {
    id: "precursors",
    name: "Precursors",
    chain: "C5 to C20 liquid hydrocarbons",
    title: "FuelMax and NovaNaph.",
    body: "Magnet gives us precursor materials in LDO and naphtha grades. Today they work as drop-in substitutes and refinery co-processing feed for LDO and naphtha, and as marine fuel in MGO and VLSFO applications.",
    facts: ["LDO", "Naphtha", "MGO", "VLSFO"],
    href: "/applications",
    linkLabel: "See applications",
  },
  {
    id: "specialty",
    name: "Specialty chemicals",
    chain: "Tightly cut, tightly controlled fractions",
    title: "Specialty chemicals, made from waste.",
    body: "Additional processing turns our precursors into solvents, oligomers and lubricant-range base oils: the ingredients inside paints, coatings and industrial formulations.",
    facts: ["Solvents D40 to D100", "Base oils", "Oligomers"],
    inDevelopment: true,
    href: "/specialty-chemicals",
    linkLabel: "Specialty chemicals",
  },
  {
    id: "saf",
    name: "SAF",
    chain: "Jet range, C8 to C16",
    title: "Sustainable aviation fuel.",
    body: "Further upgrading of the same precursors targets the jet range. Plastic that was heading to landfill, flying again as fuel.",
    facts: ["Jet-range hydrocarbons"],
    inDevelopment: true,
    href: "/pathways/p2jet",
    linkLabel: "SAF programme",
  },
];

export const proofPoints = [
  { value: "70%", label: "oil yield from mixed plastic waste" },
  { value: "1M+", label: "process datapoints behind YieldBoost" },
  { value: "5,000+", label: "hours of first-principles R&D" },
  { value: "Patent filed", label: "for Magnet purification" },
];

/** Measured third-party results, Macana Labs (NABL accredited). */
export const magnetResults = [
  { name: "Chloride", unit: "mg/kg", before: 147, after: 35, change: "76% lower" },
  { name: "Sulphur", unit: "wt%", before: 0.028, after: 0.016, change: "43% lower" },
  { name: "Micro carbon residue", unit: "wt%", before: 0.67, after: 0.22, change: "67% lower" },
  { name: "Acidity (TAN)", unit: "mg KOH/g", before: 0.62, after: 0.29, change: "53% lower" },
];

export const today = [
  {
    name: "LDO",
    title: "Drop-in light diesel oil",
    body: "FuelMax replaces light diesel oil in boilers and furnaces and works as a co-processing feed.",
    fact: "62°C flash point",
    href: "/pathways/p2fuel",
  },
  {
    name: "Naphtha",
    title: "Circular naphtha",
    body: "NovaNaph is a naphtha-grade feedstock for refinery co-processing and petrochemical use.",
    fact: "38 to 140°C boiling range",
    href: "/pathways/p2naphtha",
  },
  {
    name: "Marine",
    title: "MGO and VLSFO",
    body: "Clean, decontaminated oil for marine fuel applications.",
    fact: "0.02% sulphur",
    href: "/pathways/p2marine",
  },
];

/**
 * Generated film assets. Flip these to true when the files exist in public/film:
 *  - stills:  stage-1.jpg ... stage-6.jpg
 *  - hero:    hero.mp4 (looping clip behind the hero headline)
 *  - video:   process.mp4 (all six stages in one clip, scrubbed with scroll)
 * While false, the page runs on the code-drawn carbon-chain animation alone.
 */
export const filmAssets = { stills: true, hero: true, video: false } as const;
