import React from 'react';
import {
  Video,
  Apple,
  MessageCircle,
  Sparkles,
  BookOpen,
  ClipboardCheck,
  FileText,
  Calculator,
  CheckCircle2,
} from 'lucide-react';

const pdfKit = [
  {
    icon: BookOpen,
    title: 'Caderno de estudo',
    description: 'Organize suas anotações e transforme cada aula em um plano de prática.',
  },
  {
    icon: ClipboardCheck,
    title: 'Checklist de preparação',
    description: 'Confira materiais, ambiente e organização antes de cada atendimento.',
  },
  {
    icon: FileText,
    title: 'Fichas de acompanhamento',
    description: 'Mantenha os registros das sessões e observações em um só lugar.',
  },
  {
    icon: Calculator,
    title: 'Custos e divulgação',
    description: 'Calcule seus custos, planeje o preço do serviço e organize sua divulgação.',
  },
];

export const Bonuses: React.FC = () => (
  <section id="bonus" className="py-20 md:py-28 bg-brand-surface">
    <div className="container mx-auto px-5 max-w-6xl">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="inline-flex items-center gap-2 text-brand-primary text-xs font-bold uppercase tracking-widest mb-4 bg-white px-4 py-1.5 rounded-full border border-brand-soft">
          <Sparkles className="w-3.5 h-3.5" />
          Bônus exclusivos • Já disponíveis para alunas
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-brand-dark leading-tight">
          Da aula à organização dos seus atendimentos.
        </h2>
        <p className="text-gray-600 mt-5 leading-relaxed">
          Além das aulas do protocolo e do e-book de apoio, você recebe um <strong className="text-brand-dark">bônus exclusivo de drenagem</strong>, novos materiais e suporte direto no WhatsApp da Gi.
        </p>
      </div>

      {/* Featured Bonuses with DRENAGEM highlighted */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <article className="bg-brand-primary text-white rounded-3xl p-7 shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Video className="w-5 h-5 text-white" />
              </div>
              <span className="bg-white text-brand-primary text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Bônus • Drenagem
              </span>
            </div>
            <h3 className="text-xl font-bold mb-3 leading-snug">
              Aula Bônus: Manobras de <span className="underline decoration-brand-soft decoration-2 underline-offset-4">Drenagem</span>
            </h3>
            <p className="text-sm text-brand-surface/90 leading-relaxed">
              Veja na prática manobras de <strong>drenagem</strong> aplicadas pela Gi para unir ao Detox e elevar os resultados — com condição especial exclusiva para alunas no curso completo de Drenagem.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-3xl p-7 shadow-sm border border-brand-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
                <Apple className="w-5 h-5" />
              </div>
              <span className="bg-brand-primary/10 text-brand-primary text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Novo E-book
              </span>
            </div>
            <h3 className="text-xl font-semibold text-brand-dark mb-3 leading-snug">
              Alimentos que Ajudam o Sistema Linfático
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              E-book prático para orientar suas clientes no pós-atendimento, agregar valor ao serviço e potencializar os resultados da sessão.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-3xl p-7 shadow-sm border border-brand-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="bg-brand-primary/10 text-brand-primary text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Acompanhamento
              </span>
            </div>
            <h3 className="text-xl font-semibold text-brand-dark mb-3 leading-snug">
              Suporte Direto no WhatsApp da Gi
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ficou com dúvida sobre aplicação, produtos ou atendimentos? Você tem canal direto no WhatsApp com a própria Gi.
            </p>
          </div>
        </article>
      </div>

      {/* Compact, clean block for the 4 PDF Support Materials */}
      <div className="bg-white rounded-3xl p-7 md:p-9 shadow-sm border border-brand-soft">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-6 mb-6 border-b border-brand-soft/70">
          <div>
            <p className="text-brand-primary text-xs font-bold uppercase tracking-widest mb-1">
              + Kit de Apoio em PDF
            </p>
            <h3 className="text-xl md:text-2xl font-bold text-brand-dark">
              4 materiais práticos para baixar e usar na sua rotina
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary bg-brand-surface px-3.5 py-1.5 rounded-full self-start md:self-center">
            <CheckCircle2 className="w-4 h-4" />
            Inclusos sem custo adicional
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pdfKit.map((item) => (
            <div key={item.title} className="flex items-start gap-4 p-4 rounded-2xl bg-brand-surface/60">
              <div className="w-10 h-10 rounded-xl bg-white text-brand-primary flex items-center justify-center shrink-0 shadow-sm border border-brand-soft/60">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-brand-dark mb-1">{item.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-brand-dark mt-8 font-medium">
        Todos os bônus e as novas aulas já estão disponíveis para baixar e assistir no seu ritmo.
      </p>
    </div>
  </section>
);
