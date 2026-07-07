import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const labels = {
  gestao: 'Gestão de vagas',
};

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-navy rounded-btn px-5 flex items-center justify-between min-h-[50px] mb-5 gap-4 flex-wrap py-2">
      <Link to="/" className="font-display text-[17px] font-extrabold text-white">
        Re<span className="text-amber-300">+</span>Conecta
      </Link>

      <div className="flex gap-4 flex-wrap">
        <Link to="/vagas" className="text-white text-xs font-medium">Vagas</Link>
        <Link to="/empresas" className="text-white text-xs font-medium">Empresas</Link>
        <Link to="/profissionais" className="text-white text-xs font-medium">Profissionais 50+</Link>
        <Link to="/minhas-vagas" className="text-white text-xs font-medium">{labels.gestao}</Link>
        <Link to="/sobre" className="text-white text-xs font-medium">Sobre</Link>
      </div>

      <div className="flex gap-2 items-center">
        {user ? (
          <>
            <span className="text-white/75 text-xs max-w-[160px] truncate">{user.nome || user.email}</span>
            <button onClick={logout} className="text-white/80 border border-white/30 rounded-md px-3 py-1 text-xs font-normal">Sair</button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-white/80 border border-white/30 rounded-md px-3 py-1 text-xs font-normal">Entrar</Link>
            <Link to="/cadastro" className="bg-amber text-white rounded-md px-3 py-1 text-xs font-medium">Criar conta</Link>
          </>
        )}
      </div>
    </nav>
  );
}



