import React, { useEffect, useRef, useState } from 'react';
import { Copy, Ticket, X } from 'lucide-react';

const COUPON = 'ALUNOGI';
const CHECKOUT = 'https://pay.cakto.com.br/a4ocx66';
const SESSION_KEY = 'gc_coupon_alunogi_shown';

export const CouponPopup: React.FC = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const code = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [remaining, setRemaining] = useState(60);
  const [copyFailed, setCopyFailed] = useState(false);
  const [copying, setCopying] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch { /* Storage restrictions must not break the page. */ }

    let ready = false;
    let shown = false;
    const show = () => {
      if (!ready || shown || document.hidden) return;
      shown = true;
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* Optional persistence. */ }
      setOpen(true);
    };
    const delay = window.setTimeout(() => { ready = true; show(); }, 30_000);
    document.addEventListener('visibilitychange', show);
    return () => {
      clearTimeout(delay);
      document.removeEventListener('visibilitychange', show);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const modal = dialog.current;
    const previousOverflow = document.body.style.overflow;
    modal?.showModal();
    document.body.style.overflow = 'hidden';
    const deadline = Date.now() + 60_000;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (!seconds) setOpen(false);
    };
    const timer = window.setInterval(tick, 250);
    return () => {
      clearInterval(timer);
      modal?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const copyAndGo = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (copying) return;
    // The existing capture listener decorates this href with the visitor's UTMs.
    const destination = event.currentTarget.href;
    setCopying(true);
    let copied = false;
    try {
      await navigator.clipboard.writeText(COUPON);
      copied = true;
    } catch {
      code.current?.focus();
      code.current?.select();
      try { copied = document.execCommand('copy'); } catch { /* Show manual fallback below. */ }
    }
    if (copied) {
      window.location.assign(destination);
    } else {
      setCopyFailed(true);
      setCopying(false);
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="coupon-title"
      aria-describedby="coupon-description"
      onCancel={() => setOpen(false)}
      onClose={() => setOpen(false)}
      className="m-auto w-[calc(100%_-_2rem)] max-w-md max-h-[90dvh] overflow-y-auto rounded-3xl border border-gc-gold/40 bg-gc-light p-6 sm:p-8 text-gc-text shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Fechar cupom" className="absolute right-3 top-3 rounded-full p-3 hover:bg-gc-primary focus-visible:outline focus-visible:outline-2">
        <X size={20} />
      </button>
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gc-primary">
        <Ticket className="text-gc-dark" size={28} />
      </div>
      <h2 id="coupon-title" className="text-center text-2xl sm:text-3xl font-bold">Um cupom especial para você</h2>
      <p id="coupon-description" className="mt-3 text-center text-sm leading-relaxed">Copie o código e aplique no checkout da Drenagem.</p>
      <label htmlFor="coupon-code" className="mt-6 block text-center text-xs font-semibold uppercase tracking-widest">Seu cupom</label>
      <input ref={code} id="coupon-code" value={COUPON} readOnly onFocus={(event) => event.target.select()} className="mt-2 w-full rounded-xl border-2 border-dashed border-gc-dark/40 bg-white p-4 text-center text-3xl font-bold tracking-widest text-gc-dark" />
      <p className="my-5 text-center text-sm">Esta janela fecha em <span className="font-bold tabular-nums">{Math.floor(remaining / 60).toString().padStart(2, '0')}:{(remaining % 60).toString().padStart(2, '0')}</span></p>
      <a href={CHECKOUT} onClick={copyAndGo} aria-disabled={copying} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gc-dark px-4 py-4 text-center font-bold text-white motion-safe:animate-pulse hover:!animate-none focus:!animate-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gc-dark">
        <Copy size={18} className="shrink-0" /> {copying ? 'Abrindo checkout...' : 'Copiar cupom e ir para o checkout'}
      </a>
      {copyFailed && <div className="mt-4 text-center text-sm" role="status">
        <p>Não foi possível copiar automaticamente. Selecione e copie ALUNOGI acima.</p>
        <a href={CHECKOUT} className="mt-3 inline-block font-bold underline">Continuar para o checkout</a>
      </div>}
      <button type="button" onClick={() => setOpen(false)} className="mx-auto mt-5 block px-3 py-2 text-sm underline">Continuar vendo o curso</button>
    </dialog>
  );
};
