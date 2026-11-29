import { cookies } from "next/headers";
import Catalog from "@/components/Catalog";
import CategoryTopNav from "@/components/CategoryTopNav";
import Footer from "@/components/Footer";
import WholesaleLogin from "@/components/WholesaleLogin";
import { fetchProducts } from "@/lib/sheets";
import { getCategoryVisibility, getVisibleCategories } from "@/lib/category-visibility";
import { cookieNameFor, isWholesaleAuthenticatedFromCookie } from "@/lib/wholesale-auth";
import { Suspense } from "react";

export default async function MayoristaPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieNameFor("reventa"))?.value;
  const authenticated = isWholesaleAuthenticatedFromCookie("reventa", token);

  if (!authenticated) {
    return (
      <WholesaleLogin
        apiPath="/api/mayorista/auth"
        title="Acceso Mayorista"
        subtitle="Precios de reventa — ingresá con tu contraseña"
      />
    );
  }

  const allProducts = await fetchProducts();
  const products = allProducts.map((p) => ({
    ...p,
    price: p.priceReventa ?? p.price,
  }));
  const visibility = await getCategoryVisibility();
  const visibleCategories = getVisibleCategories(visibility, "mayorista");

  return (
    <main className="bg-cream">
      <section className="scroll-mt-[4.25rem] max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-20 md:pb-28">
        <Suspense fallback={null}>
          <CategoryTopNav categories={visibleCategories} />
        </Suspense>
        <div className="mb-8 rounded-2xl bg-olive/10 border border-olive/20 px-5 py-4">
          <h1 className="text-xl sm:text-2xl font-bold text-olive">Precios Mayorista — Reventa</h1>
          <p className="text-sm text-gray-600 mt-1">
            Catálogo con precios de reventa. Los productos marcados con precio de consumidor final todavía no tienen
            precio mayorista cargado — consultanos.
          </p>
        </div>
        <Suspense fallback={<p className="text-center text-gray-500 py-16">Cargando catálogo…</p>}>
          <Catalog products={products} visibleCategories={visibleCategories} hideSidebar />
        </Suspense>
      </section>
      <Footer />
    </main>
  );
}
