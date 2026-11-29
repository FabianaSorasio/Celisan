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
    <div className="sticky top-[4.25rem] z-40 -mx-4 sm:-mx-6 px-4 sm:px-6 mb-6 pb-4 pt-3 bg-cream border-b border-gray-200">
      <CatalogSidebar selected={selected} onSelect={setSelected} categories={categories} />
    </div>
  );
}
