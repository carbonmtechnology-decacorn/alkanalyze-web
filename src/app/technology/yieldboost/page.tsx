import TechPage from "@/components/TechPage";

export default function YieldBoostPage() {
  return (
    <TechPage
      image="/film/stage-2.jpg"
      chip="Process intelligence"
      title="YieldBoost: pyrolysis that adapts to the waste in front of it."
      lede="Mixed plastic is never the same twice. YieldBoost tunes the reactor to each feedstock, lifting oil yield to 70% where standard-condition chemical recycling returns 40 to 60%."
      stats={[
        { value: "70%", label: "oil yield from mixed plastic waste" },
        { value: "C5 to C20", label: "the hydrocarbon range it targets" },
        { value: "1M+", label: "process datapoints" },
        { value: "5,000+", label: "hours of first-principles R&D" },
      ]}
      featuresTitle="How YieldBoost works"
      features={[
        "Physics-informed kinetic models of how polymer chains crack",
        "Operating recommendations for heater setpoints and auger speed",
        "Soft sensors that estimate the hydrocarbon distribution, checked against direct analysis",
        "A target of valuable C5 to C20 hydrocarbons in the vapour",
        "Every run adds data that makes the next run better",
      ]}
      cta={{ label: "Talk about YieldBoost", topic: "Something else" }}
      links={[{ label: "See Magnet", href: "/technology/magnet" }]}
    />
  );
}
