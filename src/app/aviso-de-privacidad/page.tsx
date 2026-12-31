import type { ReactNode } from "react";
import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { OG_IMAGE } from "@/lib/site";

const RESPONSABLE = "Carlos Emiliano Gaona García";
const DOMICILIO =
  "Calle del Arco 911, Col. Bosques de Linda Vista, C.P. 66473, San Nicolás de los Garza, Nuevo León, México";
const ACTUALIZACION = "31 de diciembre de 2026";
const CONTACTO = "hola@getorquesta.com.mx";

export const metadata: Metadata = {
  title: "Aviso de privacidad — Orquesta",
  description:
    "Aviso de Privacidad Integral de Orquesta: qué datos recabamos en la lista de espera, para qué los usamos, con quién los compartimos y cómo ejercer tus derechos ARCO.",
  alternates: { canonical: "/aviso-de-privacidad" },
  openGraph: {
    title: "Aviso de privacidad — Orquesta",
    description:
      "Aviso de Privacidad Integral de Orquesta sobre la lista de espera, el correo de bienvenida y la medición de anuncios.",
    locale: "es_MX",
    type: "website",
    url: "/aviso-de-privacidad",
    images: [OG_IMAGE],
  },
};

export default function AvisoDePrivacidadPage() {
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
          <p className="text-sm font-semibold text-cobalt">Legal</p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Aviso de Privacidad Integral
          </h1>
          <p className="mt-4 text-sm font-medium text-ink-soft">
            Última actualización: {ACTUALIZACION}
          </p>
          <p className="mt-6 text-base leading-7 text-ink-soft">
            Este aviso describe cómo Orquesta trata los datos personales que
            nos das en{" "}
            <a className="font-medium text-cobalt underline underline-offset-2" href="https://getorquesta.com.mx">
              getorquesta.com.mx
            </a>
            , de acuerdo con la Ley Federal de Protección de Datos Personales
            en Posesión de los Particulares (LFPDPPP) y las demás disposiciones
            que resulten aplicables.
          </p>

          <nav className="mt-8 rounded-2xl border border-line bg-ice p-5" aria-label="Contenido del aviso">
            <p className="text-sm font-semibold text-ink">En este aviso</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-6 text-ink-soft">
              <li><a className="hover:text-cobalt hover:underline" href="#responsable">Identidad y domicilio del responsable</a></li>
              <li><a className="hover:text-cobalt hover:underline" href="#datos">Datos personales que recabamos</a></li>
              <li><a className="hover:text-cobalt hover:underline" href="#finalidades">Finalidades del tratamiento</a></li>
              <li><a className="hover:text-cobalt hover:underline" href="#sensibles">Datos sensibles</a></li>
              <li><a className="hover:text-cobalt hover:underline" href="#transferencias">Encargados y transferencias</a></li>
              <li><a className="hover:text-cobalt hover:underline" href="#arco">Derechos ARCO y revocación del consentimiento</a></li>
              <li><a className="hover:text-cobalt hover:underline" href="#cookies">Cookies y el Píxel de Meta</a></li>
              <li><a className="hover:text-cobalt hover:underline" href="#cambios">Cambios a este aviso</a></li>
            </ol>
          </nav>

          <Section id="responsable" title="1. Identidad y domicilio del responsable">
            <p>
              El responsable del tratamiento de tus datos personales es {RESPONSABLE},
              persona física, con domicilio en {DOMICILIO}.
            </p>
            <p>
              El servicio se ofrece bajo el nombre Orquesta, en el sitio
              getorquesta.com.mx. Para cualquier tema de este aviso, incluyendo
              el ejercicio de tus derechos, escribe a{" "}
              <Mail />. Ese correo es el medio de contacto del responsable y de
              quien da trámite a las solicitudes de datos personales.
            </p>
          </Section>

          <Section id="datos" title="2. Datos personales que recabamos">
            <p>
              Los formularios de la lista de espera piden únicamente lo
              siguiente. Los campos opcionales solo se guardan si los llenas.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <span className="font-medium text-ink">Nombre completo.</span>{" "}
                Obligatorio en el formulario de acceso anticipado. El
                formulario corto del inicio de la página no lo pide.
              </li>
              <li>
                <span className="font-medium text-ink">Correo electrónico.</span>{" "}
                Obligatorio en el formulario corto y en el de acceso anticipado.
              </li>
              <li>
                <span className="font-medium text-ink">WhatsApp.</span> Opcional.
                Solo en el formulario de acceso anticipado. Te pedimos el número
                con lada.
              </li>
              <li>
                <span className="font-medium text-ink">CRM que utilizas.</span>{" "}
                Opcional. Solo en el formulario de acceso anticipado. Es el
                nombre del sistema, en texto libre de hasta 80 caracteres.
              </li>
              <li>
                <span className="font-medium text-ink">Tamaño aproximado de cartera.</span>{" "}
                Opcional. Solo en el formulario de acceso anticipado. Las
                opciones son: Menos de 100 pólizas; 100–500; 500–2,000; Más de
                2,000.
              </li>
            </ul>
            <p>
              Al guardar el registro también conservamos el origen (formulario
              corto del inicio o formulario de acceso anticipado), la fecha de
              alta, la fecha de actualización si corriges tus datos y un
              identificador interno.
            </p>
            <p>
              Durante la misma visita, tu navegador puede recordar el correo
              que escribiste para pasarlo del formulario corto al formulario
              completo. Ese dato se queda en la sesión de tu navegador y se
              borra cuando la cierras. No lo usamos para publicidad.
            </p>
            <p>
              Para limitar intentos repetidos, el servidor puede ver de forma
              temporal la dirección IP de la solicitud. Esa dirección no se
              guarda junto con tu registro de la lista de espera.
            </p>
          </Section>

          <Section id="finalidades" title="3. Finalidades del tratamiento">
            <h3 className="text-base font-semibold text-ink">Finalidades primarias</h3>
            <p>
              Son las necesarias para atender tu solicitud. Si no quieres que
              usemos tus datos para estas finalidades, no envíes el formulario.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Contactarte sobre Orquesta.</li>
              <li>Administrar tu lugar en la lista de espera y las demostraciones.</li>
              <li>Enviarte el correo de bienvenida.</li>
            </ul>
            <h3 className="pt-2 text-base font-semibold text-ink">
              Finalidades secundarias
            </h3>
            <p>
              No son necesarias para estar en la lista de espera. Las
              comunicaciones comerciales requieren tu consentimiento: si no te
              opones, entenderemos que las aceptas. La medición con Meta solo
              ocurre si aceptas el Píxel.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Enviarte novedades, invitaciones y otras comunicaciones
                comerciales de Orquesta, distintas del correo de bienvenida, de
                la lista de espera y de las demostraciones.
              </li>
              <li>
                Medir, con el Píxel de Meta, si una visita que llegó desde un
                anuncio termina en un registro. El Píxel solo se carga si lo
                aceptas. El detalle está en la sección de cookies.
              </li>
            </ul>
            <p>
              Puedes oponerte a las comunicaciones comerciales sin salir de la
              lista de espera y sin perder el correo de bienvenida. Escribe a{" "}
              <Mail /> con el asunto{" "}
              <span className="font-medium text-ink">Oposición a finalidades secundarias</span>
              . Indica el correo con el que te registraste. Con eso basta.
            </p>
            <p>
              La medición con el Píxel de Meta no se activa por el solo hecho
              de no oponerte. Hace falta que la aceptes en el aviso de cookies
              del sitio. Puedes rechazarla ahí mismo o cambiar tu elección
              después, desde el pie de página, con el botón Cookies.
            </p>
          </Section>

          <Section id="sensibles" title="4. Datos sensibles">
            <p>
              No recabamos datos personales sensibles. No te pedimos origen
              racial o étnico, estado de salud, información genética, creencias
              religiosas, filosóficas o morales, opiniones políticas ni
              preferencia sexual. Tampoco te pedimos datos financieros como
              cuentas, tarjetas o ingresos.
            </p>
            <p>
              El campo del CRM es solo para el nombre del sistema que usas. No
              escribas ahí, ni en ningún otro campo, datos sensibles o
              financieros.
            </p>
          </Section>

          <Section id="transferencias" title="5. Encargados y transferencias">
            <p>
              Para operar el sitio, guardar la lista y enviar el correo,
              compartimos datos con estos encargados. Tratan la información por
              nuestra cuenta y para las finalidades de este aviso. Un encargado
              no es un tercero que usa tus datos para sus propios fines.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <span className="font-medium text-ink">Google.</span> Almacena
                los registros de la lista de espera en una hoja de cálculo
                (Google Sheets): nombre, correo, WhatsApp, CRM, tamaño de
                cartera, origen y fecha, cuando esa hoja está conectada.
              </li>
              <li>
                <span className="font-medium text-ink">Resend.</span> Envía el
                correo de bienvenida a la dirección que nos das y, por cada
                registro, una notificación interna al responsable. El remitente
                del correo de bienvenida es Orquesta &lt;{CONTACTO}&gt;.
              </li>
              <li>
                <span className="font-medium text-ink">Vercel.</span> Aloja el
                sitio. En sus servidores se recibe el formulario y puede quedar
                una copia operativa del registro.
              </li>
            </ul>
            <p>
              Además, si aceptas el Píxel de Meta, transferimos datos
              técnicos de medición publicitaria a{" "}
              <span className="font-medium text-ink">Meta</span> (Facebook e
              Instagram). Esa transferencia puede incluir un identificador de
              navegador, la página visitada, la referencia del anuncio y el
              hecho de que viste una página, abriste el demo, viste la página
              «Lo que viene», hiciste clic en WhatsApp o completaste un
              registro. No enviamos a Meta el contenido del formulario: ni tu
              nombre, ni tu correo, ni tu WhatsApp, ni el CRM, ni el tamaño de
              cartera. Antes de que aceptes, el sitio no carga el Píxel y no
              envía ningún evento a Meta.
            </p>
            <p>
              <span className="font-medium text-ink">Cláusula de transferencia.</span>{" "}
              Al enviar el formulario aceptas que los encargados anteriores
              traten tus datos para las finalidades de este aviso. La
              transferencia a Meta solo ocurre si aceptas el Píxel en el aviso
              de cookies. Si no lo aceptas, o si luego lo rechazas desde el
              pie de página, no se carga el Píxel y no se envían eventos. También
              puedes escribir a <Mail /> con el asunto{" "}
              <span className="font-medium text-ink">No acepto la transferencia a Meta</span>
              . Los encargos a Google, Resend y Vercel son necesarios para
              guardar tu registro, enviarte el correo de bienvenida, avisarnos
              del registro y operar el sitio.
            </p>
            <p>No vendemos tus datos personales.</p>
          </Section>

          <Section id="arco" title="6. Derechos ARCO y revocación del consentimiento">
            <p>
              Puedes solicitar acceso, rectificación, cancelación u oposición
              (derechos ARCO) y revocar tu consentimiento en cualquier momento.
              El medio es el correo <Mail />. Ese mismo correo atiende las
              solicitudes para limitar el uso o la divulgación de tus datos.
            </p>
            <p>La solicitud debe incluir:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Tu nombre y un domicilio u otro medio para recibir la respuesta. Puede ser tu correo.</li>
              <li>
                Documentos que acrediten tu identidad. Si alguien te representa,
                también los que acrediten su personalidad y su identidad.
              </li>
              <li>
                Una descripción clara y precisa de los datos sobre los que
                quieres ejercer el derecho. No hace falta si pides acceso.
              </li>
              <li>Qué derecho quieres ejercer, o bien qué solicitas.</li>
              <li>
                Cualquier otro dato que nos ayude a encontrar tu registro, como
                el correo con el que te diste de alta.
              </li>
            </ul>
            <p>
              Si pides rectificación, indica también los cambios y adjunta la
              documentación que los sustente.
            </p>
            <p>Los plazos son de días hábiles, conforme a la LFPDPPP:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Te comunicamos la determinación en un máximo de 20 días hábiles,
                contados desde que recibimos la solicitud.
              </li>
              <li>
                Si procede, la hacemos efectiva dentro de los 15 días hábiles
                siguientes a la fecha en que te comunicamos la respuesta.
              </li>
              <li>
                Esos plazos pueden ampliarse una sola vez por un periodo igual,
                cuando las circunstancias del caso lo justifiquen. Si eso
                ocurre, te lo informamos.
              </li>
            </ul>
            <p>
              El ejercicio de estos derechos es gratuito. Solo podemos cobrar
              los costos de reproducción, copias o envío. Si la misma persona
              reitera su solicitud en un periodo menor a doce meses, esos
              costos no serán mayores a tres veces la Unidad de Medida y
              Actualización vigente, salvo que existan modificaciones
              sustanciales a este aviso que motiven nuevas consultas.
            </p>
            <p>
              Puedes revocar tu consentimiento en cualquier momento por el
              mismo correo, con el asunto{" "}
              <span className="font-medium text-ink">Revocación de consentimiento</span>
              , indicando tu nombre, el correo del registro y qué consentimiento
              revocas. La revocación no tiene efectos retroactivos: no deshace
              un tratamiento ya realizado, como un correo de bienvenida que ya
              se envió. Si revocas el consentimiento de las finalidades
              primarias, ya no podremos mantenerte en la lista de espera ni
              contactarte por ese motivo. Responderemos en los mismos plazos de
              los derechos ARCO.
            </p>
            <p>
              Para limitar el uso o la divulgación de tus datos también puedes
              escribir a <Mail /> con el asunto{" "}
              <span className="font-medium text-ink">Limitar uso de mis datos</span>
              .
            </p>
            <p>
              Si consideras que no atendimos tu solicitud, puedes acudir a la
              Secretaría Anticorrupción y Buen Gobierno, autoridad competente
              en términos de la LFPDPPP.
            </p>
          </Section>

          <Section id="cookies" title="7. Cookies y tecnologías similares">
            <p>
              Este sitio no instala cookies propias de analítica. Guarda en tu
              navegador la elección que hagas sobre el Píxel de Meta, para no
              volver a preguntarte en cada visita. Esa elección no se envía a
              Meta.
            </p>
            <p>
              El Píxel de Meta no se carga al abrir el sitio. Primero ves un
              aviso con dos botones del mismo peso: Aceptar y Rechazar. Hasta
              que aceptes, no se pide el código de connect.facebook.net y no se
              envía ningún evento a Meta. Si rechazas, el sitio sigue
              funcionando, incluido el formulario de la lista de espera.
            </p>
            <p>
              Si aceptas, cargamos el código base del Píxel y se envían estos
              eventos, y solo estos:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <span className="font-medium text-ink">PageView.</span> Al
                abrir una página, después de aceptar.
              </li>
              <li>
                <span className="font-medium text-ink">DemoView.</span> Evento
                personalizado al abrir el demo del producto. Solo indica que se
                vio esa página de ejemplo. No incluye datos del formulario.
              </li>
              <li>
                <span className="font-medium text-ink">ViewContent.</span> Al
                abrir la página «Lo que viene».
              </li>
              <li>
                <span className="font-medium text-ink">Contact.</span> Al hacer
                clic en el enlace de WhatsApp.
              </li>
              <li>
                <span className="font-medium text-ink">Lead.</span> Solo si el
                registro en la lista de espera se guarda con éxito. No lo
                enviamos al hacer clic en el botón, ni si la validación falla,
                ni si el envío no se concreta.
              </li>
            </ul>
            <p>
              Si el identificador del Píxel no está configurado, ese código no
              se carga y no se envía nada a Meta, aunque hayas aceptado.
            </p>
            <p>
              Cuando el Píxel está activo, puede guardar en tu navegador cookies
              como <code className="font-mono text-[13px] text-ink">_fbp</code> y
              usar un identificador similar (
              <code className="font-mono text-[13px] text-ink">_fbc</code>) para
              relacionar la visita con un anuncio. Esos identificadores sirven
              para medir anuncios. No sustituyen los datos del formulario.
            </p>
            <p>Puedes retirar el consentimiento y desactivar el Píxel así:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                En el pie de página, pulsa Cookies y elige Rechazar. A partir
                de ese momento el sitio deja de cargar el Píxel y de enviar
                eventos. La revocación no deshace mediciones que Meta ya haya
                recibido mientras el Píxel estaba aceptado.
              </li>
              <li>
                En tu navegador, borra los datos de este sitio, incluidas las
                cookies <code className="font-mono text-[13px] text-ink">_fbp</code> y{" "}
                <code className="font-mono text-[13px] text-ink">_fbc</code> y
                la elección guardada. Al volver a entrar, el aviso te
                preguntará de nuevo.
              </li>
              <li>
                En Meta, limita el uso de tu actividad en{" "}
                <a
                  className="font-medium text-cobalt underline underline-offset-2"
                  href="https://www.facebook.com/adpreferences/ad_settings"
                >
                  la configuración de anuncios
                </a>
                . La explicación de las cookies del Píxel está en la{" "}
                <a
                  className="font-medium text-cobalt underline underline-offset-2"
                  href="https://www.facebook.com/help/568137493302217"
                >
                  ayuda de Meta
                </a>
                .
              </li>
              <li>
                Un bloqueador de rastreadores o de anuncios también impide que
                el Píxel se ejecute.
              </li>
            </ul>
            <p>
              Rechazar o retirar el Píxel no impide enviar el formulario ni
              permanecer en la lista de espera. Si además no quieres recibir
              comunicaciones comerciales, usa la oposición descrita en la
              sección de finalidades. Para limitar el uso de tus datos, escribe
              a <Mail />.
            </p>
          </Section>

          <Section id="cambios" title="8. Cambios a este aviso">
            <p>
              Cualquier cambio se publica en esta misma página:{" "}
              <a
                className="font-medium text-cobalt underline underline-offset-2"
                href="https://getorquesta.com.mx/aviso-de-privacidad"
              >
                getorquesta.com.mx/aviso-de-privacidad
              </a>
              . Actualizaremos la fecha de «Última actualización», que hoy es
              el {ACTUALIZACION}.
            </p>
            <p>
              Si un cambio modifica de manera relevante las finalidades o las
              transferencias, te lo haremos saber en el correo que nos diste al
              registrarte.
            </p>
            <p>
              Conservamos tus datos el tiempo que hagan falta para la lista de
              espera, las demostraciones y el correo de bienvenida, más el
              plazo que exija una obligación legal. Cuando dejan de ser
              necesarios, los bloqueamos y después los suprimimos. Aplicamos
              medidas administrativas, técnicas y físicas para protegerlos
              contra daño, pérdida, alteración, destrucción o uso no
              autorizado.
            </p>
          </Section>

          <section className="mt-12 border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-ink">Consentimiento</h2>
            <p className="mt-3 text-base leading-7 text-ink-soft">
              Al enviar tus datos en el formulario de la lista de espera
              confirmas que pudiste consultar este aviso y aceptas el
              tratamiento para las finalidades primarias. Las comunicaciones
              comerciales quedan cubiertas salvo que te opongas por los medios
              de este aviso. La transferencia a Meta solo ocurre si aceptas el
              Píxel en el aviso de cookies; puedes rechazarla o retirarla
              después desde el pie de página.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 mt-12 space-y-3 text-base leading-7 text-ink-soft">
      <h2 className="text-xl font-semibold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  );
}

function Mail() {
  return (
    <a className="font-medium text-cobalt underline underline-offset-2" href={`mailto:${CONTACTO}`}>
      {CONTACTO}
    </a>
  );
}
