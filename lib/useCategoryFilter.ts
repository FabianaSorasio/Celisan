"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { parseCategoryFilter } from "@/lib/category-utils";
import type { CatalogCategoryFilter } from "@/lib/products";

/** Estado del filtro de categoría, sincronizado con el query param ?categoria=
 * de la página actual (no siempre "/"), para que funcione igual en /, /mayorista y /bares. */
export function useCategoryFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const selected = useMemo(
    () => parseCategoryFilter(searchParams.get("categoria")),
    [searchParams]
  );

  const setSelected = useCallback(
    (category: CatalogCategoryFilter) => {
      const params = new URLSearchParams(searchParams.toString());
      if (category === "Todas") {
        params.delete("categoria");
      } else {
        params.set("categoria", category);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [router, searchParams, pathname]
  );

  return { selected, setSelected };
}
