import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Magnet",
  description:
    "Magnet purifies plastic pyrolysis oil into clean precursor material: 76% less chloride, 67% less micro carbon residue, 53% lower acidity. Patent filed.",
  alternates: { canonical: "/technology/magnet" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
