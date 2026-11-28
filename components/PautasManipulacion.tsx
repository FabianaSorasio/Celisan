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
      <div className="flex items-center gap-3 mb-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-celisan.png" alt="Celisan" className="h-10 w-auto shrink-0" />
        <p className="text-celisan-red font-extrabold text-lg sm:text-xl leading-tight">
          Cómo calentar y servir tu menú sin gluten
        </p>
      </div>

      <div className="flex flex-col gap-6">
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
      </div>

      <div className="mt-6 bg-celisan-red text-white text-center py-3 rounded-xl font-bold text-sm sm:text-base">
        WhatsApp 3564-626508 · www.celisan.com.ar
      </div>
    </div>
  );
}
