'use client';

import { FormEvent, useId, useRef, useState } from 'react';
import { CheckCircle2, ExternalLink, Loader2, Mail, Send, TriangleAlert, X } from 'lucide-react';
import { BUSINESS_CONTACT } from '@/constants';

interface PilotContactModalProps {
  buttonLabel: string;
  topic?: string;
  className?: string;
  iconSize?: number;
}

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export function PilotContactModal({
  buttonLabel,
  topic = 'Piloto Comercial / Inversión',
  className = '',
  iconSize = 15,
}: PilotContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [errorText, setErrorText] = useState('');

  const isPointerOutside = (event: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return false;
    }
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const openModal = () => {
    setStatus('idle');
    setErrorText('');
    dialogRef.current?.showModal();
  };

  const handleSubmit = async (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    setStatus('loading');
    setErrorText('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          message: message.trim(),
          topic,
        }),
      });

      const data = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        setErrorText(data?.error ?? 'No se pudo enviar tu consulta. Reintentá.');
        setStatus('error');
        return;
      }

      setStatus('success');
      setEmail('');
      setMessage('');
    } catch {
      setErrorText('Error de conexión. Podés reintentar o abrir Gmail directo.');
      setStatus('error');
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    BUSINESS_CONTACT.email
  )}&su=${encodeURIComponent(`Pyporé — ${topic}`)}&body=${encodeURIComponent(
    `Mi correo: ${email}\n\n${message}`
  )}`;

  return (
    <>
      <button type="button" onClick={openModal} className={className}>
        <Mail size={iconSize} />
        <span>{buttonLabel}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        onPointerDown={(event) => {
          if (!('closedBy' in HTMLDialogElement.prototype)) {
            pressedOutsideRef.current = isPointerOutside(event);
          }
        }}
        onPointerUp={(event) => {
          if (
            !('closedBy' in HTMLDialogElement.prototype) &&
            pressedOutsideRef.current &&
            isPointerOutside(event)
          ) {
            dialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto w-[min(92dvw,28rem)] rounded-2xl border border-emerald-800 bg-white p-0 text-stone-900 shadow-2xl backdrop:bg-emerald-950/75 backdrop:backdrop-blur-xs"
      >
        <div className="flex items-center justify-between gap-3 bg-emerald-950 px-5 py-4 text-white">
          <div>
            <h2 id={titleId} className="text-sm font-bold tracking-tight">
              {buttonLabel}
            </h2>
            <p className="text-[11px] text-emerald-300/80">
              Enviá tu consulta directo a {BUSINESS_CONTACT.email}
            </p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Cerrar formulario"
              className="rounded-lg p-1.5 text-emerald-200 transition hover:bg-emerald-900 hover:text-white"
            >
              <X size={18} />
            </button>
          </form>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-stone-700">
              Tu correo electrónico
            </span>
            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nombre@empresa.com"
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-stone-700">
              Mensaje (establecimiento, frigorífico o consulta)
            </span>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Contanos cuántas cabezas operás, si te interesa el piloto en Corrientes o una reunión comercial..."
              className="w-full resize-none rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
          </label>

          {status === 'success' && (
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
              <p className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
                Consulta enviada. Nos pondremos en contacto a la brevedad.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800"
            >
              <TriangleAlert size={15} className="mt-0.5 shrink-0 text-red-600" />
              <p>{errorText}</p>
            </div>
          )}

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-900 disabled:opacity-70"
            >
              {status === 'loading' ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Send size={14} />
              )}
              {status === 'loading' ? 'Enviando…' : 'Enviar consulta'}
            </button>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-[11px] font-semibold text-stone-600 transition hover:bg-stone-50 hover:text-stone-900"
            >
              <span>Abrir en Gmail Web</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </form>
      </dialog>
    </>
  );
}
