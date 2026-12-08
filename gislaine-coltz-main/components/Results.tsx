import React from 'react';

export const Results: React.FC = () => (
  <section id="resultados" aria-labelledby="results-title" className="bg-white py-16 md:py-24">
    <div className="container mx-auto px-6">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-gc-dark">Bônus incluso: Protocolo Detox</span>
        <h2 id="results-title" className="mt-3 text-3xl font-bold text-gc-text md:text-5xl">Resultados <span className="text-gc-dark">do método</span></h2>
        <p className="mt-4 text-gray-500">Registros do Protocolo Detox compartilhados pela Gi. Você recebe esse curso como bônus da formação em Drenagem.</p>
      </div>
      <div className="mx-auto grid max-w-sm grid-cols-1 gap-6 sm:max-w-3xl sm:grid-cols-2">
        {[1, 2].map(number => (
          <figure key={number} className="overflow-hidden rounded-3xl border border-gc-primary/40 bg-gc-light shadow-lg">
            <img
              src={`/detox/images/resultados/resultado-detox-${number}.jpeg`}
              alt={`Registro ${number} da região abdominal, compartilhado pela Gi como resultado do Protocolo Detox`}
              width={900}
              height={1600}
              loading="lazy"
              className="block h-auto w-full"
            />
          </figure>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-gray-500">Resultados individuais podem variar. As imagens não representam garantia de resultado.</p>
    </div>
  </section>
);
