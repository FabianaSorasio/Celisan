import { readJsonFromR2, saveJsonToR2 } from "@/lib/r2";
import { CATALOG_CATEGORIES, type ProductCategory } from "@/lib/products";

const R2_KEY = "data/category-visibility.json";

export type VisibilityLens = "publico" | "mayorista" | "bares";

export type CategoryVisibility = Record<ProductCategory, Record<VisibilityLens, boolean>>;

// Refleja el estado actual (hardcodeado) del sitio al momento de crear esta función,
// para que activar esta pantalla no cambie nada de un día para el otro.
const DEFAULT_HIDDEN_PUBLICO: string[] = [
  "Waffles con Cobertura",
  "Box Día de la Madre",
  "Pancakes By Giro",
  "Cafetería",
];
const DEFAULT_VISIBLE_MAYORISTA: string[] = [
  "Waffles Congelados",
  "Viandas Soy Sin Gluten",
  "Panificados y Pastas congeladas Soy Sin Gluten",
];
const DEFAULT_VISIBLE_BARES: string[] = [
  "Viandas Soy Sin Gluten",
  "Waffles Congelados",
  "Cafetería",
  "Productos Cresfood",
];

function buildDefaults(): CategoryVisibility {
  const categories = CATALOG_CATEGORIES.filter((c): c is ProductCategory => c !== "Todas");
  const result = {} as CategoryVisibility;
  for (const cat of categories) {
    result[cat] = {
      publico: !DEFAULT_HIDDEN_PUBLICO.includes(cat),
      mayorista: DEFAULT_VISIBLE_MAYORISTA.includes(cat),
      bares: DEFAULT_VISIBLE_BARES.includes(cat),
    };
  }
  return result;
}

/** Lee la config guardada y completa con default (visible=true, o el default de arriba) cualquier categoría nueva que falte. */
export async function getCategoryVisibility(): Promise<CategoryVisibility> {
  const defaults = buildDefaults();
  let stored: Partial<CategoryVisibility> | null = null;
  try {
    stored = await readJsonFromR2<Partial<CategoryVisibility>>(R2_KEY);
  } catch {
    // R2 no disponible — se usan los valores por defecto
  }
  if (!stored) return defaults;

  const categories = CATALOG_CATEGORIES.filter((c): c is ProductCategory => c !== "Todas");
  const merged = {} as CategoryVisibility;
  for (const cat of categories) {
    merged[cat] = stored[cat] ?? defaults[cat] ?? { publico: true, mayorista: true, bares: true };
  }
  return merged;
}

export async function saveCategoryVisibility(data: CategoryVisibility): Promise<void> {
  await saveJsonToR2(R2_KEY, data);
}

/** Categorías visibles para una "lente" (publico/mayorista/bares), en el orden de CATALOG_CATEGORIES. */
export function getVisibleCategories(
  config: CategoryVisibility,
  lens: VisibilityLens
): ProductCategory[] {
  return CATALOG_CATEGORIES.filter(
    (c): c is ProductCategory => c !== "Todas" && (config[c]?.[lens] ?? true)
  );
}
