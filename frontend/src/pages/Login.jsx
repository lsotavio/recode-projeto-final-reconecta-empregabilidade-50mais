import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    try {
      await login(email, senha);
      navigate('/');
    } catch {
      setErro('Email ou senha inválidos.');
    }
  };

  return (
    <>
      <div className="max-w-5xl mx-auto px-5 pt-5">
        <Navbar />
      </div>
      <div className="max-w-md mx-auto p-5">
        <div className="bg-white p-8 rounded-card border border-gray-200 mt-10">
          <h2 className="font-display text-2xl font-extrabold text-navy mb-6">Entrar</h2>
          {erro && <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-btn p-3 mb-4">{erro}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input className="w-full border border-gray-200 p-3 rounded-btn text-sm" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <div className="relative">
              <input className="w-full border border-gray-200 p-3 pr-20 rounded-btn text-sm" type={mostrarSenha ? 'text' : 'password'} placeholder="Senha" value={senha} onChange={e => setSenha(e.target.value)} />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-navy"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            <button className="w-full bg-navy text-white p-3 rounded-btn font-medium text-sm">Entrar</button>
          </form>
          <p className="text-center text-xs text-gray-500 mt-4">
            Não tem conta? <Link to="/cadastro" className="text-amber font-medium">Criar conta</Link>
          </p>
        </div>
      </div>
    </>
  );
}
