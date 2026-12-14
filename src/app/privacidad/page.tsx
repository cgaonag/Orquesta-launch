import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { OG_IMAGE, SITE_URL } from "@/lib/site";

const RESPONSABLE = "Carlos Gaona";
const DOMICILIO =
  "Calle del Arco 911, Col. Bosques de Linda Vista, C.P. 66473, San Nicolás de los Garza, Nuevo León, México";
const CONTACTO = "hola@getorquesta.com.mx";

export const metadata: Metadata = {
  title: "Privacidad — Orquesta",
  description:
    "Borrador del aviso de privacidad de Orquesta: usamos los datos del formulario solo para contactarte sobre el acceso anticipado.",
  alternates: { canonical: "/privacidad" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Privacidad — Orquesta",
    description:
      "Borrador del aviso de privacidad de Orquesta, pendiente de revisión.",
    locale: "es_MX",
    type: "website",
    url: "/privacidad",
    images: [OG_IMAGE],
  },
};

export default function PrivacidadPage() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="bg-white">
        <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="inline-flex rounded-full bg-[#F59E0B]/15 px-3 py-1 text-sm font-semibold text-[#92400E]">
            Borrador para revisión de Carlos
          </p>
          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Aviso de privacidad
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-soft">
            Este texto es un borrador. No sustituye al aviso integral hasta que
            Carlos lo revise. Mientras tanto, la regla de la página es simple:
            solo usamos tus datos para contactarte sobre Orquesta.
          </p>

          <h2 className="mt-10 text-xl font-semibold text-ink">Quién es responsable</h2>
          <p className="mt-3 text-base leading-7 text-ink-soft">
            {RESPONSABLE}, con domicilio en {DOMICILIO}. El sitio es{" "}
            <a className="font-medium text-cobalt underline underline-offset-2" href={SITE_URL}>
              getorquesta.com.mx
            </a>
            . Para cualquier duda escribe a{" "}
            <a className="font-medium text-cobalt underline underline-offset-2" href={`mailto:${CONTACTO}`}>
              {CONTACTO}
            </a>
            .
          </p>

          <h2 className="mt-10 text-xl font-semibold text-ink">Qué datos pedimos</h2>
          <p className="mt-3 text-base leading-7 text-ink-soft">
            En el formulario de acceso anticipado: correo y, si tú los das,
            nombre, WhatsApp, el CRM que usas y el tamaño aproximado de cartera.
            No pedimos contraseñas ni datos de tus clientes.
          </p>

          <h2 className="mt-10 text-xl font-semibold text-ink">Para qué los usamos</h2>
          <p className="mt-3 text-base leading-7 text-ink-soft">
            Solo para contactarte sobre Orquesta y tu lugar en el acceso
            anticipado. No vendemos tus datos. Si el píxel de anuncios está
            activo, Meta puede recibir una medición técnica de la visita; el
            detalle está en el aviso integral.
          </p>

          <p className="mt-10 text-base leading-7 text-ink-soft">
            El aviso integral vigente, también sujeto a esta misma operación,
            está en{" "}
            <a className="font-semibold text-cobalt underline underline-offset-2" href="/aviso-de-privacidad">
              Aviso de privacidad
            </a>
            .
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
