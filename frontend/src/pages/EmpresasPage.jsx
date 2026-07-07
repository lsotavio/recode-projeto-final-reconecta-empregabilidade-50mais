import { useEffect, useState } from 'react';
import api from '../api/api';
import CrudTable from '../components/CrudTable';
import PageShell from '../components/PageShell';
import { tamanhoEmpresa, text } from '../utils/formatters';

const emptyForm = {
  razaoSocial: '',
  cnpj: '',
  siteUrl: '',
  descricao: '',
  setor: '',
  tamanho: 'ATE_50',
  cidade: '',
  estado: '',
};

const labels = {
  subtitle: 'Organizações que publicam oportunidades e valorizam a experiência profissional 50+.',
  criada: 'Empresa criada para o usuário logado.',
  atualizada: 'Empresa atualizada.',
  excluida: 'Empresa excluída.',
  razaoSocial: 'Razão social',
  descricao: 'Descrição',
  ate50: 'Até 50 pessoas',
  nao: 'Não',
};

export default function EmpresasPage() {
  const [empresas, setEmpresas] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editandoId, setEditandoId] = useState(null);
  const [mensagem, setMensagem] = useState('');

  const carregar = async () => {
    const response = await api.get('/empresas?size=100');
    setEmpresas(response.data.content || response.data);
  };

  useEffect(() => {
    carregar();
  }, []);

  const salvar = async (event) => {
    event.preventDefault();
    if (editandoId) {
      await api.put(`/empresas/${editandoId}`, form);
      setMensagem(labels.atualizada);
    } else {
      await api.post('/empresas', form);
      setMensagem(labels.criada);
    }
    setForm(emptyForm);
    setEditandoId(null);
    carregar();
  };

  const editar = (empresa) => {
    setEditandoId(empresa.id);
    setForm({
      razaoSocial: empresa.razaoSocial || '',
      cnpj: empresa.cnpj || '',
      siteUrl: empresa.siteUrl || '',
      descricao: empresa.descricao || '',
      setor: empresa.setor || '',
      tamanho: empresa.tamanho || 'ATE_50',
      cidade: empresa.cidade || '',
      estado: empresa.estado || '',
    });
  };

  const excluir = async (id) => {
    await api.delete(`/empresas/${id}`);
    setMensagem(labels.excluida);
    carregar();
  };

  return (
    <PageShell title="Empresas" subtitle={labels.subtitle}>
      {mensagem && <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-btn p-3 mb-4">{mensagem}</div>}

      <form onSubmit={salvar} className="bg-white border border-gray-200 rounded-card p-5 mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder={labels.razaoSocial} value={form.razaoSocial} onChange={e => setForm({...form, razaoSocial: e.target.value})} required />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="CNPJ" value={form.cnpj} onChange={e => setForm({...form, cnpj: e.target.value})} required />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="Site" value={form.siteUrl} onChange={e => setForm({...form, siteUrl: e.target.value})} />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="Setor" value={form.setor} onChange={e => setForm({...form, setor: e.target.value})} />
        <select className="border border-gray-200 rounded-btn p-3 text-sm" value={form.tamanho} onChange={e => setForm({...form, tamanho: e.target.value})}>
          <option value="ATE_50">{labels.ate50}</option>
          <option value="C50_100">50 a 100 pessoas</option>
          <option value="C100_500">100 a 500 pessoas</option>
          <option value="ACIMA_500">Acima de 500 pessoas</option>
        </select>
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="Cidade" value={form.cidade} onChange={e => setForm({...form, cidade: e.target.value})} />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="UF" maxLength="2" value={form.estado} onChange={e => setForm({...form, estado: e.target.value.toUpperCase()})} />
        <textarea className="border border-gray-200 rounded-btn p-3 text-sm md:col-span-2" placeholder={labels.descricao} value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} />
        <div className="flex gap-2">
          <button className="bg-navy text-white rounded-btn px-5 py-3 text-sm font-medium">{editandoId ? 'Atualizar empresa' : 'Criar empresa'}</button>
          {editandoId && <button type="button" onClick={() => { setEditandoId(null); setForm(emptyForm); }} className="border border-gray-200 rounded-btn px-5 py-3 text-sm">Cancelar</button>}
        </div>
      </form>

      <CrudTable
        rows={empresas}
        columns={[
          { key: 'razaoSocial', label: 'Empresa', render: row => text(row.razaoSocial) },
          { key: 'setor', label: 'Setor', render: row => text(row.setor) },
          { key: 'cidade', label: 'Cidade', render: row => text(row.cidade) },
          { key: 'estado', label: 'UF' },
          { key: 'tamanho', label: 'Tamanho', render: row => tamanhoEmpresa(row.tamanho) },
          { key: 'verificada', label: 'Verificada', render: row => row.verificada ? 'Sim' : labels.nao },
        ]}
        onEdit={editar}
        onDelete={excluir}
      />
    </PageShell>
  );
}



