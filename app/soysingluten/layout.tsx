import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Celisan | Viandas, panificación y pastas congeladas Soy Sin Gluten",
  description:
    "En Celisan encontrás productos Soy Sin Gluten congelados: viandas, panificación, pastas y empanadas sin gluten. Opciones para cafeterías, bares, eventos, fiestas y catering. Retiro coordinado por WhatsApp en San Francisco.",
};

export default function SoySinGlutenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
