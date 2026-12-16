import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

function isValidEmail(email: string) {
  return /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/.test(email);
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Límite de envíos por IP (best-effort, en memoria del proceso).
const WINDOW_MS = 60_000;
const lastByIp = new Map<string, number>();

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

type Body = {
  InputName?: string;
  InputCompany?: string;
  InputEmail?: string;
  InputPhone?: string;
  InputCountry?: string;
  InputSubject?: string;
  InputMessage?: string;
  website?: string; // honeypot
  elapsedMs?: number;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Solicitud inválida." },
      { status: 400 }
    );
  }

  // Anti-bot 1: honeypot. Si viene relleno, es un bot.
  // Respondemos "success" para no darle pistas, pero NO enviamos nada.
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  // Anti-bot 2: envío demasiado rápido (menos de 3s desde que cargó el form).
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 3000) {
    return NextResponse.json({ success: true });
  }

  // Anti-bot 3: límite de 1 mensaje por minuto por IP.
  const ip = clientIp(request);
  const now = Date.now();
  const last = lastByIp.get(ip);
  if (last && now - last < WINDOW_MS) {
    return NextResponse.json(
      { success: false, error: "Demasiados envíos. Espera un minuto." },
      { status: 429 }
    );
  }

  const InputName = (body.InputName ?? "").trim();
  const InputCompany = (body.InputCompany ?? "").trim();
  const InputEmail = (body.InputEmail ?? "").trim();
  const InputPhone = (body.InputPhone ?? "").trim();
  const InputCountry = (body.InputCountry ?? "").trim();
  const InputSubject = (body.InputSubject ?? "").trim();
  const InputMessage = (body.InputMessage ?? "").trim();

  try {
    if (!InputName) throw new Error("Nombre no puede ser nulo");
    if (!InputEmail) throw new Error("Email no puede ser nulo");
    if (!isValidEmail(InputEmail)) throw new Error("Debe ser un Email valido");
    if (!InputMessage) throw new Error("Mensaje no puede ser nulo");

    const host = process.env.SMTP_HOST || "";
    const port = Number(process.env.SMTP_PORT || "465");
    const secure = (process.env.SMTP_SECURE || "true") === "true";
    const user = process.env.SMTP_USER || "";
    const password = process.env.SMTP_PASS || "";
    const fromHeader = process.env.SMTP_FROM || user;
    const toAddress = process.env.SMTP_TO || "";
    const subject =
      process.env.EMAIL_SUBJECT || "Adwise.us: Nuevo Mensaje de posible cliente";

    if (!host || !user || !password || !toAddress) {
      throw new Error(
        "El servicio de correo no está configurado. Defina SMTP_HOST, SMTP_USER, SMTP_PASS y SMTP_TO."
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass: password },
    });

    const row = (label: string, value: string) =>
      value
        ? `<div class="info"><p><strong>${label}:</strong> ${escapeHtml(value)}</p></div>`
        : "";

    const htmlBody = `
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
          .container { background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); max-width: 600px; margin: 0 auto; }
          h2 { color: #1d3562; border-bottom: 2px solid #eeeeee; padding-bottom: 10px; }
          p { color: #444444; line-height: 1.6; }
          .info { margin: 8px 0; }
          .info strong { display: inline-block; width: 120px; color: #1d3562; }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>Nuevo Mensaje de Contacto</h2>
          ${row("Nombre", InputName)}
          ${row("Empresa", InputCompany)}
          ${row("Email", InputEmail)}
          ${row("Teléfono", InputPhone)}
          ${row("País", InputCountry)}
          ${row("Área de interés", InputSubject)}
          ${row("Mensaje", InputMessage)}
        </div>
      </body>
      </html>`;

    await transporter.sendMail({
      from: fromHeader,
      to: toAddress,
      replyTo: { name: InputName, address: InputEmail },
      subject: InputSubject ? `${subject} — ${InputSubject}` : subject,
      html: htmlBody,
    });

    // Registrar el envío para el límite por IP (solo si se envió con éxito).
    lastByIp.set(ip, now);
    // Limpieza oportunista de entradas viejas.
    if (lastByIp.size > 500) {
      for (const [k, ts] of lastByIp) {
        if (now - ts > WINDOW_MS) lastByIp.delete(k);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Tu mensaje ha sido enviado con éxito.",
    });
  } catch (err) {
    const error = err instanceof Error ? err.message : "Error desconocido";
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
