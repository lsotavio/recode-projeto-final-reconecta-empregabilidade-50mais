import { useEffect, useState } from 'react';
import api from '../api/api';
import CrudTable from '../components/CrudTable';
import PageShell from '../components/PageShell';
import {
  currency,
  currencyInput,
  currencyToNumber,
  modalidade,
  statusVaga,
  text,
  tipoContrato,
} from '../utils/formatters';

const emptyForm = {
  titulo: '',
  descricao: '',
  requisitos: '',
  salarioMin: '',
  salarioMax: '',
  modalidade: 'REMOTO',
  tipoContrato: 'CLT',
  cidade: '',
  estado: '',
  encerraEm: '',
};

const labels = {
  gestao: 'Gestão de vagas 50+',
  titulo: 'Título',
  descricao: 'Descrição',
  salario: 'Salário',
  salarioMinimo: 'Salário mínimo',
  salarioMaximo: 'Salário máximo',
  hibrido: 'Híbrido',
  temporario: 'Temporário',
  estagio: 'Estágio',
};

export default function GestaoVagas() {
  const [vagas, setVagas] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editandoId, setEditandoId] = useState(null);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const carregar = async () => {
    const response = await api.get('/vagas?size=100');
    setVagas(response.data.content || response.data);
  };

  useEffect(() => {
    carregar();
  }, []);

  const salvar = async (event) => {
    event.preventDefault();
    setErro('');
    setMensagem('');

    const payload = {
      ...form,
      salarioMin: currencyToNumber(form.salarioMin),
      salarioMax: currencyToNumber(form.salarioMax),
      encerraEm: form.encerraEm || null,
    };

    try {
      if (editandoId) {
        await api.put(`/vagas/${editandoId}`, payload);
        setMensagem('Vaga atualizada.');
      } else {
        await api.post('/vagas', payload);
        setMensagem('Vaga criada.');
      }
      setForm(emptyForm);
      setEditandoId(null);
      carregar();
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Não foi possível salvar a vaga.');
    }
  };

  const editar = (vaga) => {
    setEditandoId(vaga.id);
    setForm({
      titulo: text(vaga.titulo) || '',
      descricao: text(vaga.descricao) || '',
      requisitos: text(vaga.requisitos) || '',
      salarioMin: vaga.salarioMin ? currency(vaga.salarioMin) : '',
      salarioMax: vaga.salarioMax ? currency(vaga.salarioMax) : '',
      modalidade: vaga.modalidade || 'REMOTO',
      tipoContrato: vaga.tipoContrato || 'CLT',
      cidade: text(vaga.cidade) || '',
      estado: vaga.estado || '',
      encerraEm: vaga.encerraEm || '',
    });
  };

  const excluir = async (id) => {
    setErro('');
    await api.delete(`/vagas/${id}`);
    setMensagem('Vaga excluída.');
    carregar();
  };

  const atualizarSalario = (field, value) => {
    setForm({ ...form, [field]: currencyInput(value) });
  };

  return (
    <PageShell title={labels.gestao} subtitle="CRUD completo de oportunidades para profissionais com mais de 50 anos.">
      {mensagem && <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-btn p-3 mb-4">{mensagem}</div>}
      {erro && <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-btn p-3 mb-4">{erro}</div>}

      <form onSubmit={salvar} className="bg-white border border-gray-200 rounded-card p-5 mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder={labels.titulo} value={form.titulo} onChange={e => setForm({...form, titulo: e.target.value})} required />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="Requisitos" value={form.requisitos} onChange={e => setForm({...form, requisitos: e.target.value})} />
        <textarea className="border border-gray-200 rounded-btn p-3 text-sm md:col-span-2" placeholder={labels.descricao} value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} required />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" inputMode="numeric" placeholder={labels.salarioMinimo} value={form.salarioMin} onChange={e => atualizarSalario('salarioMin', e.target.value)} />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" inputMode="numeric" placeholder={labels.salarioMaximo} value={form.salarioMax} onChange={e => atualizarSalario('salarioMax', e.target.value)} />
        <select className="border border-gray-200 rounded-btn p-3 text-sm" value={form.modalidade} onChange={e => setForm({...form, modalidade: e.target.value})}>
          <option value="REMOTO">Remoto</option>
          <option value="HIBRIDO">{labels.hibrido}</option>
          <option value="PRESENCIAL">Presencial</option>
        </select>
        <select className="border border-gray-200 rounded-btn p-3 text-sm" value={form.tipoContrato} onChange={e => setForm({...form, tipoContrato: e.target.value})}>
          <option value="CLT">CLT</option>
          <option value="PJ">PJ</option>
          <option value="TEMPORARIO">{labels.temporario}</option>
          <option value="ESTAGIO">{labels.estagio}</option>
        </select>
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="Cidade" value={form.cidade} onChange={e => setForm({...form, cidade: e.target.value})} />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" placeholder="UF" maxLength="2" value={form.estado} onChange={e => setForm({...form, estado: e.target.value.toUpperCase()})} />
        <input className="border border-gray-200 rounded-btn p-3 text-sm" type="date" value={form.encerraEm} onChange={e => setForm({...form, encerraEm: e.target.value})} />
        <div className="flex gap-2">
          <button className="bg-navy text-white rounded-btn px-5 py-3 text-sm font-medium">{editandoId ? 'Atualizar vaga' : 'Criar vaga'}</button>
          {editandoId && <button type="button" onClick={() => { setEditandoId(null); setForm(emptyForm); }} className="border border-gray-200 rounded-btn px-5 py-3 text-sm">Cancelar</button>}
        </div>
      </form>

      <CrudTable
        rows={vagas}
        columns={[
          { key: 'titulo', label: labels.titulo, render: row => text(row.titulo) },
          { key: 'modalidade', label: 'Modalidade', render: row => modalidade(row.modalidade) },
          { key: 'tipoContrato', label: 'Contrato', render: row => tipoContrato(row.tipoContrato) },
          { key: 'cidade', label: 'Cidade', render: row => text(row.cidade) },
          { key: 'salarioMin', label: labels.salario, render: row => row.salarioMin ? currency(row.salarioMin) : 'A combinar' },
          { key: 'status', label: 'Status', render: row => statusVaga(row.status) },
        ]}
        onEdit={editar}
        onDelete={excluir}
      />
    </PageShell>
  );
}



