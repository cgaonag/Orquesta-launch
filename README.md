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
| `WAITLIST_WEBHOOK_URL` | A dónde se manda cada lead en JSON. Opcional. |
| `RESEND_API_KEY` | API key de Resend. Opcional. |
| `WAITLIST_NOTIFY_EMAIL` | Quién recibe el aviso. Opcional. Hay que poner las dos variables de Resend. |
| `WAITLIST_FROM_EMAIL` | Remitente. Si no verificas un dominio, usa `Orquesta <onboarding@resend.dev>`. |

`POST /api/waitlist` valida nombre y correo, trae un campo honeypot (`orq_hp`) y, si el correo ya existe, actualiza WhatsApp, CRM o cartera en lugar de duplicar el registro. El CRM viaja en `crm` (texto opcional, hasta 80 caracteres): se guarda en el NDJSON, se incluye en el JSON del webhook y aparece en el correo de Resend.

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

## Resend en dos minutos

1. Crea una API key en [resend.com](https://resend.com).
2. Pon `RESEND_API_KEY` y `WAITLIST_NOTIFY_EMAIL` (el correo donde quieres el aviso).
3. Mientras no verifiques un dominio, deja `WAITLIST_FROM_EMAIL` en `Orquesta <onboarding@resend.dev>`. Resend solo entrega ese remitente al correo de tu cuenta.
4. Redespliega. El aviso sale cuando alguien entra a la lista o actualiza sus datos.

---

## English

Early-access landing page for Orquesta, an operations platform for insurance agents and brokerages in Mexico and LATAM.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The waitlist works out of the box. Leads are appended to `data/waitlist.ndjson`, or `/tmp/orquesta-waitlist.ndjson` when the filesystem is read-only. The optional `crm` field (what CRM the agency uses, max 80 characters) is stored with the lead, forwarded on the webhook payload, and included in the Resend notification.

Set `WAITLIST_WEBHOOK_URL` to forward each lead as JSON (Google Apps Script, Zapier, or Make). Set `RESEND_API_KEY` and `WAITLIST_NOTIFY_EMAIL` to also email yourself. Deploy on Vercel as a normal Next.js app and add the same variables there. The Apps Script above is the two-minute path into Google Sheets: deploy it as a web app anyone can call, then paste the `/exec` URL into `WAITLIST_WEBHOOK_URL`.
