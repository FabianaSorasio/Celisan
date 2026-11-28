export const CATALOG_CATEGORIES = [
  "Todas",
  "Box Día de la Madre",
  "Viandas Soy Sin Gluten",
  "Panificados y Pastas congeladas Soy Sin Gluten",
  "Waffles Congelados",
  "Waffles con Cobertura",
  "Postres individuales",
  "Desayunos y Meriendas",
  "Vianda Fiesta!",
  "Panificados y Pastas Miska",
  "Hamburguesas Veggie Plantario",
  "Pancakes By Giro",
  "Productos Cresfood",
  "Cafetería",
] as const;

export type CatalogCategoryFilter = (typeof CATALOG_CATEGORIES)[number];

export type ProductCategory = Exclude<CatalogCategoryFilter, "Todas">;

export interface ProductVariant {
  nombre: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: ProductCategory;
  /** Categorías adicionales (además de la principal). El producto aparece en todas. */
  extraCategories?: ProductCategory[];
  stock: number;
  stockDulces?: number;  // stock por separado para selector Dulces/Salados
  stockSalados?: number;
  sinSelectorSabor?: boolean; // oculta el selector Dulces/Salados para productos de sabor único
  variantes?: ProductVariant[];
  images?: string[];
  video?: string;
  available?: boolean;
  imageX?: number;
  imageY?: number;
  imageZoom?: number;
  /** Precio para clientas mayoristas (reventa). Si no está cargado, el producto no se muestra en /mayorista. */
  priceReventa?: number;
  /** Precio para bares y comedores. Si no está cargado, el producto no se muestra en /bares. */
  priceBares?: number;
}
