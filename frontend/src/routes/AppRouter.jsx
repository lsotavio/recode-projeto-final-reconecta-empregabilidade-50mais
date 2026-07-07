import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import Home from '../pages/Home';
import VagasPage from '../pages/VagasPage';
import VagaDetalhe from '../pages/VagaDetalhe';
import Login from '../pages/Login';
import Cadastro from '../pages/Cadastro';
import EmpresasPage from '../pages/EmpresasPage';
import CandidatosPage from '../pages/CandidatosPage';
import GestaoVagas from '../pages/GestaoVagas';
import Sobre from '../pages/Sobre';
import { PrivateRoute } from './PrivateRoute';

const protectedPage = (page) => <PrivateRoute>{page}</PrivateRoute>;

export const AppRouter = () => (
  <AuthProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vagas" element={<VagasPage />} />
        <Route path="/vagas/:id" element={<VagaDetalhe />} />
        <Route path="/empresas" element={protectedPage(<EmpresasPage />)} />
        <Route path="/candidatos" element={protectedPage(<CandidatosPage />)} />
        <Route path="/profissionais" element={protectedPage(<CandidatosPage />)} />
        <Route path="/minhas-vagas" element={protectedPage(<GestaoVagas />)} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
      </Routes>
    </Router>
  </AuthProvider>
);


