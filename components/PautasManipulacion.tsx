const PASOS = [
  "Llega el producto seguro, en doble bolsa. Guardalo en el freezer, separado de productos con gluten.",
  "Retiralo del freezer con manos limpias o utensilios exclusivos.",
  "Calentalo en su bandeja original, sin abrir el doble empaque, en horno o microondas limpio.",
  "Limpiá la mesa con alcohol al 70% y serví en vajilla limpia.",
  "¡El celíaco se va feliz y seguro!",
] as const;

/** Pasos de manipulación como HTML real (no imagen) para que en celular
 * cada recuadro se apile en columna y el texto pueda ser grande y nítido. */
export default function PautasManipulacion() {
  return (
    <div className="rounded-2xl border border-celisan-red/15 bg-[#faf3e3] p-5 sm:p-8">
      <div className="flex items-center gap-3 mb-10 sm:mb-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-celisan.png" alt="Celisan" className="h-10 w-auto shrink-0" />
        <p className="text-celisan-red font-extrabold text-lg sm:text-xl leading-tight">
          Cómo calentar y servir tu menú sin gluten
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-2">
        {PASOS.map((texto, i) => (
          <div
            key={i}
            className="relative rounded-2xl border-2 border-olive bg-white px-5 pt-7 pb-5 sm:px-6 sm:pt-8 sm:pb-6"
          >
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-celisan-red text-white font-bold text-lg flex items-center justify-center shadow-sm">
              {i + 1}
            </span>
            <p className="text-olive font-semibold text-base sm:text-lg text-center leading-snug">
              {texto}
            </p>
          </div>
        ))}

        <a
          href="/pautas-manipulacion-sin-gluten-celisan.pdf"
          download="Celisan-pautas-manipulacion-sin-gluten.pdf"
          className="rounded-2xl border-2 border-celisan-red bg-celisan-red text-white px-5 py-7 sm:px-6 sm:py-8 flex flex-col items-center justify-center gap-2 text-center font-bold text-base sm:text-lg hover:opacity-90 transition-opacity"
        >
          <span className="text-2xl">⬇</span>
          Descargar pautas (PDF)
        </a>
      </div>

      <div className="mt-6 bg-celisan-red text-white text-center py-3 rounded-xl font-bold text-sm sm:text-base">
        WhatsApp 3564-626508 · www.celisan.com.ar
      </div>
    </div>
  );
}
