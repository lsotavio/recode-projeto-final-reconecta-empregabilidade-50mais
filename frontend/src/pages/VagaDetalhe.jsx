import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/api';
import Navbar from '../components/Navbar';
import Badge from '../components/Badge';
import { modalidade, text } from '../utils/formatters';

export default function VagaDetalhe() {
  const { id } = useParams();
  const [vaga, setVaga] = useState(null);

  useEffect(() => {
    api.get(`/vagas/${id}`).then(res => setVaga(res.data));
  }, [id]);

  if (!vaga) return <div className="p-5">Carregando...</div>;

  return (
    <div className="max-w-3xl mx-auto p-5">
      <Navbar />
      <div className="bg-white border border-gray-200 rounded-card p-6">
        <h1 className="font-display text-2xl font-extrabold text-navy mb-2">{text(vaga.titulo)}</h1>
        <p className="text-gray-600 mb-4">{text(vaga.cidade)}, {vaga.estado} | {modalidade(vaga.modalidade)}</p>

        <div className="flex gap-2 mb-6">
          <Badge group="50+" />
        </div>

        <h3 className="font-bold text-navy mb-2">Descrição</h3>
        <p className="text-gray-700 mb-4 leading-relaxed">{text(vaga.descricao)}</p>

        <h3 className="font-bold text-navy mb-2">Requisitos</h3>
        <p className="text-gray-700 mb-6 leading-relaxed">{text(vaga.requisitos)}</p>

        <button className="w-full bg-amber text-white py-3 rounded-btn font-medium">
          Tenho interesse
        </button>
      </div>
    </div>
  );
}



