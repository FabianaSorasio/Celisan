"use client";

import CatalogSidebar from "@/components/CatalogSidebar";
import { useCategoryFilter } from "@/lib/useCategoryFilter";
import type { ProductCategory } from "@/lib/products";

interface CategoryTopNavProps {
  categories: ProductCategory[];
}

/** Filtro de categorías para mostrar arriba de todo en /mayorista y /bares,
 * en reemplazo de la navegación "Inicio/Productos" que no aplica ahí. */
export default function CategoryTopNav({ categories }: CategoryTopNavProps) {
  const { selected, setSelected } = useCategoryFilter();
  return (
    <div className="mb-6 pb-4 border-b border-gray-200">
      <CatalogSidebar selected={selected} onSelect={setSelected} categories={categories} />
    </div>
  );
}
