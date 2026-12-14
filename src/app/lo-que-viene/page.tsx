import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { VisionPixel } from "@/components/vision-pixel";
import { Button } from "@/components/ui/button";
import { CTA_LABEL, OFFER_LINE, OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lo que viene — Orquesta",
  description:
    "El CRM que Orquesta está construyendo: agentes de IA operan la cartera y las personas supervisan excepciones, aprobaciones y la relación con el cliente. En desarrollo.",
  alternates: { canonical: "/lo-que-viene" },
  openGraph: {
    title: "Lo que viene — Orquesta",
    description:
      "Así será el CRM de Orquesta. En desarrollo. El demo ya muestra un primer recorte con datos ficticios.",
    locale: "es_MX",
    type: "website",
    url: "/lo-que-viene",
    images: [OG_IMAGE],
  },
};

const MODULOS = [
  {
    titulo: "Clientes",
    texto:
      "Una ficha por persona o empresa: pólizas, recibos, trámites, cotizaciones y conversaciones. Incluye una memoria operativa —historial, acuerdos y pendientes— para que cualquier agente la lea sin reconstruir el expediente.",
  },
  {
    titulo: "Pólizas y endosos",
    texto:
      "La póliza, sus endosos y las versiones de recibo viven juntas. Si un endoso sustituye un recibo, quedan ligados y ese recibo no se trata como impago. El número se guarda como viene y también normalizado, para no duplicar por un error de captura.",
  },
  {
    titulo: "Cobranza y recibos",
    texto:
      "Calendario de recibos, recordatorios y verificación de pago. Un recibo no se marca pagado sin evidencia. Lo vencido se ve por antigüedad, y lo que requiere una llamada queda separado.",
  },
  {
    titulo: "Comisiones",
    texto:
      "La comisión esperada y la pagada se comparan sin IVA. El IVA y las retenciones se calculan aparte. Las claves que no son del despacho no entran a cobranza ni a reclamos. El reclamo de lo no pagado lleva la evidencia lista para tu aprobación.",
  },
  {
    titulo: "Trámites",
    texto:
      "Renovaciones, endosos, altas y bajas, siniestros, cotizaciones y reclamos, siempre ligados a un cliente y a una póliza. Cada trámite tiene responsable, fecha compromiso y una lista de lo que pide la aseguradora.",
  },
  {
    titulo: "Cotizaciones",
    texto:
      "Una captura por ramo —autos, gastos médicos, daños y flotillas— y un comparativo con versiones. La opción que el cliente acepta pasa a póliza sin volver a capturar los mismos datos.",
  },
  {
    titulo: "Dirección",
    texto:
      "Prima emitida y cobrada, comisiones cobradas y pendientes, renovación, cartera vigente y trámites fuera de plazo. Los indicadores salen del registro, no de una hoja armada a mano, y se pueden abrir hasta el recibo.",
  },
];

const DATOS = [
  {
    titulo: "Cliente",
    puntos: [
      "Una llave estable para todos los agentes",
      "Contactos por canal, con marca de verificado",
      "Memoria operativa que se puede leer de un jalón",
      "Una persona del despacho como dueña de la relación",
    ],
  },
  {
    titulo: "Póliza",
    puntos: [
      "Aseguradora y número normalizado, para no duplicar",
      "El número tal como viene del portal o del PDF",
      "Estado que impide cobrar o reclamar si ya no aplica",
      "Vigencia y porcentaje de comisión sin IVA",
    ],
  },
  {
    titulo: "Endoso",
    puntos: [
      "Alta, baja, modificación o cancelación",
      "El cambio de prima que explica el endoso",
      "Aviso cuando los recibos cambian de numeración",
    ],
  },
  {
    titulo: "Recibo",
    puntos: [
      "Versión, no un valor que se pisa",
      "Enlace al recibo que un endoso sustituyó",
      "Prima neta y fecha límite de pago",
      "Pago que solo se confirma con evidencia",
    ],
  },
  {
    titulo: "Estado de cuenta",
    puntos: [
      "La línea de la aseguradora se conserva como llegó",
      "Comisión pagada sin IVA, para compararla con lo esperado",
      "Cruce con el recibo y un nivel de confianza",
    ],
  },
  {
    titulo: "Clave, trámite y cotización",
    puntos: [
      "La clave dice si pertenece al despacho y a qué subagente",
      "El trámite siempre tiene tipo, dueño y fecha compromiso",
      "La cotización guarda opciones y cuál se aceptó",
      "Cada lectura y cada propuesta del agente queda en bitácora",
    ],
  },
];

const AUTOMATIZACIONES = [
  {
    titulo: "Comisiones no pagadas",
    texto:
      "Cuando llega un estado de cuenta, se cruza contra póliza, endoso y recibo, siguiendo los que fueron sustituidos. Lo esperado es prima neta por el porcentaje sin IVA. El reclamo se arma con evidencia y se envía cuando tú lo apruebas.",
  },
  {
    titulo: "Trámites con plazo",
    texto:
      "Un mensaje, un vencimiento o una solicitud abre un trámite con responsable y lista de documentos. Un mensaje repetido no duplica el trámite. Crear y asignar puede ser automático; responder al cliente con un compromiso lo apruebas tú.",
  },
  {
    titulo: "Cobranza y renovaciones",
    texto:
      "Los recordatorios con plantilla ya aprobada pueden salir solos. Un mensaje libre pide un clic. El pago solo se confirma si hay evidencia. Si se acerca el límite sin pago, se abre una llamada para el responsable.",
  },
  {
    titulo: "De la cotización a la emisión",
    texto:
      "Se pide solo el dato que falta, se arma el comparativo y se guarda la opción aceptada. Enviar el comparativo es un clic. Emitir la póliza pide confirmación de una persona.",
  },
  {
    titulo: "Calidad de los datos",
    texto:
      "Señala pólizas sin porcentaje de comisión, sin recibos, sin contacto o con un número que no se puede normalizar. Un dato de baja sensibilidad y alta confianza se puede corregir solo. El estado, el porcentaje y la clave siempre los confirma una persona.",
  },
  {
    titulo: "Tablero de dirección",
    texto:
      "Cada cierre arma los indicadores desde el registro y un resumen corto. Es de lectura: no cambia la cartera.",
  },
];

const AUTONOMIA = [
  ["Leer los registros del despacho", "Automático", "Solo las claves del despacho"],
  ["Crear un trámite, una nota o una tarea", "Automático", "Un intento repetido no duplica"],
  ["Corregir un contacto o un dato menor", "Automático", "Solo con confianza alta y evidencia"],
  ["Enviar un recordatorio con plantilla aprobada", "Automático", "Con un tope por cliente"],
  ["Mensaje libre al cliente", "Un clic", "Ves el borrador antes de enviarlo"],
  ["Correo a la aseguradora", "Un clic", "Remitente y copias los define el despacho"],
  ["Cambiar estado, porcentaje o clave", "Un clic con evidencia", "Nunca automático"],
  ["Cancelar, emitir o mover dinero", "Doble confirmación", "Con un límite por persona"],
];

const FASES = [
  {
    titulo: "Ahora",
    texto: "Lo que ya puedes ver y lo que estamos cerrando primero.",
    puntos: [
      "El demo muestra un primer recorte: centro de mando, excepciones, aprobaciones y la vista 360° de una póliza, con datos ficticios.",
      "El modelo en construcción: cliente, póliza, endoso, recibo y clave de agente.",
      "Cada dato guarda de dónde salió y qué tan confiable es.",
      "La comisión se trabaja sin IVA.",
    ],
  },
  {
    titulo: "Siguiente",
    texto: "El motor para operar la cartera sin hojas de por medio.",
    puntos: [
      "Conciliar comisiones y dejar el reclamo listo, con evidencia.",
      "Trámites con responsable y plazo, ligados a mensajes.",
      "Cobranza y renovaciones, con el pago verificado antes de darlo por bueno.",
      "Aprobaciones en un clic y tablero de dirección.",
    ],
  },
  {
    titulo: "Después",
    texto: "Cotizar, emitir y abrir el despacho a cliente y subagente.",
    puntos: [
      "Captura por ramo y comparativos con versiones.",
      "La cotización aceptada genera póliza, recibos y comisión esperada sin recapturar.",
      "Un espacio para el cliente y otro para el subagente.",
      "Alertas de cédula y transferencia de cartera con bitácora.",
    ],
  },
];

export default function LoQueVienePage() {
  return (
    <>
      <VisionPixel />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="bg-white">
        <article>
          <header className="border-b border-line bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/15 px-3 py-1 text-sm font-semibold text-[#92400E]">
                <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                En desarrollo
              </p>
              <h1 className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                El CRM que Orquesta está construyendo
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft sm:text-lg">
                Los agentes de IA operan la cartera. Las personas supervisan las excepciones,
                aprueban lo sensible y se quedan con la relación del cliente. Esta página
                describe el producto en curso, no una promesa ya entregada.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Hoy puedes ver un primer recorte en el{" "}
                <Link href="/demo" className="font-semibold text-cobalt hover:underline">
                  demo
                </Link>
                , con datos ficticios: el centro de mando, una póliza y los agentes de IA.
              </p>
              <nav className="mt-8 flex flex-wrap gap-2" aria-label="En esta página">
                {[
                  ["#idea", "La idea"],
                  ["#modulos", "Módulos"],
                  ["#datos", "Datos"],
                  ["#automatizaciones", "Automatizaciones"],
                  ["#autonomia", "Autonomía"],
                  ["#fases", "Fases"],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink-soft hover:border-cobalt/40 hover:text-ink"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          </header>

          <section id="idea" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">La idea</p>
              <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.03em] text-ink">
                Hecho para que lo operen agentes, y lo dirijan personas
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                Un despacho puede trabajar sin automatizar cada paso. No puede trabajar sin
                un registro claro de la cartera. Orquesta construye ese registro para que
                los agentes de IA hagan el trabajo operativo y las personas decidan lo que
                importa. El trabajo manual de recapturar lo mismo deja de ser el centro del día.
              </p>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-mist p-6">
                  <h3 className="text-lg font-semibold text-ink">Hecho para captura humana</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                    <li>Una persona teclea en pantallas y vuelve a capturar.</li>
                    <li>El dato vale lo que alguien escribió.</li>
                    <li>Los recordatorios van pegados encima del sistema.</li>
                    <li>El estado es un texto que cada quien escribe distinto.</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-cobalt/30 bg-white p-6">
                  <h3 className="text-lg font-semibold text-ink">Hecho para agentes de IA</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
                    <li>Los agentes operan. Las personas supervisan excepciones, aprobaciones y la relación.</li>
                    <li>Cada dato trae origen, confianza y evidencia.</li>
                    <li>Los agentes se despiertan con eventos y respetan una política por acción.</li>
                    <li>El estado bloquea lo que ya no se debe cobrar ni reclamar.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-line bg-ice">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Cómo está pensado</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink">Del documento al centro de mando</h2>
              <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Fuentes", "Portales, PDF, Excel, estados de cuenta y mensajes."],
                  ["Ingesta", "Se extrae con confianza y se normaliza por aseguradora."],
                  ["Núcleo", "El registro canónico y los estados que no se contradicen."],
                  ["Personas", "Lo permitido se escribe. Lo sensible espera tu clic."],
                ].map(([titulo, texto], index) => (
                  <li key={titulo} className="rounded-2xl border border-line bg-white p-5">
                    <p className="font-mono text-xs font-medium text-cobalt">0{index + 1}</p>
                    <h3 className="mt-2 font-semibold text-ink">{titulo}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{texto}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="modulos" className="scroll-mt-24 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Módulos · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Lo que va a vivir en el CRM
              </h2>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {MODULOS.map((modulo) => (
                  <article key={modulo.titulo} className="rounded-2xl border border-line p-6">
                    <h3 className="text-lg font-semibold text-ink">{modulo.titulo}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{modulo.texto}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="datos" className="scroll-mt-24 border-t border-line bg-ice">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Datos · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Un registro que los agentes pueden usar sin adivinar
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                Cada campo que se puede editar guarda de dónde salió —portal, PDF, agente de IA
                o una persona—, qué tan confiable es y dónde está la evidencia. Se crea una
                versión. No se pisa el dato anterior. La misma operación, repetida, no duplica el registro.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {DATOS.map((entidad) => (
                  <article key={entidad.titulo} className="rounded-2xl border border-line bg-white p-5">
                    <h3 className="font-semibold text-ink">{entidad.titulo}</h3>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                      {entidad.puntos.map((punto) => (
                        <li key={punto}>{punto}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="automatizaciones" className="scroll-mt-24 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Automatizaciones · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Seis trabajos que el despacho deja de perseguir a mano
              </h2>
              <div className="mt-10 grid gap-4 lg:grid-cols-2">
                {AUTOMATIZACIONES.map((item) => (
                  <article key={item.titulo} className="rounded-2xl border border-line p-6">
                    <h3 className="text-lg font-semibold text-ink">{item.titulo}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{item.texto}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="autonomia" className="scroll-mt-24 border-t border-line bg-ice">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Autonomía · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Cada acción tiene una regla, no una costumbre
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                En el demo ya puedes mover tres niveles —automático, requiere aprobación y
                prohibido— sobre acciones de ejemplo. El producto completo afina esa política.
              </p>
              <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="border-b border-line text-xs font-semibold uppercase tracking-wide text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Acción</th>
                      <th className="px-4 py-3 font-semibold">Nivel</th>
                      <th className="px-4 py-3 font-semibold">Límite</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {AUTONOMIA.map(([accion, nivel, limite]) => (
                      <tr key={accion}>
                        <td className="px-4 py-3 font-medium text-ink">{accion}</td>
                        <td className="px-4 py-3 text-ink-soft">{nivel}</td>
                        <td className="px-4 py-3 text-muted">{limite}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section id="fases" className="scroll-mt-24 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Fases · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Ahora, siguiente y después
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                Sin fechas. El orden es el del producto, no un calendario.
              </p>
              <ol className="mt-10 grid gap-4 lg:grid-cols-3">
                {FASES.map((fase) => (
                  <li key={fase.titulo} className="rounded-2xl border border-line p-6">
                    <h3 className="text-xl font-semibold text-ink">{fase.titulo}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-soft">{fase.texto}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                      {fase.puntos.map((punto) => (
                        <li key={punto}>{punto}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="border-t border-line bg-ink text-white">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-[#FBBF24]">En desarrollo</p>
              <h2 className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-[-0.03em]">
                El acceso anticipado es para verlo con tu cartera
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#CBD5E1]">{OFFER_LINE}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/#acceso-anticipado">{CTA_LABEL}</Link>
                </Button>
                <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                  <Link href="/demo">Probar el demo</Link>
                </Button>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
