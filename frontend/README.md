# ReConecta - Front-end

Interface desenvolvida em ReactJS com Vite e Tailwind CSS. O front-end consome a API Java do ReConecta em `http://localhost:8080/api/v1`.

## Como rodar

Pela raiz do projeto, com Docker:

```powershell
docker compose up --build
```

Execução local, sem Docker:

```powershell
cd frontend
npm install
npm run dev
```

## Páginas e endpoints consumidos

| Página | Rota | Endpoints consumidos |
|---|---|---|
| Início | `/` | Não consome API diretamente |
| Vagas | `/vagas` | `GET /api/v1/vagas?size=100` |
| Detalhe da vaga | `/vagas/:id` | `GET /api/v1/vagas/{id}` |
| Empresas | `/empresas` | `GET /api/v1/empresas?size=100`, `POST /api/v1/empresas`, `PUT /api/v1/empresas/{id}`, `DELETE /api/v1/empresas/{id}` |
| Profissionais 50+ | `/profissionais` e `/candidatos` | `GET /api/v1/candidatos?size=100`, `POST /api/v1/candidatos`, `PUT /api/v1/candidatos/{id}`, `DELETE /api/v1/candidatos/{id}` |
| Gestão de vagas | `/minhas-vagas` | `GET /api/v1/vagas?size=100`, `POST /api/v1/vagas`, `PUT /api/v1/vagas/{id}`, `DELETE /api/v1/vagas/{id}` |
| Sobre | `/sobre` | Não consome API diretamente |
| Login | `/login` | `POST /api/v1/auth/login` |
| Criar conta | `/cadastro` | `POST /api/v1/auth/register` |

## Componentes principais

- `Navbar`: navegação principal.
- `PageShell`: estrutura base das páginas internas.
- `CrudTable`: tabela reutilizável para listagem, edição e exclusão.
- `CardVaga`: exibição resumida de vagas.
- `Badge`: marcação visual de grupos e categorias.

## Observações

As páginas de CRUD são protegidas por autenticação no front-end e pelo token JWT no back-end. Para testar as operações de criação, atualização e exclusão, entre com um dos usuários de teste informados no README principal.
