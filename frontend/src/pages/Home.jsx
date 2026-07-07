import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const copy = {
  title: 'Experiência profissional não tem prazo de validade',
  description: 'A ReConecta aproxima profissionais com mais de 50 anos de empresas que valorizam trajetória, maturidade e continuidade produtiva no mercado de trabalho.',
  publico: 'Público adulto',
  cards: [
    ['Problema', 'Profissionais 50+ ainda enfrentam barreiras de recolocação, apesar de reunirem experiência, estabilidade e repertório acumulado.'],
    ['Público-alvo', 'Pessoas com mais de 50 anos que buscam recolocação, transição de carreira ou permanência em empregos formais.'],
    ['Impacto esperado', 'Promover trabalho decente, reduzir desigualdades etárias e apoiar empresas na construção de equipes multigeracionais.'],
  ],
};

export default function Home() {
  return (
    <>
      <div className="max-w-5xl mx-auto px-5 pt-5">
        <Navbar />
      </div>

      <main className="max-w-5xl mx-auto p-5 pt-0">
        <section className="bg-navy rounded-[8px] p-8 mb-4 relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 bg-amber/15 border border-amber/30 text-amber-300 px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-widest uppercase mb-4">
            ODS 8 - ODS 10 - Empregabilidade 50+
          </div>

          <h1 className="font-display text-[30px] font-extrabold text-white leading-tight mb-3 max-w-[560px]">
            {copy.title}
          </h1>

          <p className="text-white/70 text-[13px] leading-relaxed max-w-[520px] mb-5">
            {copy.description}
          </p>

          <div className="flex gap-2.5 items-center flex-wrap">
            <Link to="/vagas" className="bg-amber text-white rounded-btn px-5 py-2.5 text-[13px] font-medium">Explorar vagas 50+</Link>
            <Link to="/minhas-vagas" className="bg-white/8 text-white border border-white/20 rounded-btn px-5 py-2.5 text-[13px] font-normal">
              Publicar vaga
            </Link>
          </div>

          <div className="flex gap-6 mt-6 pt-5 border-t border-white/12 flex-wrap">
            {[
              { label: 'CRUDs integrados', value: '3' },
              { label: copy.publico, value: '50+' },
              { label: 'ODS atendidas', value: '8 e 10' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-[22px] font-extrabold text-white">{stat.value}</div>
                <div className="text-[11px] text-white/50 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {copy.cards.map(([title, text]) => (
            <article key={title} className="bg-white border border-gray-200 rounded-card p-5">
              <h2 className="font-display font-bold text-navy mb-2">{title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}



