# ReConecta - Empregabilidade 50+

## Sobre o projeto

- Nome do projeto: ReConecta - Empregabilidade 50+.
- ODS escolhidas: ODS 8 - Trabalho Decente e Crescimento Econômico; ODS 10 - Redução das Desigualdades.
- Aluno: Luís Otávio Santana de Oliveira.
- Objetivo: aproximar profissionais com mais de 50 anos de empresas que valorizam experiência, maturidade e continuidade produtiva.

O ReConecta é uma plataforma para aproximar profissionais com mais de 50 anos de empresas que valorizam experiência, maturidade e continuidade produtiva. O projeto responde a um problema frequente no mercado de trabalho: a invisibilidade de profissionais seniores em processos seletivos, mesmo quando possuem trajetória, repertório técnico e estabilidade profissional.

## Alinhamento com os ODS

- ODS 8 - Trabalho decente e crescimento econômico: o projeto incentiva oportunidades formais, produtivas e inclusivas para pessoas adultas 50+.
- ODS 10 - Redução das desigualdades: a solução busca reduzir barreiras de acesso ao mercado para um grupo frequentemente sub-representado em vagas e processos seletivos.

## Público-alvo

- Profissionais com mais de 50 anos em busca de recolocação, transição de carreira ou continuidade no mercado formal.
- Empresas interessadas em divulgar oportunidades e ampliar práticas de contratação inclusiva.
- Equipes de RH que desejam organizar vagas e perfis de profissionais experientes.

## Tecnologias

- MySQL 8 para banco de dados.
- Java 21 com Spring Boot para backend e API REST.
- ReactJS com Vite para frontend.
- Tailwind CSS para a interface.
- Docker Compose para execução integrada.

## Funcionalidades

- Autenticação com login e token JWT.
- Listagem pública de vagas 50+.
- CRUD completo de vagas.
- CRUD completo de empresas.
- CRUD completo de profissionais 50+.
- Páginas de apresentação: início, vagas, empresas, profissionais, gestão de vagas e sobre.
- Interface responsiva para desktop e celular.

## Como rodar

### Pré-requisitos

Para executar com Docker:

- Docker Desktop instalado e em execução.
- Portas 5173, 8080 e 3307 disponíveis.
- Conexão com a internet na primeira execução, para baixar imagens Docker e dependências.

Não é necessário instalar Maven ou Node.js localmente ao usar Docker Compose.

### Execução completa com Docker

Na pasta raiz do projeto, crie o arquivo .env a partir do exemplo:

`powershell
copy .env.example .env
` 

Depois execute:

```powershell
docker compose down -v
docker compose up --build
```

Acesse:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8080`
- Swagger: `http://localhost:8080/swagger-ui.html`

### Como rodar o front-end em desenvolvimento

Pré-requisitos para execução fora do Docker: Node.js e npm.

```powershell
cd frontend
npm install
npm run dev
```

Observação: em modo de desenvolvimento local, o Vite pode usar `http://localhost:5174` caso a porta 5173 já esteja ocupada.

### Como rodar o back-end em desenvolvimento

Pré-requisitos para execução fora do Docker: Java 21, Maven e MySQL.

```powershell
cd backend
mvn spring-boot:run
```

Por padrão, a API fica disponível em `http://localhost:8080`.

### Script SQL do banco de dados

O arquivo do script SQL é `db/init.sql`. Ele cria o banco `reconecta`, as tabelas necessárias e dados iniciais para teste.

## Usuários para teste

- Administrador: `admin@reconecta.com` / `Admin@123`
- Empresa: `rh@techcorp.exemplo` / `Admin@123`
- Profissional: `maria@email.exemplo` / `Admin@123`

## Principais rotas do frontend

- `/` - página inicial.
- `/vagas` - vagas disponíveis.
- `/empresas` - cadastro e gestão de empresas.
- `/profissionais` - cadastro e gestão de profissionais 50+.
- `/minhas-vagas` - gestão de vagas.
- `/sobre` - proposta, ODS, público-alvo e impacto.
- `/login` - autenticação.
- `/cadastro` - criação de conta.

## Principais endpoints da API

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/register`
- `GET /api/v1/vagas`
- `POST /api/v1/vagas`
- `PUT /api/v1/vagas/{id}`
- `DELETE /api/v1/vagas/{id}`
- `GET /api/v1/empresas`
- `POST /api/v1/empresas`
- `PUT /api/v1/empresas/{id}`
- `DELETE /api/v1/empresas/{id}`
- `GET /api/v1/candidatos`
- `POST /api/v1/candidatos`
- `PUT /api/v1/candidatos/{id}`
- `DELETE /api/v1/candidatos/{id}`

## READMEs específicos

- Back-end: `backend/README.md`
- Front-end: `frontend/README.md`

## Checklist dos requisitos

- Banco de dados MySQL estruturado com tabelas de usuários, empresas, candidatos, vagas e candidaturas.
- Backend em Java com API REST funcional.
- Três CRUDs completos integrados ao frontend: vagas, empresas e profissionais 50+.
- Frontend em ReactJS com componentização.
- Proposta social clara, alinhada aos ODS 8 e 10.
- Público-alvo adulto, sem foco em menores de 18 anos.
- Tema fora das áreas restritas de esporte, saúde e religião.

