import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "YieldBoost converts mixed plastic waste to oil at 70% yield. Magnet purifies it into clean FuelMax and NovaNaph precursors for specialty chemicals and SAF.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
