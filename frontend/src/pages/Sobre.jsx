import PageShell from '../components/PageShell';

const copy = {
  subtitle: 'Uma solução para ampliar oportunidades de trabalho decente para profissionais com mais de 50 anos.',
  cards: [
    ['Proposta', 'Conectar empresas a profissionais 50+ que desejam recolocação, permanência ou transição de carreira.'],
    ['Problema enfrentado', 'O mercado ainda associa idade a perda de produtividade, deixando trajetórias experientes fora de processos seletivos.'],
    ['Público-alvo', 'Profissionais maiores de 50 anos e empresas dispostas a reconhecer experiência como vantagem competitiva.'],
    ['Impacto esperado', 'Dar visibilidade a trajetórias maduras, facilitar contratações e apoiar ambientes de trabalho multigeracionais.'],
  ],
};

export default function Sobre() {
  return (
    <PageShell title="Sobre o ReConecta" subtitle={copy.subtitle}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {copy.cards.map(([title, text]) => (
          <article key={title} className="bg-white border border-gray-200 rounded-card p-5">
            <h2 className="font-display font-bold text-navy mb-2">{title}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
          </article>
        ))}
      </div>

      <section className="bg-white border border-gray-200 rounded-card p-5">
        <h2 className="font-display font-bold text-navy mb-3">Alinhamento com os ODS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-sm text-gray-900 mb-1">ODS 8 - Trabalho decente e crescimento econômico</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              O projeto contribui para a meta de emprego pleno, produtivo e decente, especialmente ao aproximar profissionais experientes de vagas formais e empresas abertas à contratação 50+.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-900 mb-1">ODS 10 - Redução das desigualdades</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              A solução enfrenta o etarismo como barreira de acesso ao trabalho, favorecendo processos mais inclusivos e oportunidades para uma população adulta frequentemente invisibilizada.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}



