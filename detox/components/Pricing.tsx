import React from 'react';
import { Button } from './Button';
import { Check, ShieldCheck, Lock, CreditCard, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

export const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="py-24 bg-white relative">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-full h-1/2 bg-brand-surface -skew-y-3 z-0"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-5xl mx-auto">

                    <div className="grid md:grid-cols-2 gap-8 items-stretch">
                        {/* Left Side: Product Value */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="bg-brand-primary text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col justify-between"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-[80px] -mr-16 -mt-16"></div>

                            <div>
                                <h2 className="text-3xl font-bold mb-2">Protocolo Detox</h2>
                                <p className="text-brand-soft text-sm uppercase tracking-wider mb-8">Com Manta Térmica</p>

                                <div className="space-y-3.5">
                                    <h3 className="text-lg font-semibold border-b border-white/20 pb-2 mb-4">Tudo o que você leva hoje:</h3>
                                    {[
                                        { text: <><strong>Aulas Práticas Gravadas na Maca</strong> — passo a passo completo do Protocolo Detox</> },
                                        { text: <><strong>Finalização Detox + Ativação</strong> — como potencializar cada atendimento</> },
                                        { text: <><strong>Guia Completo de Produtos</strong> — o que usar, rendimento e <strong>links diretos de compra</strong></> },
                                        { text: <><strong>Escolha da Melhor Manta Térmica</strong> — qual modelo comprar com <strong>link direto</strong></> },
                                        { text: <><strong>Precificação, Combos e Pacotes</strong> — quanto cobrar para lucrar muito mais</> },
                                        {
                                            highlight: true,
                                            text: <><strong>BÔNUS EXCLUSIVO: AULA DE MANOBRAS DE DRENAGEM</strong> <span className="block text-xs text-brand-soft font-normal mt-0.5">+ condição especial exclusiva para alunas no curso completo</span></>
                                        },
                                        { text: <><strong>E-book: Alimentos que Ajudam o Sistema Linfático</strong></> },
                                        { text: <><strong>E-book Técnico de Apoio do Protocolo</strong></> },
                                        { text: <><strong>Kit com 4 PDFs Extras</strong> — caderno de estudo, checklist, fichas e custos/divulgação</> },
                                        { text: <><strong>Suporte Direto no WhatsApp da Gi</strong> — tire suas dúvidas direto com a professora</> },
                                        { text: <><strong>Acesso Imediato à Edição Atualizada</strong> — tudo já liberado na área de membros</> }
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.15 + (i * 0.05) }}
                                            className={`flex items-start gap-3.5 ${
                                                item.highlight
                                                    ? 'bg-white/15 border border-white/30 rounded-2xl p-3.5 -mx-2 shadow-sm'
                                                    : ''
                                            }`}
                                        >
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                                item.highlight ? 'bg-white text-brand-primary' : 'bg-white/20 text-white'
                                            }`}>
                                                <Check className="w-4 h-4" />
                                            </div>
                                            <span className={`text-sm leading-snug ${
                                                item.highlight ? 'text-white font-bold tracking-wide' : 'text-brand-surface font-light'
                                            }`}>
                                                {item.text}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-white/10">
                                <div className="flex items-center gap-3 opacity-80">
                                    <ShieldCheck className="w-8 h-8" />
                                    <div className="text-sm">
                                        <p className="font-semibold">Garantia de 7 Dias</p>
                                        <p className="text-xs">Risco Zero. Seu dinheiro de volta.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side: Checkout Action */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                            className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col justify-center"
                        >
                            <div className="text-center mb-8">
                                <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                    Promoção de Fim de Ano
                                </span>
                            </div>

                            <div className="text-center mb-8">
                                <p className="text-gray-400 line-through mb-1">De R$ 197,00</p>
                                <div className="flex items-center justify-center text-brand-dark gap-2">
                                    <span className="text-3xl font-medium">R$</span>
                                    <span className="text-6xl font-bold tracking-tighter">47,00</span>
                                </div>
                                <p className="text-brand-primary font-semibold mt-2">Mais de 75% de desconto</p>
                                <p className="text-gray-500 mt-2">Economize R$ 150 no protocolo completo.</p>
                                <p className="text-gray-500 text-sm mt-2">Pague com Pix ou cartão. Parcelamento disponível no checkout.</p>
                            </div>

                            <a href="https://pay.cakto.com.br/c5wgs6f" target="_blank" rel="noopener noreferrer" className="w-full block">
                                <Button fullWidth className="px-6 py-4 text-sm sm:text-base font-bold tracking-wide shadow-brand-primary/40 animate-pulse whitespace-nowrap">
                                    QUERO APROVEITAR A OFERTA
                                </Button>
                            </a>

                            <div className="mt-6 flex flex-col items-center gap-3">
                                <div className="flex items-center gap-2 text-gray-400 text-xs">
                                    <Lock className="w-3 h-3" />
                                    <span>Ambiente 100% Seguro</span>
                                </div>
                                <div className="flex gap-3 grayscale opacity-50">
                                    <CreditCard className="w-6 h-6" />
                                    <Smartphone className="w-6 h-6" />
                                    {/* Add more payment icons representation if needed */}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 }}
                        className="text-center text-gray-500 mt-12 text-sm max-w-2xl mx-auto"
                    >
                        Uma única aplicação deste protocolo em uma cliente já paga o seu investimento. O restante é <strong className="text-brand-primary">LUCRO PURO</strong> no seu bolso.
                    </motion.p>
                </div>
            </div>
        </section>
    );
};
