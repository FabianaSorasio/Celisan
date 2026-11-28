import { cookies } from "next/headers";
import Image from "next/image";
import Catalog from "@/components/Catalog";
import CategoryTopNav from "@/components/CategoryTopNav";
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
        <Suspense fallback={null}>
          <CategoryTopNav categories={visibleCategories} />
        </Suspense>
        <div className="mb-8 rounded-2xl bg-celisan-red/10 border border-celisan-red/20 px-5 py-4">
          <h1 className="text-xl sm:text-2xl font-bold text-celisan-red">Precios Bares y Comedores</h1>
          <p className="text-sm text-gray-600 mt-1">
            Catálogo con precios para bares y comedores. Lo que no veas acá todavía no tiene precio cargado — consultanos.
          </p>
        </div>

        {/* Pautas de manipulación para evitar contaminación cruzada */}
        <div className="mb-10 rounded-2xl border-2 border-celisan-red/20 bg-white p-5 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold text-celisan-red mb-1">
            Pautas de manipulación — evitá la contaminación cruzada
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Son clave para la seguridad de tus clientes celíacos. Compartilas con tu equipo de cocina.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-full sm:w-56 shrink-0 mx-auto sm:mx-0">
              <Image
                src="/images/bares-pautas-manipulacion.png"
                alt="Pautas de buenas prácticas de manipulación sin gluten — cómo calentar y servir el menú sin gluten"
                width={1080}
                height={1920}
                className="w-full h-auto rounded-xl border border-gray-200"
              />
              <a
                href="/images/bares-pautas-manipulacion.png"
                download="Celisan-pautas-manipulacion-sin-gluten.png"
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-celisan-red text-white font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                ⬇ Descargar pautas
              </a>
            </div>
            <div className="text-sm text-gray-700 leading-relaxed space-y-2">
              <p>
                <strong className="font-bold">Recomendación importante:</strong> si es posible para tu negocio,
                invertí en un artefacto exclusivo para calentar productos sin gluten (por ejemplo, una{" "}
                <strong className="font-bold">freidora de aire</strong> de uso exclusivo). Usar un equipo separado del
                que se usa para productos con gluten es la forma más segura de evitar la contaminación cruzada, mucho
                más confiable que limpiar un mismo horno o tostadora entre usos.
              </p>
              <p>
                Si no es posible tener un equipo aparte, seguí al pie de la letra los pasos de esta guía: freezer
                separado, manos o utensilios exclusivos, y calentar siempre dentro del envase original sin abrir el
                doble empaque.
              </p>
            </div>
          </div>
        </div>

        <Suspense fallback={<p className="text-center text-gray-500 py-16">Cargando catálogo…</p>}>
          <Catalog products={products} visibleCategories={visibleCategories} hideSidebar />
        </Suspense>
      </section>
      <Footer />
    </main>
  );
}
