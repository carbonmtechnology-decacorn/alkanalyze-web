import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CarbonM FuelMax Technology",
    short_name: "CarbonM",
    description: "Plastic waste, rebuilt as specialty chemicals and sustainable aviation fuel",
    start_url: "/",
    display: "standalone",
    background_color: "#04110c",
    theme_color: "#04110c",
    icons: [{ src: "/carbonm-logo.png", sizes: "any", type: "image/png" }],
  };
}
