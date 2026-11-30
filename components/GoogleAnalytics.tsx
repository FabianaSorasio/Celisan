import Script from "next/script";

// Google Analytics 4.
// El ID (G-XXXXXXX) se configura en la variable NEXT_PUBLIC_GA_ID
// (en .env.local para tu compu y en la configuración del hosting para la web publicada).
// Si la variable no está, no se carga nada.
export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
