# Orquesta

Landing de acceso anticipado para **Orquesta**, el centro de mando de agentes de seguros y promotorías en México y LATAM.

El formulario funciona de inmediato. Si no configuras un webhook ni Resend, cada registro se guarda en `data/waitlist.ndjson`. En un entorno de solo lectura (Vercel) el archivo cae en `/tmp/orquesta-waitlist.ndjson`.

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:4317](http://localhost:4317).

```bash
npm run typecheck
npm run build
npm start
```

## Variables

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública, para los enlaces de Open Graph. |
| `NEXT_PUBLIC_META_PIXEL_ID` | ID numérico del Píxel de Meta. Si falta, se usa el ID por defecto de `src/lib/meta-pixel.ts`. Un valor numérico lo reemplaza. Se incrusta al construir. |
| `WAITLIST_WEBHOOK_URL` | A dónde se manda cada lead en JSON. Opcional. |
| `RESEND_API_KEY` | API key de Resend. Envía el correo de bienvenida al lead. Si falta, el registro igual se guarda y el salto queda en el log. |
| `WAITLIST_NOTIFY_EMAIL` | Aviso interno opcional. Requiere `RESEND_API_KEY`. |
| `WAITLIST_FROM_EMAIL` | Remitente del aviso interno. El correo de bienvenida siempre sale de `Orquesta <hola@getorquesta.com.mx>`. |

`POST /api/waitlist` valida nombre y correo, trae un campo honeypot (`orq_hp`) y, si el correo ya existe, actualiza WhatsApp, CRM o cartera en lugar de duplicar el registro. El CRM viaja en `crm` (texto opcional, hasta 80 caracteres): se guarda en el NDJSON, se incluye en el JSON del webhook y aparece en el aviso interno de Resend.

## Píxel de Meta

El código base del píxel usa el ID por defecto de `src/lib/meta-pixel.ts`. `NEXT_PUBLIC_META_PIXEL_ID` lo reemplaza solo si trae un ID numérico.

1. Para usar otro píxel, copia su ID numérico en Events Manager.
2. En Vercel: **Settings → Environment Variables**. Nombre: `NEXT_PUBLIC_META_PIXEL_ID`. Valor: ese ID. Márcalo para Production y, si quieres medirlo ahí, también para Preview.
3. Redeploy. Las variables `NEXT_PUBLIC_` quedan fijas en el build.
4. En local, pon la misma variable en `.env.local` y reinicia `npm run dev`.

El único punto de configuración en el código es `src/lib/meta-pixel.ts`. No pongas el ID en otro archivo.

El Píxel no se carga al abrir el sitio. Un aviso de cookies pide Aceptar o Rechazar, con el mismo peso visual. La elección se guarda en el navegador y se puede cambiar desde el pie de página, con el botón Cookies. Antes de aceptar no hay script de Meta ni eventos. Después de aceptar: al cargar una página se envía `PageView`. `Lead` se envía solo cuando `POST /api/waitlist` responde con un registro nuevo (`created`). Una actualización o un correo duplicado no vuelven a disparar `Lead`. Un clic, un error de validación, un fallo de red o el campo oculto antispam tampoco. El clic en WhatsApp envía `Contact`. Al abrir `/lo-que-viene` se envía `ViewContent`.

Al abrir `/demo` se envía el evento personalizado `DemoView` (`fbq('trackCustom', 'DemoView', …)`). No sustituye a `PageView` ni a `Lead`, y no manda datos del formulario.

## Desplegar en Vercel

1. Importa el repositorio. Vercel detecta Next.js; no hace falta un comando especial.
2. En **Environment Variables** copia lo que necesites de `.env.example`.
3. Deploy. El formulario sigue guardando en `/tmp` aunque todavía no conectes Sheets ni Resend.

## Google Sheets en dos minutos

1. Crea una hoja con la pestaña `Leads` y estos encabezados en la fila 1: `Fecha`, `Nombre`, `Correo`, `WhatsApp`, `CRM`, `Cartera`, `Origen`, `Estado`.
2. **Extensiones → Apps Script**, pega esto y guarda:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");
  var body = JSON.parse(e.postData.contents);
  var lead = body.lead || {};
  sheet.appendRow([
    new Date(),
    lead.nombre || "",
    lead.email || "",
    lead.whatsapp || "",
    lead.crm || "",
    lead.carteraLabel || lead.cartera || "",
    lead.source || "",
    body.status || "",
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como tú. Quién tiene acceso: **Cualquiera**.
4. Copia la URL que termina en `/exec` y pégala en `WAITLIST_WEBHOOK_URL`.
5. Vuelve a desplegar en Vercel. Cada registro nuevo o actualizado agrega una fila.

## Correo de bienvenida

Cuando el lead se guarda, `POST /api/waitlist` manda un correo con el SDK de Resend (`resend`):

- De: `Orquesta <hola@getorquesta.com.mx>`
- Reply-to: `hola@getorquesta.com.mx`
- Asunto: `Ya estás dentro de Orquesta`
- Saludo: `Hola {nombre}:` si el formulario trae nombre; si no, `Hola:`
- Cuerpo en texto plano y en HTML

Hace falta `RESEND_API_KEY`. En Resend el dominio `getorquesta.com.mx` tiene que estar verificado para enviar desde `hola@`. Si la llave no está o Resend falla, el error queda en el log y la API responde éxito igual.

El correo sale una vez por persona. El lead guarda `welcomeSentAt` después de un envío aceptado, y Resend deduplica 24 horas con la llave `waitlist-welcome/<correo>`. Si el primer envío falló, un reintento posterior lo vuelve a intentar. En Vercel el archivo vive en `/tmp`, así que la marca es de esa instancia; la llave de Resend cubre el resto durante 24 horas.

`WAITLIST_NOTIFY_EMAIL` sigue siendo un aviso interno aparte. `WAITLIST_FROM_EMAIL` solo cambia el remitente de ese aviso.

## Resend en dos minutos

1. Crea una API key en [resend.com](https://resend.com) y verifica `getorquesta.com.mx`.
2. Pon `RESEND_API_KEY` en Vercel (Production ya puede tenerla).
3. Opcional: `WAITLIST_NOTIFY_EMAIL` para recibir tú el aviso. Mientras no verifiques un dominio, el aviso interno solo puede salir de `Orquesta <onboarding@resend.dev>` hacia el correo de tu cuenta de Resend.
4. Redespliega. Quien entra a la lista recibe el correo de bienvenida.

---

## English

Early-access landing page for Orquesta, an operations platform for insurance agents and brokerages in Mexico and LATAM.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The waitlist works out of the box. Leads are appended to `data/waitlist.ndjson`, or `/tmp/orquesta-waitlist.ndjson` when the filesystem is read-only. The optional `crm` field (what CRM the agency uses, max 80 characters) is stored with the lead, forwarded on the webhook payload, and included in the optional internal Resend notice.

The Meta Pixel loads only after the visitor accepts the cookie banner (`PageView` after that consent, `Lead` only when `POST /api/waitlist` creates a new signup, `Contact` on a WhatsApp click, `ViewContent` on `/lo-que-viene`, and a custom `DemoView` when `/demo` opens). Before consent there is no Meta script and no Meta event. The choice is stored in the browser and can be changed from the footer. The default ID lives in `src/lib/meta-pixel.ts`. Set `NEXT_PUBLIC_META_PIXEL_ID` to a numeric ID to override that default. The variable is inlined at build time; the only reader is `src/lib/meta-pixel.ts`. Set `WAITLIST_WEBHOOK_URL` to forward each lead as JSON (Google Apps Script, Zapier, or Make). Set `RESEND_API_KEY` to email each new lead a welcome message from `Orquesta <hola@getorquesta.com.mx>` after the lead is saved. A missing key or a Resend error is logged and the signup still succeeds. The welcome is sent once: the lead stores `welcomeSentAt`, and Resend dedupes for 24 hours with the idempotency key `waitlist-welcome/<email>`. The greeting uses the captured name (`Hola Ana María López:`) or `Hola:` when the form has no name. Set `WAITLIST_NOTIFY_EMAIL` as well if you also want an internal notice. `WAITLIST_FROM_EMAIL` only affects that internal notice. Deploy on Vercel as a normal Next.js app and add the same variables there. Verify `getorquesta.com.mx` in Resend so `hola@` can send. The Apps Script above is the two-minute path into Google Sheets: deploy it as a web app anyone can call, then paste the `/exec` URL into `WAITLIST_WEBHOOK_URL`.
