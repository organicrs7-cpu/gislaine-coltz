import React, { createContext, useContext, useEffect, useState } from 'react';

// Quem está fora do Brasil vê os valores em dólar. O checkout da Cakto converte sozinho
// o produto em reais e soma o imposto do país, por isso o preço em dólar fica com folga.
export type Region = 'BR' | 'INTL';

const STORAGE_KEY = 'gc_pais';

const regionFromCountry = (country: string | null | undefined): Region =>
  !country || country.toUpperCase() === 'BR' ? 'BR' : 'INTL';

const readStored = (): string | null => {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const store = (country: string) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, country);
  } catch {
    /* navegador sem storage: só não guarda */
  }
};

const RegionContext = createContext<Region>('BR');

export const RegionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // ?pais=US força um país, para testar a página como se estivesse fora
  const forced = new URLSearchParams(window.location.search).get('pais');
  const initial = forced || readStored();
  const [region, setRegion] = useState<Region>(regionFromCountry(initial));

  useEffect(() => {
    if (forced) {
      store(forced.toUpperCase());
      return;
    }
    if (readStored()) return;
    fetch('/api/geo')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const country = data?.country || 'BR';
        store(country);
        setRegion(regionFromCountry(country));
      })
      .catch(() => {
        /* sem resposta: fica em reais */
      });
  }, [forced]);

  return <RegionContext.Provider value={region}>{children}</RegionContext.Provider>;
};

export const useRegion = () => useContext(RegionContext);

export const useIsIntl = () => useRegion() === 'INTL';

// Formata um valor da página: em reais no Brasil, em dólar fora dele
export const useMoney = () => {
  const intl = useIsIntl();
  return (brl: string, usd: string) => (intl ? `US$ ${usd}` : `R$ ${brl}`);
};
