import { NextResponse } from 'next/server';
import { BUSINESS_CONTACT } from '@/constants';

const MAX_BODY_BYTES = 4_096;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const DEFAULT_ORIGIN = 'https://pypore-mvp.vercel.app';

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

type DeliveryOutcome =
  | { ok: true; deliveredVia: 'resend' | 'formsubmit' }
  | { ok: false; needsActivation: boolean; reason: string };

function sanitizeSingleLine(value: string, maxLength: number): string {
  return value.replace(/[\x00-\x1F\x7F]/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMultiline(value: string, maxLength: number): string {
  return value.replace(/[\x00-\x09\x0B-\x1F\x7F]/g, ' ').trim().slice(0, maxLength);
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim() || 'unknown';
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = rateLimitStore.get(ip);
  if (!existing || now >= existing.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function resolveRequestOrigin(request: Request): { origin: string; referer: string } {
  const rawOrigin = request.headers.get('origin')?.trim();
  const origin = rawOrigin && /^https?:\/\/.+/.test(rawOrigin) ? rawOrigin : DEFAULT_ORIGIN;
  const rawReferer = request.headers.get('referer')?.trim();
  const referer = rawReferer && /^https?:\/\/.+/.test(rawReferer) ? rawReferer : `${origin}/`;
  return { origin, referer };
}

async function sendViaResend(params: {
  apiKey: string;
  recipientEmail: string;
  replyTo: string;
  topic: string;
  message: string;
}): Promise<DeliveryOutcome> {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL?.trim() || 'Pyporé <onboarding@resend.dev>',
        to: [params.recipientEmail],
        reply_to: params.replyTo,
        subject: `[Pyporé] ${params.topic} — ${params.replyTo}`,
        text: `Nuevo contacto desde Pyporé\n\nMotivo: ${params.topic}\nCorreo: ${params.replyTo}\n\nMensaje:\n${params.message}`,
      }),
    });

    if (res.ok) {
      return { ok: true, deliveredVia: 'resend' };
    }

    const detail = await res.text().catch(() => '');
    console.error('[api/contact] Resend rejected request', { status: res.status, detail });
    return { ok: false, needsActivation: false, reason: `Resend HTTP ${res.status}` };
  } catch (error) {
    console.error('[api/contact] Resend error', error);
    return { ok: false, needsActivation: false, reason: 'Resend network error' };
  }
}

async function sendViaFormSubmit(params: {
  target: string;
  senderEmail: string;
  topic: string;
  message: string;
  origin: string;
  referer: string;
  userAgent: string;
}): Promise<DeliveryOutcome> {
  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(params.target)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: params.origin,
          Referer: params.referer,
          'User-Agent': params.userAgent,
        },
        body: JSON.stringify({
          _subject: `[Pyporé] ${params.topic} — ${params.senderEmail}`,
          _replyto: params.senderEmail,
          _captcha: 'false',
          _template: 'table',
          _url: params.referer,
          email: params.senderEmail,
          motivo: params.topic,
          mensaje: params.message,
        }),
      }
    );

    const rawText = await res.text();
    let parsed: { success?: unknown; message?: unknown } | null = null;
    try {
      parsed = JSON.parse(rawText) as { success?: unknown; message?: unknown };
    } catch {
      parsed = null;
    }

    const succeeded =
      res.ok && (parsed?.success === true || parsed?.success === 'true');

    if (succeeded) {
      return { ok: true, deliveredVia: 'formsubmit' };
    }

    const providerMessage =
      typeof parsed?.message === 'string' ? parsed.message : rawText.slice(0, 200);
    const needsActivation = /activat/i.test(providerMessage);

    console.warn('[api/contact] FormSubmit did not confirm delivery', {
      status: res.status,
      needsActivation,
      providerMessage,
    });

    return {
      ok: false,
      needsActivation,
      reason: providerMessage || `FormSubmit HTTP ${res.status}`,
    };
  } catch (error) {
    console.error('[api/contact] FormSubmit error', error);
    return { ok: false, needsActivation: false, reason: 'FormSubmit network error' };
  }
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      { error: 'Demasiados intentos. Esperá un minuto antes de volver a enviar.' },
      { status: 429 }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ error: 'No se pudo leer la solicitud.' }, { status: 400 });
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'El mensaje excede el tamaño máximo permitido.' }, { status: 413 });
  }

  let body: { email?: unknown; message?: unknown; topic?: unknown };
  try {
    body = JSON.parse(rawText) as { email?: unknown; message?: unknown; topic?: unknown };
  } catch {
    return NextResponse.json({ error: 'Formato de solicitud inválido.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? sanitizeSingleLine(body.email, 160) : '';
  const message = typeof body.message === 'string' ? sanitizeMultiline(body.message, 1500) : '';
  const topic =
    typeof body.topic === 'string'
      ? sanitizeSingleLine(body.topic, 100) || 'Piloto Comercial / Inversión'
      : 'Piloto Comercial / Inversión';

  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: 'Ingresá un correo electrónico válido.' }, { status: 400 });
  }

  if (message.length < 6) {
    return NextResponse.json(
      { error: 'Escribí un breve detalle sobre tu consulta o establecimiento.' },
      { status: 400 }
    );
  }

  const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || BUSINESS_CONTACT.email;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (resendApiKey) {
    const resendOutcome = await sendViaResend({
      apiKey: resendApiKey,
      recipientEmail,
      replyTo: email,
      topic,
      message,
    });
    if (resendOutcome.ok) {
      return NextResponse.json({ ok: true, deliveredVia: resendOutcome.deliveredVia });
    }
  }

  const { origin, referer } = resolveRequestOrigin(request);
  const userAgent =
    request.headers.get('user-agent')?.trim() ||
    'Mozilla/5.0 (compatible; PyporeContact/1.0; +https://pypore-mvp.vercel.app)';
  const formSubmitTarget = process.env.FORMSUBMIT_TARGET?.trim() || recipientEmail;

  const formSubmitOutcome = await sendViaFormSubmit({
    target: formSubmitTarget,
    senderEmail: email,
    topic,
    message,
    origin,
    referer,
    userAgent,
  });

  if (formSubmitOutcome.ok) {
    return NextResponse.json({ ok: true, deliveredVia: formSubmitOutcome.deliveredVia });
  }

  if (formSubmitOutcome.needsActivation) {
    return NextResponse.json(
      {
        error: `Falta confirmar el enlace "Activate Form" enviado a ${recipientEmail} (revisá Bandeja o Spam). Mientras tanto, podés enviar tu mensaje por Gmail directo.`,
        code: 'ACTIVATION_REQUIRED',
        allowClientFormSubmit: false,
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      error: 'No pudimos completar el envío automático desde el servidor.',
      code: 'EMAIL_PROVIDER_UNAVAILABLE',
      allowClientFormSubmit: true,
    },
    { status: 503 }
  );
}
