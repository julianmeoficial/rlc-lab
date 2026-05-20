import type { Metadata } from "next";
import { LandingView } from "@/views/LandingView";

export const metadata: Metadata = {
  title: "RLC Simulator — Simulador de circuitos en AC",
  description:
    "Explora ecuaciones diferenciales, impedancia y resonancia en un circuito RLC serie con casos reales de ingeniería.",
};

export default function HomePage() {
  return <LandingView />;
}
