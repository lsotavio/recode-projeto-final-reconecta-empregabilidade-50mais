import { useState } from 'react';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const requisitosSenha = [
  { label: 'No mínimo 12 caracteres', valida: senha => senha.length >= 12 },
  { label: 'Letras minúsculas', valida: senha => /[a-z]/.test(senha) },
  { label: 'Letras maiúsculas', valida: senha => /[A-Z]/.test(senha) },
  { label: 'Caracteres especiais', valida: senha => /[^A-Za-z0-9]/.test(senha) },
];

function avaliarForcaSenha(senha) {
  if (!senha) {
    return { label: 'Complexidade da senha: aguardando preenchimento.', cor: 'bg-gray-200', texto: 'text-gray-500', largura: 'w-1/4' };
  }

  const requisitosAtendidos = requisitosSenha.filter(requisito => requisito.valida(senha)).length;
  const temNumero = /\d/.test(senha);
  const tamanhoExtra = senha.length >= 16;
  const score = requisitosAtendidos + (temNumero ? 1 : 0) + (tamanhoExtra ? 1 : 0);

  if (score <= 2) {
    return { label: 'Complexidade da senha: fraca.', cor: 'bg-red-500', texto: 'text-red-600', largura: 'w-1/4' };
  }

  if (score <= 4) {
    return { label: 'Complexidade da senha: média.', cor: 'bg-amber', texto: 'text-amber', largura: 'w-2/4' };
  }

  if (score === 5) {
    return { label: 'Complexidade da senha: boa.', cor: 'bg-blue-600', texto: 'text-blue-700', largura: 'w-3/4' };
  }

  return { label: 'Complexidade da senha: excelente.', cor: 'bg-green-600', texto: 'text-green-700', largura: 'w-full' };
}

export default function Cadastro() {
  const [formData, setFormData] = useState({ nome: '', email: '', senha: '', role: 'CANDIDATO' });
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erro, setErro] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);
  const navigate = useNavigate();
  const forcaSenha = avaliarForcaSenha(formData.senha);
  const senhaCumpreRequisitos = requisitosSenha.every(requisito => requisito.valida(formData.senha));
  const senhasConferem = confirmarSenha.length > 0 && confirmarSenha === formData.senha;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    if (!senhaCumpreRequisitos) {
      setErro('A senha precisa ter no mínimo 12 caracteres, letras minúsculas, maiúsculas e caracteres especiais.');
      return;
    }

    if (formData.senha !== confirmarSenha) {
      setErro('As senhas digitadas não conferem.');
      return;
    }

    try {
      await api.post('/auth/register', formData);
      navigate('/login');
    } catch {
      setErro('Não foi possível criar a conta. Confira os dados e tente novamente.');
    }
  };

  return (
    <>
      <div className="max-w-5xl mx-auto px-5 pt-5">
        <Navbar />
      </div>
      <div className="max-w-md mx-auto p-5">
        <div className="bg-white p-8 rounded-card border border-gray-200 mt-10">
          <h2 className="font-display text-2xl font-extrabold text-navy mb-6">Criar conta</h2>
          {erro && <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-btn p-3 mb-4">{erro}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input className="w-full border border-gray-200 p-3 rounded-btn text-sm" placeholder="Nome completo" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
            <input className="w-full border border-gray-200 p-3 rounded-btn text-sm" type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            <div className="relative">
              <input className="w-full border border-gray-200 p-3 pr-20 rounded-btn text-sm" type={mostrarSenha ? 'text' : 'password'} placeholder="Senha" value={formData.senha} onChange={e => setFormData({...formData, senha: e.target.value})} />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-navy"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-gray-500">
                A senha deve ter no mínimo 12 caracteres, letras minúsculas, maiúsculas e caracteres especiais.
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div className={`h-full rounded-full ${forcaSenha.cor} ${forcaSenha.largura}`} />
              </div>
              <div className={`text-xs font-medium ${forcaSenha.texto}`}>{forcaSenha.label}</div>
            </div>
            <div className="relative">
              <input className="w-full border border-gray-200 p-3 pr-20 rounded-btn text-sm" type={mostrarConfirmarSenha ? 'text' : 'password'} placeholder="Confirmar senha" value={confirmarSenha} onChange={e => setConfirmarSenha(e.target.value)} />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-navy"
                onClick={() => setMostrarConfirmarSenha(!mostrarConfirmarSenha)}
                aria-label={mostrarConfirmarSenha ? 'Ocultar confirmação de senha' : 'Mostrar confirmação de senha'}
              >
                {mostrarConfirmarSenha ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            {confirmarSenha && (
              <div className={`text-xs font-medium ${senhasConferem ? 'text-green-700' : 'text-red-600'}`}>
                {senhasConferem ? 'As senhas conferem.' : 'As senhas ainda não conferem.'}
              </div>
            )}
            <select className="w-full border border-gray-200 p-3 rounded-btn text-sm" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="CANDIDATO">Candidato</option>
              <option value="EMPRESA">Empresa</option>
            </select>
            <button className="w-full bg-navy text-white p-3 rounded-btn font-medium text-sm">Cadastrar</button>
          </form>
          <p className="text-center text-xs text-gray-500 mt-4">
            Já tem conta? <Link to="/login" className="text-amber font-medium">Entrar</Link>
          </p>
        </div>
      </div>
    </>
  );
}







