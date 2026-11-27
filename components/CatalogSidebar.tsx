"use client";

import type { CatalogCategoryFilter, ProductCategory } from "@/lib/products";

interface CatalogSidebarProps {
  selected: CatalogCategoryFilter;
  onSelect: (category: CatalogCategoryFilter) => void;
  /** Categorías a mostrar como filtro (ya resueltas según visibilidad), en el orden deseado. */
  categories: ProductCategory[];
}

export default function CatalogSidebar({
  selected,
  onSelect,
  categories,
}: CatalogSidebarProps) {
  const visibleCategories: CatalogCategoryFilter[] = ["Todas", ...categories];

  return (
    <nav
      className="flex flex-wrap justify-center gap-2 sm:gap-2.5"
      aria-label="Filtrar por categoría"
    >
      {visibleCategories.map((category) => {
        const active = selected === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`whitespace-nowrap px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              active
                ? "bg-olive text-cream shadow-sm"
                : "bg-white text-gray-700 border border-gray-200 hover:border-olive/40 hover:text-olive"
            }`}
          >
            {category}
          </button>
        );
      })}
    </nav>
  );
}
