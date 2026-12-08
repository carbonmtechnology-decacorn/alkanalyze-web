import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "YieldBoost",
  description:
    "YieldBoost tunes plastic pyrolysis to each feedstock and reaches 70% oil yield, using physics-informed models and process data.",
  alternates: { canonical: "/technology/yieldboost" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
