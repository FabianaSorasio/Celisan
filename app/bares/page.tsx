import { cookies } from "next/headers";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";
import WholesaleLogin from "@/components/WholesaleLogin";
import { fetchProducts } from "@/lib/sheets";
import { getCategoryVisibility, getVisibleCategories } from "@/lib/category-visibility";
import { cookieNameFor, isWholesaleAuthenticatedFromCookie } from "@/lib/wholesale-auth";
import { Suspense } from "react";

export default async function BaresPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieNameFor("bares"))?.value;
  const authenticated = isWholesaleAuthenticatedFromCookie("bares", token);

  if (!authenticated) {
    return (
      <WholesaleLogin
        apiPath="/api/bares/auth"
        title="Acceso Bares y Comedores"
        subtitle="Precios para bares y comedores — ingresá con tu contraseña"
      />
    );
  }

  const allProducts = await fetchProducts();
  const products = allProducts
    .filter((p) => p.priceBares != null)
    .map((p) => ({ ...p, price: p.priceBares as number }));
  const visibility = await getCategoryVisibility();
  const visibleCategories = getVisibleCategories(visibility, "bares");

  return (
    <main className="bg-cream">
      <section className="scroll-mt-[4.25rem] max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-20 md:pb-28">
        <div className="mb-8 rounded-2xl bg-celisan-red/10 border border-celisan-red/20 px-5 py-4">
          <h1 className="text-xl sm:text-2xl font-bold text-celisan-red">Precios Bares y Comedores</h1>
          <p className="text-sm text-gray-600 mt-1">
            Catálogo con precios para bares y comedores. Lo que no veas acá todavía no tiene precio cargado — consultanos.
          </p>
        </div>
        <Suspense fallback={<p className="text-center text-gray-500 py-16">Cargando catálogo…</p>}>
          <Catalog products={products} visibleCategories={visibleCategories} />
        </Suspense>
      </section>
      <Footer />
    </main>
  );
}
