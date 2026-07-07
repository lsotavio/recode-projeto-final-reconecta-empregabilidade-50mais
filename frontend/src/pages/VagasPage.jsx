import { useEffect, useState } from 'react';
import api from '../api/api';
import CardVaga from '../components/CardVaga';
import PageShell from '../components/PageShell';
import { modalidade, text, tipoContrato } from '../utils/formatters';

export default function VagasPage() {
  const [vagas, setVagas] = useState([]);
  const [erro, setErro] = useState('');

  useEffect(() => {
    api.get('/vagas?size=100')
      .then(res => setVagas(res.data.content || res.data))
      .catch(() => setErro('Entre com uma conta para visualizar as vagas cadastradas.'));
  }, []);

  return (
    <PageShell title="Vagas 50+" subtitle="Oportunidades cadastradas por empresas interessadas em profissionais experientes.">
      {erro && <div className="bg-amber-bg border border-amber/30 text-amber text-xs rounded-btn p-3 mb-4">{erro}</div>}

      <div className="bg-surface border border-gray-200 rounded-btn p-3 flex gap-2 flex-wrap items-center mb-6">
        <input className="border border-gray-200 rounded-btn p-2 text-xs flex-1 min-w-[200px]" type="text" placeholder="Cargo ou palavra-chave" />
        <select className="border border-gray-200 rounded-btn p-2 text-xs"><option>Modalidade</option></select>
        <select className="border border-gray-200 rounded-btn p-2 text-xs"><option>Grupo</option></select>
        <button className="bg-navy text-white rounded-btn px-4 py-2 text-xs font-medium">Buscar</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vagas.map(vaga => (
          <CardVaga key={vaga.id} vaga={{
            empresa: `Empresa ${vaga.empresaId}`,
            titulo: text(vaga.titulo),
            localizacao: [text(vaga.cidade), vaga.estado].filter(item => item && item !== '-').join(', '),
            modalidade: modalidade(vaga.modalidade),
            tipo: tipoContrato(vaga.tipoContrato),
            salario: vaga.salarioMin && vaga.salarioMax ? `R$ ${vaga.salarioMin} - ${vaga.salarioMax}` : 'A combinar',
            grupos: ['50+'],
            verificada: true,
            afirmativa: vaga.afirmativa
          }} />
        ))}
      </div>
    </PageShell>
  );
}


