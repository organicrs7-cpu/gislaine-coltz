import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Ticket, X } from 'lucide-react';

const CHECKOUT = 'https://pay.cakto.com.br/32gibnw?src=drenagem_popup';
const SESSION_KEY = 'gc_discount_popup_shown';

export const CouponPopup: React.FC = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [remaining, setRemaining] = useState(60);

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
    const delay = window.setTimeout(() => { ready = true; show(); }, 20_000);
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

  return (
    <dialog
      ref={dialog}
      aria-labelledby="discount-title"
      aria-describedby="discount-description"
      onCancel={() => setOpen(false)}
      onClose={() => setOpen(false)}
      className="m-auto w-[calc(100%_-_2rem)] max-w-md max-h-[90dvh] overflow-y-auto rounded-3xl border border-gc-gold/40 bg-gc-light p-6 sm:p-8 text-gc-text shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Fechar oferta" className="absolute right-3 top-3 rounded-full p-3 hover:bg-gc-primary focus-visible:outline focus-visible:outline-2">
        <X size={20} />
      </button>
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gc-primary">
        <Ticket className="text-gc-dark" size={28} />
      </div>
      <h2 id="discount-title" className="text-center text-2xl sm:text-3xl font-bold">Uma condição especial para você</h2>
      <p id="discount-description" className="mt-3 text-center text-sm leading-relaxed">Mais desconto na sua formação em Drenagem. Sem precisar aplicar cupom.</p>
      <div className="mt-6 rounded-2xl border border-gc-gold/40 bg-white p-5 text-center">
        <p className="text-sm text-gray-500">De <s>R$ 297,00</s> por</p>
        <p className="mt-2 text-4xl font-bold text-gc-dark">R$ 237,45</p>
        <p className="mt-2 text-sm font-semibold text-gc-dark">R$ 59,55 a menos que a oferta da página</p>
      </div>
      <p className="my-5 text-center text-sm">Esta janela fecha em <span className="font-bold tabular-nums">{Math.floor(remaining / 60).toString().padStart(2, '0')}:{(remaining % 60).toString().padStart(2, '0')}</span></p>
      <a href={CHECKOUT} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gc-dark px-4 py-4 text-center font-bold text-white motion-safe:animate-pulse hover:!animate-none focus:!animate-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gc-dark">
        <ArrowRight size={18} className="shrink-0" /> Quero aproveitar esse desconto
      </a>
      <button type="button" onClick={() => setOpen(false)} className="mx-auto mt-5 block px-3 py-2 text-sm underline">Continuar vendo o curso</button>
    </dialog>
  );
};
