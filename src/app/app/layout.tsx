import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simulador RLC — Dashboard",
  description:
    "Panel de simulación del circuito RLC en AC: parámetros, ecuaciones, gráficas y casos reales.",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return children;
}
