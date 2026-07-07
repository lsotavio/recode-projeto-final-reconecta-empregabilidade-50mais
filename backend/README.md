# ReConecta - Back-end

API REST desenvolvida em Java 21 com Spring Boot. O back-end expõe autenticação JWT e CRUDs integrados ao front-end para vagas, empresas e profissionais 50+.

## Como rodar

Pela raiz do projeto, com Docker:

```powershell
docker compose up --build
```

Execução local, sem Docker:

```powershell
cd backend
mvn spring-boot:run
```

A API fica disponível em `http://localhost:8080`.

## Endpoints e exemplos de resposta

### Autenticação

`POST /api/v1/auth/login` - autentica usuário.

```json
{
  "accessToken": "jwt-token",
  "refreshToken": "uuid-token",
  "nome": "Administrador",
  "role": "ADMIN"
}
```

`POST /api/v1/auth/register` - cria conta de usuário.

```json
{
  "accessToken": "jwt-token",
  "refreshToken": "uuid-token",
  "nome": "Maria Silva",
  "role": "CANDIDATO"
}
```

### Vagas

`GET /api/v1/vagas` - lista vagas cadastradas.

```json
{
  "content": [
    {
      "id": 1,
      "empresaId": 1,
      "titulo": "Analista Administrativo Sênior",
      "modalidade": "HIBRIDO",
      "tipoContrato": "CLT",
      "cidade": "São Paulo",
      "estado": "SP",
      "status": "ATIVA"
    }
  ]
}
```

`GET /api/v1/vagas/{id}` - busca uma vaga por ID.

```json
{
  "id": 1,
  "empresaId": 1,
  "titulo": "Analista Administrativo Sênior",
  "descricao": "Vaga voltada para profissionais 50+.",
  "status": "ATIVA"
}
```

`POST /api/v1/vagas` - cria uma vaga.

```json
{
  "id": 2,
  "titulo": "Assistente Administrativo",
  "modalidade": "REMOTO",
  "tipoContrato": "CLT",
  "status": "ATIVA"
}
```

`PUT /api/v1/vagas/{id}` - atualiza uma vaga.

```json
{
  "id": 2,
  "titulo": "Assistente Administrativo Sênior",
  "modalidade": "REMOTO",
  "tipoContrato": "CLT",
  "status": "ATIVA"
}
```

`DELETE /api/v1/vagas/{id}` - remove uma vaga. Retorna `204 No Content`.

### Empresas

`GET /api/v1/empresas` - lista empresas.

```json
{
  "content": [
    {
      "id": 1,
      "razaoSocial": "TechCorp Desenvolvimento Ltda",
      "cnpj": "12.345.678/0001-99",
      "setor": "Tecnologia",
      "cidade": "São Paulo",
      "estado": "SP",
      "verificada": true
    }
  ]
}
```

`GET /api/v1/empresas/{id}` - busca empresa por ID.

```json
{
  "id": 1,
  "razaoSocial": "TechCorp Desenvolvimento Ltda",
  "setor": "Tecnologia",
  "verificada": true
}
```

`POST /api/v1/empresas` - cria empresa para o usuário logado.

```json
{
  "id": 2,
  "razaoSocial": "Empresa Exemplo Ltda",
  "cnpj": "00.000.000/0001-00",
  "verificada": false
}
```

`PUT /api/v1/empresas/{id}` - atualiza empresa.

```json
{
  "id": 2,
  "razaoSocial": "Empresa Exemplo Atualizada Ltda",
  "setor": "Serviços",
  "verificada": false
}
```

`DELETE /api/v1/empresas/{id}` - remove empresa. Retorna `204 No Content`.

### Profissionais 50+

`GET /api/v1/candidatos` - lista profissionais.

```json
{
  "content": [
    {
      "id": 1,
      "nomeUsuario": "Maria Aparecida Silva",
      "disponibilidade": "IMEDIATA",
      "cidade": "São Paulo",
      "estado": "SP"
    }
  ]
}
```

`GET /api/v1/candidatos/{id}` - busca profissional por ID.

```json
{
  "id": 1,
  "nomeUsuario": "Maria Aparecida Silva",
  "resumo": "Profissional 50+ com experiência administrativa.",
  "disponibilidade": "IMEDIATA"
}
```

`POST /api/v1/candidatos` - cria perfil profissional para o usuário logado.

```json
{
  "id": 2,
  "resumo": "Profissional com experiência em atendimento.",
  "disponibilidade": "NEGOCIAR",
  "cidade": "Rio de Janeiro",
  "estado": "RJ"
}
```

`PUT /api/v1/candidatos/{id}` - atualiza profissional.

```json
{
  "id": 2,
  "resumo": "Profissional com experiência em atendimento e gestão.",
  "disponibilidade": "IMEDIATA"
}
```

`DELETE /api/v1/candidatos/{id}` - remove profissional. Retorna `204 No Content`.

### Usuários

`GET /api/v1/usuarios` - lista usuários.

```json
{
  "content": [
    {
      "id": 1,
      "nome": "Administrador",
      "email": "admin@reconecta.com",
      "role": "ADMIN",
      "ativo": true
    }
  ]
}
```

`GET /api/v1/usuarios/{id}` - busca usuário por ID.

```json
{
  "id": 1,
  "nome": "Administrador",
  "email": "admin@reconecta.com",
  "role": "ADMIN",
  "ativo": true
}
```

`PATCH /api/v1/usuarios/{id}/ativo` - alterna status ativo/inativo. Retorna `204 No Content`.

`DELETE /api/v1/usuarios/{id}` - remove usuário. Retorna `204 No Content`.
