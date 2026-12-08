export type Pathway = {
  slug: "p2fuel" | "p2naphtha" | "p2marine" | "p2jet";
  code: string;
  name: string;
  tone: "amber" | "mint" | "sky";
  status: "Available today" | "In development";
  headline: string;
  description: string;
  body: string[];
  facts: { label: string; value: string }[];
  steps: string[];
  uses: string[];
  cta: string;
  topic: string;
  image: string;
};

export const pathways: Pathway[] = [
  {
    slug: "p2fuel",
    code: "P2F",
    name: "Plastic to Fuel",
    tone: "amber",
    status: "Available today",
    headline: "FuelMax: clean, drop-in light diesel oil from plastic waste.",
    description:
      "FuelMax is our LDO-grade precursor oil. Magnet removes the contaminants that stop pyrolysis oil from working in industrial equipment, so what remains behaves like the fuel it replaces.",
    body: [
      "FuelMax is made from mixed plastic waste that would otherwise reach landfills or incinerators. YieldBoost converts it to oil, and Magnet decontaminates that oil.",
      "The result is a drop-in substitute for LDO in boilers and furnaces, with 20 to 30% less fuel-related downtime, and a feed for refinery co-processing.",
    ],
    facts: [
      { label: "Flash point", value: "62°C" },
      { label: "Sulphur", value: "0.02%" },
      { label: "Carbon residue", value: "0.18%" },
      { label: "Calorific value", value: "10,870 kcal/kg" },
    ],
    steps: ["Plastic waste in", "YieldBoost pyrolysis", "Magnet purification", "FuelMax out"],
    uses: ["Boilers and furnaces", "Drop-in LDO substitution", "Refinery co-processing"],
    cta: "Discuss FuelMax",
    topic: "FuelMax",
    image: "/film/stage-4.jpg",
  },
  {
    slug: "p2naphtha",
    code: "P2N",
    name: "Plastic to Naphtha",
    tone: "mint",
    status: "Available today",
    headline: "NovaNaph: circular naphtha that takes plastic back to plastic.",
    description:
      "NovaNaph is our naphtha-grade precursor oil. It feeds refinery co-processing and petrochemical crackers, which turn it into the building blocks of new plastics.",
    body: [
      "Naphtha is where waste plastic rejoins the petrochemical chain. NovaNaph gives crackers and refiners a circular carbon source they can use alongside their existing feed.",
      "From the same stream we are developing the solvents, base oils and aviation fuel that sit further along the value chain.",
    ],
    facts: [
      { label: "Initial boiling point", value: "38°C" },
      { label: "50% recovery", value: "94°C" },
      { label: "Final boiling point", value: "140°C" },
      { label: "Test method", value: "ASTM D86" },
    ],
    steps: ["Plastic waste in", "YieldBoost pyrolysis", "Magnet purification", "NovaNaph cut"],
    uses: ["Refinery co-processing", "Petrochemical feedstock", "Circular plastics"],
    cta: "Discuss NovaNaph",
    topic: "NovaNaph",
    image: "/film/stage-5.jpg",
  },
  {
    slug: "p2marine",
    code: "P2M",
    name: "Plastic to Marine",
    tone: "sky",
    status: "Available today",
    headline: "Clean oil for marine fuel: MGO and VLSFO applications.",
    description:
      "Magnet-purified oil is clean and decontaminated enough to serve marine fuel applications, in MGO and VLSFO grades.",
    body: [
      "Marine operators need fuel that is low in sulphur, stable and free of the contaminants that foul engines and filters.",
      "Our purified oil brings those properties from a waste-plastic source, giving suppliers a lower-fossil option for MGO and VLSFO.",
    ],
    facts: [
      { label: "Sulphur", value: "0.02%" },
      { label: "Flash point", value: "62°C" },
      { label: "Ash", value: "Below 0.01%" },
      { label: "Water", value: "Below 0.01%" },
    ],
    steps: ["Plastic waste in", "YieldBoost pyrolysis", "Magnet purification", "Marine-grade oil out"],
    uses: ["MGO applications", "VLSFO applications", "Bunker supply chains"],
    cta: "Discuss marine fuel",
    topic: "Marine fuel",
    image: "/img/marine.jpg",
  },
  {
    slug: "p2jet",
    code: "P2J",
    name: "Plastic to Jet",
    tone: "sky",
    status: "In development",
    headline: "Sustainable aviation fuel from the plastic that was heading to landfill.",
    description:
      "SAF is the destination we are building toward. Further upgrading takes our clean precursors into the jet range, C8 to C16.",
    body: [
      "Aviation has few alternatives to liquid fuel. Waste plastic is a large, local, carbon-rich feedstock, and our precursor oils are already clean enough to upgrade.",
      "Additional processing of FuelMax and NovaNaph targets jet-range hydrocarbons for sustainable aviation fuel.",
    ],
    facts: [
      { label: "Target range", value: "C8 to C16" },
      { label: "Starting point", value: "Magnet-purified precursors" },
      { label: "Route", value: "Additional upgrading" },
    ],
    steps: ["Clean precursor oil", "Further upgrading", "Jet-range fraction", "SAF"],
    uses: ["Aviation fuel blending", "Recycled-carbon fuel route"],
    cta: "Discuss SAF",
    topic: "SAF",
    image: "/film/stage-6.jpg",
  },
];
