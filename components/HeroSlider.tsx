"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AUTOPLAY_MS = 5000;

type SlideAction = "dulce" | "historia" | "desayunos" | "catalog" | "postres" | "waffles" | "viandas";
type TextPosition = "left" | "right";

interface Slide {
  id: number;
  /** Imagen de fondo (usar image O video, no ambos) */
  image?: string;
  /** Video de fondo en loop (muted, autoplay) */
  video?: string;
  /** Video chico flotante sobre la imagen de fondo (recuadro, no ocupa todo el slide) */
  insetVideo?: string;
  imageAlt: string;
  imageClassName?: string;
  overlayClassName?: string;
  /** Texto chico opcional arriba del título (ej: "Waffles congelados salados:") */
  kicker?: string;
  title: string;
  /** Si se define, reemplaza el texto de title por un logo/tipografía ilustrada */
  titleImage?: string;
  subtitle: string;
  /** Texto en negrita que antecede al subtitle (ej: fecha y hora de un evento) */
  subtitleBold?: string;
  /** Agrega "¡Con música en vivo!" en negrita al final del subtítulo */
  musicLive?: boolean;
  /** Si true, el subtitle se muestra debajo del botón CTA en lugar de arriba */
  subtitleBelow?: boolean;
  cta: string;
  action: SlideAction;
  /** Enlace externo (ej. WhatsApp). Abre en pestaña nueva. */
  ctaHref?: string;
  /** Posición del texto: izquierda (default) o derecha */
  textPosition?: TextPosition;
  /** Logo pequeño que aparece debajo del botón CTA */
  logo?: string;
  /** Muestra la placa "Sin Lácteos" junto a la de "Sin Gluten", solo en este slide */
  sinLactosa?: boolean;
  /** Texto legal/aclaratorio chico, debajo de todo (ej: condiciones de una promo) */
  legal?: string;
  /** "contain" muestra la foto completa sin recortar (con fondo difuminado a los
   * costados) — usar con fotos verticales donde no se puede perder nada. Por
   * defecto "cover" (llena todo el banner, recortando lo que no entra). */
  imageFit?: "cover" | "contain";
  /** Fondo de color sólido/degradé (clases de Tailwind) en vez de foto o video. */
  solidBg?: string;
  /** Ícono animado que cruza el banner por abajo, de derecha a izquierda, en loop. */
  bottomIcon?: "moto" | "carrito";
  /** Color del botón cuando usa ctaHref (clase de Tailwind). Por defecto bg-olive. */
  ctaColor?: string;
  /** Si true, el botón y el subtítulo/legal van uno al lado del otro (no apilados),
   * para dejar libre toda la franja de abajo para el ícono animado. */
  sideBySide?: boolean;
}

const SLIDES: Slide[] = [
  // 1 — Desayunos y Meriendas
  {
    id: 0,
    image: "/images/banner/banner-box-proteico.webp",
    imageAlt: "Box proteico con waffle integral sin gluten y sin lácteos para regalar",
    overlayClassName: "from-black/75 via-black/45 to-olive/30",
    kicker: "¡Novedad!",
    title: "Box proteico con waffle integral",
    subtitle: "Ideal para tu dieta fitness — con waffle integral, sin gluten y sin lácteos. También tenés el clásico de jamón y queso y más opciones para regalar.",
    subtitleBelow: true,
    sinLactosa: true,
    cta: "Ver Desayunos y Meriendas",
    action: "desayunos",
    legal: "Delivery gratis. Válido sólo en la ciudad de San Francisco.",
  },
  // 2 — Soy Sin Gluten
  {
    id: 2,
    image: "/images/banner/banner-soysingluten.webp",
    imageAlt: "Sorrentinos sin gluten con salsa — Soy Sin Gluten",
    overlayClassName: "from-black/55 via-black/25 to-transparent",
    title: "Sabor casero,\n100% sin gluten",
    subtitle:
      "Todo un abanico de posibilidades de comidas congeladas sin gluten.",
    cta: "Ver Viandas Sin Gluten",
    action: "viandas",
    logo: "/images/banner/logo-soysingluten.webp",
  },
  // 3 — Postres individuales
  {
    id: 3,
    image: "/images/banner/banner-postres-v3.webp",
    imageAlt: "Postre individual de chocolate con crema mascarpone sin gluten",
    overlayClassName: "from-black/75 via-black/40 to-transparent",
    title: "Postres que enamoran",
    subtitle:
      "Individuales de 10×10 cm, se pueden agrandar por unidad a medida. 100% sin gluten. Por encargo anticipado — consultanos.",
    cta: "Ver Postres",
    action: "postres",
  },
  // 4 — Bares, comedores y cafeterías
  {
    id: 6,
    image: "/images/banner/banner-cafeterias.webp",
    imageAlt: "Mesa de desayuno con café, jugo, medialunas, alfajores y tartaletas para cafeterías",
    imageClassName: "object-right",
    overlayClassName: "from-black/80 via-black/45 to-transparent",
    kicker: "¿Tenés un bar o comedor?",
    title: "Tu carta, también sin gluten",
    subtitle: "Viandas congeladas y opciones de cafetería para tu negocio.",
    cta: "Pedir acceso bares y comedores",
    action: "catalog",
    ctaHref:
      "https://wa.me/5493564626508?text=Hola%20Celisan!%20Quería%20consultar%20por%20precios%20para%20bares%20y%20comedores%20para%20mi%20bar%2Fcomedor%2Fcafetería",
    ctaColor: "bg-celisan-red",
  },
  // 5 — Retiro en el local
  {
    id: 4,
    image: "/images/banner/banner-retiro.jpg",
    imageAlt: "Retiro de pedidos en el local Celisan",
    overlayClassName: "from-black/10 via-transparent to-transparent",
    kicker: "Retiro en el local",
    title: "Retirá tu pedido",
    subtitle: "Lunes a viernes de 17:30 a 20:00 hs. Sábados de 10:00 a 12:00 hs.",
    subtitleBelow: true,
    sideBySide: true,
    cta: "Consultar por WhatsApp",
    action: "catalog",
    ctaHref:
      "https://wa.me/5493564626508?text=Hola%20Celisan!%20Quería%20consultar%20por%20el%20retiro%20de%20un%20pedido%20en%20el%20local",
    ctaColor: "bg-celisan-red",
    legal: "Coordinamos el lugar exacto de retiro por WhatsApp.",
    bottomIcon: "carrito",
  },
  // 6 — Delivery
  {
    id: 5,
    image: "/images/banner/banner-delivery-bg.jpg",
    imageAlt: "Delivery Celisan — llevamos el sabor a tu puerta",
    overlayClassName: "from-black/10 via-transparent to-transparent",
    title: "¡Llevamos el sabor a tu puerta!",
    subtitle: "Lunes, miércoles y viernes de 11:30 a 13 hs.",
    subtitleBelow: true,
    sideBySide: true,
    cta: "Consultar por WhatsApp",
    action: "catalog",
    ctaHref:
      "https://wa.me/5493564626508?text=Hola%20Celisan!%20Quería%20consultar%20los%20días,%20horarios%20y%20costos%20del%20servicio%20de%20delivery",
    ctaColor: "bg-olive",
    legal: "Envío gratis en compras mayores a $35.000. Costo de envío: $2.500. Válido sólo en la ciudad de San Francisco.",
    bottomIcon: "moto",
  },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", `/#${id}`);
    window.dispatchEvent(new Event("hashchange"));
  }
}

export default function HeroSlider() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const insetVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const goTo = useCallback((index: number) => {
    setActive((index + SLIDES.length) % SLIDES.length);
  }, []);

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Pausa/reanuda el video (de fondo o flotante) según slide activo
  useEffect(() => {
    SLIDES.forEach((slide, i) => {
      const vid = slide.video ? videoRefs.current[i] : slide.insetVideo ? insetVideoRefs.current[i] : null;
      if (!vid) return;
      if (i === active) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [active]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const navigateToCategory = (categoria: string) => {
    const params = new URLSearchParams({ categoria });
    router.push(`/?${params.toString()}`, { scroll: false });
    // El elemento #productos siempre está en el DOM (fuera del Suspense),
    // así que podemos scrollear inmediatamente sin esperar la navegación.
    const el = document.getElementById("productos");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCta = (action: SlideAction) => {
    switch (action) {
      case "dulce":
        navigateToCategory("Waffles con Cobertura");
        break;
      case "waffles":
        navigateToCategory("Waffles Congelados");
        break;
      case "viandas":
        navigateToCategory("Viandas Soy Sin Gluten");
        break;
      case "desayunos":
        navigateToCategory("Desayunos y Meriendas");
        break;
      case "postres":
        navigateToCategory("Postres individuales");
        break;
      case "historia":
        scrollToId("historia");
        break;
      case "catalog":
      default:
        router.push("/", { scroll: false });
        document.getElementById("productos")?.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
    }
  };

  return (
    <section
      id="inicio"
      className="relative w-full scroll-mt-[4.25rem]"
      aria-roledescription="carrusel"
      aria-label="Promociones Celisan"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] w-full overflow-hidden bg-gray-900">
        {SLIDES.map((slide, index) => {
          const isActive = index === active;
          return (
            <article
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
              aria-hidden={!isActive}
            >
              {/* Fondo: video o imagen. El video usa object-contain (no cover) porque
                  suele venir en formato vertical de celular: recortarlo a pantalla
                  completa lo mostraba demasiado "pegado"/zoomeado. Así se ve entero,
                  centrado sobre el fondo oscuro del banner. */}
              {slide.solidBg ? (
                <>
                  {slide.image && (
                    <Image
                      src={slide.image}
                      alt=""
                      aria-hidden="true"
                      fill
                      className="object-cover object-[65%_15%] blur-[2px] scale-150"
                      sizes="100vw"
                    />
                  )}
                  <div className={`absolute inset-0 ${slide.solidBg}`} />
                </>
              ) : slide.video ? (
                <video
                  ref={(el) => { videoRefs.current[index] = el; }}
                  src={slide.video}
                  muted
                  loop
                  playsInline
                  autoPlay={isActive}
                  className="absolute inset-0 w-full h-full object-contain object-center bg-gray-900"
                />
              ) : slide.image && slide.imageFit === "contain" ? (
                <>
                  {/* Fondo difuminado de la misma foto, para rellenar los costados sin recortar la imagen */}
                  <Image
                    src={slide.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    className="object-cover blur-2xl scale-110 opacity-50"
                    sizes="100vw"
                  />
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={index === 0}
                    className="object-contain"
                    sizes="100vw"
                  />
                </>
              ) : slide.image ? (
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={index === 0}
                  className={`object-cover ${slide.imageClassName ?? "object-center"}`}
                  sizes="100vw"
                />
              ) : null}

              {/* Video flotante sobre la imagen de fondo, en un recuadro chico */}
              {slide.insetVideo && (
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-10 w-24 h-32 sm:w-32 sm:h-44 lg:w-40 lg:h-56 rounded-2xl overflow-hidden shadow-2xl z-[5]">
                  <video
                    ref={(el) => { insetVideoRefs.current[index] = el; }}
                    src={slide.insetVideo}
                    muted
                    loop
                    playsInline
                    autoPlay={isActive}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </div>
              )}

              {/* Overlay degradé (no aplica sobre fondos de color sólido) */}
              {!slide.solidBg && (
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${slide.overlayClassName ?? "from-black/70 via-black/40 to-transparent"}`}
                  aria-hidden
                />
              )}

              {/* Ícono animado cruzando el banner de derecha a izquierda, en loop */}
              {slide.bottomIcon && (
                <div className="hidden sm:block absolute bottom-9 sm:bottom-12 inset-x-0 h-16 sm:h-24 overflow-hidden" aria-hidden>
                  <div className="absolute top-0 animate-slide-rtl drop-shadow-md">
                    <img
                      src={slide.bottomIcon === "moto" ? "/images/banner/icon-moto.png" : "/images/banner/icon-carrito.png"}
                      alt=""
                      className="h-16 w-16 sm:h-24 sm:w-24 object-contain brightness-0 invert"
                    />
                  </div>
                </div>
              )}

              {/* Contenido */}
              <div className={`absolute inset-0 z-10 flex ${slide.sideBySide ? "items-start pt-14 sm:pt-20" : "items-center"}`}>
                <div className={`max-w-7xl mx-auto w-full pl-16 pr-6 sm:pl-20 sm:pr-10 lg:pl-24 lg:pr-14 flex ${slide.textPosition === "right" ? "justify-end" : "justify-start"}`}>
                  <div className="max-w-xl text-white">
                    {slide.kicker && (
                      <p className="text-sm sm:text-base font-semibold tracking-wide text-white/90 mb-1.5 drop-shadow-sm">
                        {slide.kicker}
                      </p>
                    )}
                    {slide.titleImage ? (
                      <h1 className="drop-shadow-sm">
                        <img
                          src={slide.titleImage}
                          alt={slide.title}
                          className="h-14 sm:h-28 lg:h-48 w-auto object-contain"
                        />
                      </h1>
                    ) : (
                      <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-tight tracking-tight drop-shadow-sm whitespace-pre-line">
                        {slide.title}
                      </h1>
                    )}
                    {!slide.subtitleBelow && slide.subtitle && (
                      <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed max-w-lg">
                        {slide.subtitle}
                      </p>
                    )}
                    {slide.sideBySide ? (
                      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                        {slide.ctaHref ? (
                          <a
                            href={slide.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`shrink-0 inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl ${slide.ctaColor ?? "bg-olive"} text-white font-semibold text-sm sm:text-base shadow-lg hover:opacity-90 active:scale-[0.98] transition-all`}
                          >
                            {slide.cta}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleCta(slide.action)}
                            className={`shrink-0 inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl ${slide.ctaColor ?? "bg-celisan-red"} text-white font-semibold text-sm sm:text-base shadow-lg hover:opacity-90 active:scale-[0.98] transition-all`}
                          >
                            {slide.cta}
                          </button>
                        )}
                        <div className="min-w-0">
                          {slide.subtitleBelow && (
                            <p className="text-sm sm:text-base text-white/90 font-medium leading-snug">
                              {slide.subtitleBold && (
                                <strong className="font-bold">{slide.subtitleBold}</strong>
                              )}
                              {slide.subtitle}
                              {slide.musicLive && (
                                <strong className="font-bold"> ¡Con música en vivo!</strong>
                              )}
                            </p>
                          )}
                          {slide.legal && (
                            <p className="mt-1 text-[10px] sm:text-xs text-white/70 leading-snug">
                              {slide.legal}
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <>
                        {slide.ctaHref ? (
                          <a
                            href={slide.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`mt-6 sm:mt-8 inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl ${slide.ctaColor ?? "bg-olive"} text-white font-semibold text-sm sm:text-base shadow-lg hover:opacity-90 active:scale-[0.98] transition-all`}
                          >
                            {slide.cta}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleCta(slide.action)}
                            className="mt-6 sm:mt-8 inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-celisan-red text-white font-semibold text-sm sm:text-base shadow-lg hover:opacity-90 active:scale-[0.98] transition-all"
                          >
                            {slide.cta}
                          </button>
                        )}
                        {slide.subtitleBelow && (
                          <p className="mt-3 text-sm sm:text-base text-white/90 font-medium leading-snug">
                            {slide.subtitleBold && (
                              <strong className="font-bold">{slide.subtitleBold}</strong>
                            )}
                            {slide.subtitle}
                            {slide.musicLive && (
                              <strong className="font-bold"> ¡Con música en vivo!</strong>
                            )}
                          </p>
                        )}
                      </>
                    )}
                    {slide.logo && (
                      <img
                        src={slide.logo}
                        alt="Logo"
                        className="mt-3 h-20 sm:h-28 lg:h-36 w-auto object-contain drop-shadow-md"
                      />
                    )}
                    {!slide.sideBySide && slide.legal && (
                      <p className="mt-2 text-[10px] sm:text-xs text-white/60 leading-snug max-w-sm">
                        {slide.legal}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {/* Placa "Sin Gluten" — fija, visible en todos los slides */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 sm:w-14 sm:h-14 drop-shadow-lg">
          <img
            src="/images/banner/badge-sin-gluten.webp"
            alt="Certificado Sin Gluten"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Placa "Sin Lácteos" — solo en los slides que la necesitan */}
        {SLIDES[active]?.sinLactosa && (
          <div className="absolute top-16 right-3 sm:top-20 sm:right-4 z-20 w-11 h-11 sm:w-14 sm:h-14 drop-shadow-lg">
            <img
              src="/images/banner/badge-sin-lacteos.webp"
              alt="Sin Lácteos"
              className="w-full h-full object-contain"
            />
          </div>
        )}

        {/* Flechas */}
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/90 text-olive shadow-md hover:bg-white hover:scale-105 transition-all"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/90 text-olive shadow-md hover:bg-white hover:scale-105 transition-all"
          aria-label="Slide siguiente"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
        </button>

        {/* Indicadores */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-2.5">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              className={`rounded-full transition-all duration-300 ${
                index === active
                  ? "w-8 sm:w-10 h-2.5 bg-white"
                  : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Ir al slide ${index + 1}: ${slide.title}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
