import React from 'react';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { About } from './components/About';
import { Curriculum } from './components/Curriculum';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { Testimonials } from './components/Testimonials';
import { EarningsCalculator } from './components/EarningsCalculator';
import { Results } from './components/Results';
import { Bonuses } from './components/Bonuses';

function App() {
  return (
    <div className="min-h-screen font-sans bg-brand-surface selection:bg-brand-soft selection:text-brand-dark">
      <header className="detox-offer-bar">
        <a href="https://pay.cakto.com.br/c5wgs6f" target="_blank" rel="noopener noreferrer">
          <span className="detox-offer-tag">Atualizado</span>
          <strong>De <s>R$ 197</s> por R$ 47.</strong>{' '}
          <span className="detox-offer-detail">Novas aulas + Bônus de Drenagem.</span>
        </a>
      </header>
      <main>
        <Hero />
        <EarningsCalculator />
        <PainPoints />
        <About />
        <Curriculum />
        <Bonuses />
        <Results />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}

export default App;
