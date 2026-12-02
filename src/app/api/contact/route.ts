import { NextResponse } from 'next/server';
import { BUSINESS_CONTACT } from '@/constants';

const MAX_BODY_BYTES = 4_096;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function sanitizeText(value: string, maxLength: number): string {
  return value.replace(/[\x00-\x1F\x7F]/g, ' ').trim().slice(0, maxLength);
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

  const email = typeof body.email === 'string' ? sanitizeText(body.email, 160) : '';
  const message = typeof body.message === 'string' ? sanitizeText(body.message, 1500) : '';
  const topic =
    typeof body.topic === 'string'
      ? sanitizeText(body.topic, 100)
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

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Pyporé <onboarding@resend.dev>',
          to: [BUSINESS_CONTACT.email],
          reply_to: email,
          subject: `[Pyporé] ${topic} — ${email}`,
          text: `Nuevo contacto desde Pyporé\n\nMotivo: ${topic}\nCorreo: ${email}\n\nMensaje:\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({ ok: true, deliveredVia: 'resend' });
      }
    } catch (error) {
      console.error('[api/contact] Resend error', error);
    }
  }

  try {
    const formSubmitRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(BUSINESS_CONTACT.email)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Pyporé] ${topic} — ${email}`,
          email,
          motivo: topic,
          mensaje: message,
        }),
      }
    );

    if (formSubmitRes.ok) {
      return NextResponse.json({ ok: true, deliveredVia: 'formsubmit' });
    }
  } catch (error) {
    console.error('[api/contact] FormSubmit error', error);
  }

  console.info('[api/contact] Lead captured in server log', { topic, email, message });
  return NextResponse.json({ ok: true, deliveredVia: 'server-log' });
}
