import { useEffect, useState } from 'react';
import api from '../api/api';
import CrudTable from '../components/CrudTable';
import PageShell from '../components/PageShell';
import { disponibilidade, text } from '../utils/formatters';

const emptyForm = {
  dataNascimento: '',
  resumo: '',
  linkedinUrl: '',
  disponibilidade: 'IMEDIATA',
  cidade: '',
  estado: '',
};

const labels = {
  subtitle: 'Perfis de profissionais experientes que buscam recolocação, transição ou continuidade no mercado.',
  criado: 'Perfil profissional criado para o usuário logado.',
  atualizado: 'Profissional atualizado.',
  excluido: 'Profissional excluído.',
  imediata: 'Disponível imediatamente',
  dias30: 'Disponível em até 30 dias',
  dias60: 'Disponível em até 60 dias',
};

export default function CandidatosPage() {
  const [candidatos, setCandidatos] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editandoId, setEditandoId] = useState(null);
  const [mensagem, setMensagem] = useState('');

  const carregar = async () => {
    const response = await api.get('/candidatos?size=100');
    setCandidatos(response.data.content || response.data);
  };

  useEffect(() => {
    carregar();
  }, []);

  const salvar = async (event) => {
    event.preventDefault();
    const payload = { ...form, dataNascimento: form.dataNascimento || null };
    if (editandoId) {
      await api.put(`/candidatos/${editandoId}`, payload);
      setMensagem(labels.atualizado);
    } else {
      await api.post('/candidatos', payload);
      setMensagem(labels.criado);
    }
    setForm(emptyForm);
    setEditandoId(null);
    carregar();
  };

  const editar = (candidato) => {
    setEditandoId(candidato.id);
    setForm({
      dataNascimento: candidato.dataNascimento || '',
      resumo: candidato.resumo || '',
      linkedinUrl: candidato.linkedinUrl || '',
      disponibilidade: candidato.disponibilidade || 'IMEDIATA',
      cidade: candidato.cidade || '',
      estado: candidato.estado || '',
    });
  };

  const excluir = async (id) => {
    await api.delete(`/candidatos/${id}`);
    setMensagem(labels.excluido);
    carregar();
  };

  return (
    <PageShell title="Profissionais 50+" subtitle={labels.subtitle}>
      {mensagem && <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-btn p-3 mb-4">{mensagem}</div>}

      <form onSubmit={salvar} className="bg-white border border-gray-200 rounded-card p-5 mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="border border-gray-200 rounded-btn p-3 text-sm" type="date" value={form.dataNascimento} onChange={e => setForm({...form, dataNascimento: e.target.value})} />
        <select className="border border-gray-200 rounded-btn p-3 text-sm" value={form.disponibilidade} onChange={e => setForm({...form, disponibilidade: e.target.value})}>
          <option value="IMEDIATA">{labels.imediata}</option>
          <option value="DIAS_30">{labels.dias30}</option>
          <option value="DIAS_60">{labels.dias60}</option>
          <option value="NEGOCIAR">Disponibilidade a negociar</option>
        </select>
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="LinkedIn" value={form.linkedinUrl} onChange={e => setForm({...form, linkedinUrl: e.target.value})} />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="Cidade" value={form.cidade} onChange={e => setForm({...form, cidade: e.target.value})} />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="UF" maxLength="2" value={form.estado} onChange={e => setForm({...form, estado: e.target.value.toUpperCase()})} />
        <textarea className="border border-gray-200 rounded-btn p-3 text-sm md:col-span-2" placeholder="Resumo profissional" value={form.resumo} onChange={e => setForm({...form, resumo: e.target.value})} />
        <div className="flex gap-2">
          <button className="bg-navy text-white rounded-btn px-5 py-3 text-sm font-medium">{editandoId ? 'Atualizar profissional' : 'Criar profissional'}</button>
          {editandoId && <button type="button" onClick={() => { setEditandoId(null); setForm(emptyForm); }} className="border border-gray-200 rounded-btn px-5 py-3 text-sm">Cancelar</button>}
        </div>
      </form>

      <CrudTable
        rows={candidatos}
        columns={[
          { key: 'nomeUsuario', label: 'Nome', render: row => text(row.nomeUsuario) },
          { key: 'disponibilidade', label: 'Disponibilidade', render: row => disponibilidade(row.disponibilidade) },
          { key: 'cidade', label: 'Cidade', render: row => text(row.cidade) },
          { key: 'estado', label: 'UF' },
        ]}
        onEdit={editar}
        onDelete={excluir}
      />
    </PageShell>
  );
}



