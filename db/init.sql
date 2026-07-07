-- ============================================================
-- ReConecta - Schema MySQL
-- Encoding: UTF8MB4 | Engine: InnoDB
-- Executar na ordem: cria banco, depois as tabelas, depois seed
-- ============================================================

CREATE DATABASE IF NOT EXISTS reconecta
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE reconecta;

SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- ============================================================
-- usuarios
-- Tabela base. Todas as outras dependem dela.
-- ============================================================
CREATE TABLE usuarios (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    nome        VARCHAR(150) NOT NULL,
    email       VARCHAR(150) NOT NULL,
    senha_hash  VARCHAR(255) NOT NULL,
    role        ENUM('ADMIN','CANDIDATO','EMPRESA') NOT NULL,
    ativo       BOOLEAN      NOT NULL DEFAULT TRUE,
    criado_em   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_usuarios_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- candidatos
-- Perfil estendido de usuários com role CANDIDATO.
-- ============================================================
CREATE TABLE candidatos (
    id                  BIGINT       NOT NULL AUTO_INCREMENT,
    usuario_id          BIGINT       NOT NULL,
    data_nascimento     DATE,
    foto_url            VARCHAR(500),
    resumo              TEXT,
    linkedin_url        VARCHAR(300),
    -- Foco do projeto: profissionais 50+.
    grupo_inclusivo     SET('MAIS_50','OUTRO'),
    disponibilidade     ENUM('IMEDIATA','DIAS_30','DIAS_60','NEGOCIAR'),
    cidade              VARCHAR(100),
    estado              VARCHAR(2),
    criado_em           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_candidatos_usuario (usuario_id),
    KEY idx_candidatos_disponibilidade (disponibilidade),
    KEY idx_candidatos_estado (estado),
    CONSTRAINT fk_candidatos_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- empresas
-- Perfil estendido de usuários com role EMPRESA.
-- verificada = FALSE por padrão; admin precisa aprovar.
-- ============================================================
CREATE TABLE empresas (
    id              BIGINT       NOT NULL AUTO_INCREMENT,
    usuario_id      BIGINT       NOT NULL,
    razao_social    VARCHAR(200) NOT NULL,
    cnpj            VARCHAR(18)  NOT NULL,
    logo_url        VARCHAR(500),
    site_url        VARCHAR(300),
    descricao       TEXT,
    setor           VARCHAR(100),
    tamanho         ENUM('ATE_50','C50_100','C100_500','ACIMA_500'),
    cidade          VARCHAR(100),
    estado              VARCHAR(2),
    verificada      BOOLEAN      NOT NULL DEFAULT FALSE,
    criado_em       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_empresas_usuario (usuario_id),
    UNIQUE KEY uk_empresas_cnpj (cnpj),
    KEY idx_empresas_estado (estado),
    KEY idx_empresas_verificada (verificada),
    CONSTRAINT fk_empresas_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- vagas
-- Publicadas por empresas verificadas.
-- afirmativa = TRUE indica vaga voltada para profissionais 50+.
-- ============================================================
CREATE TABLE vagas (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    empresa_id      BIGINT          NOT NULL,
    titulo          VARCHAR(200)    NOT NULL,
    descricao       TEXT            NOT NULL,
    requisitos      TEXT,
    salario_min     DOUBLE,
    salario_max     DOUBLE,
    modalidade      ENUM('PRESENCIAL','HIBRIDO','REMOTO')   NOT NULL,
    tipo_contrato   ENUM('CLT','PJ','TEMPORARIO','ESTAGIO') NOT NULL,
    cidade          VARCHAR(100),
    estado              VARCHAR(2),
    afirmativa      BOOLEAN         NOT NULL DEFAULT TRUE,
    grupos_alvo     SET('MAIS_50','OUTRO'),
    status          ENUM('ATIVA','PAUSADA','ENCERRADA')     NOT NULL DEFAULT 'ATIVA',
    publicada_em    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    encerra_em      DATE,

    PRIMARY KEY (id),
    KEY idx_vagas_empresa    (empresa_id),
    KEY idx_vagas_status     (status),
    KEY idx_vagas_modalidade (modalidade),
    KEY idx_vagas_estado     (estado),
    KEY idx_vagas_afirmativa (afirmativa),
    CONSTRAINT fk_vagas_empresa
        FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- candidaturas
-- Um candidato não pode se candidatar à mesma vaga duas vezes
-- (UK garante isso no banco; service valida antes de inserir).
-- ============================================================
CREATE TABLE candidaturas (
    id                  BIGINT       NOT NULL AUTO_INCREMENT,
    vaga_id             BIGINT       NOT NULL,
    candidato_id        BIGINT       NOT NULL,
    carta_apresentacao  TEXT,
    status              ENUM('EM_ANALISE','ENTREVISTA','APROVADO','REPROVADO','DESISTIU')
                            NOT NULL DEFAULT 'EM_ANALISE',
    feedback_empresa    TEXT,
    candidatado_em      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    atualizado_em       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
                            ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_candidaturas_vaga_candidato (vaga_id, candidato_id),
    KEY idx_candidaturas_candidato (candidato_id),
    KEY idx_candidaturas_status    (status),
    CONSTRAINT fk_candidaturas_vaga
        FOREIGN KEY (vaga_id) REFERENCES vagas(id) ON DELETE CASCADE,
    CONSTRAINT fk_candidaturas_candidato
        FOREIGN KEY (candidato_id) REFERENCES candidatos(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- denuncias
-- empresa_id é nullable: denúncia pode não apontar empresa específica.
-- ON DELETE SET NULL mantém o histórico mesmo se a empresa sair.
-- ============================================================
CREATE TABLE denuncias (
    id              BIGINT       NOT NULL AUTO_INCREMENT,
    denunciante_id  BIGINT       NOT NULL,
    empresa_id      BIGINT,
    descricao       TEXT         NOT NULL,
    tipo            ENUM('DISCRIMINACAO_IDADE','ASSEDIO','OUTRO') NOT NULL,
    evidencia_url   VARCHAR(500),
    status          ENUM('ABERTA','EM_ANALISE','RESOLVIDA','ARQUIVADA')
                        NOT NULL DEFAULT 'ABERTA',
    resposta_admin  TEXT,
    criada_em       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    atualizada_em   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
                        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_denuncias_denunciante (denunciante_id),
    KEY idx_denuncias_empresa     (empresa_id),
    KEY idx_denuncias_status      (status),
    CONSTRAINT fk_denuncias_denunciante
        FOREIGN KEY (denunciante_id) REFERENCES usuarios(id),
    CONSTRAINT fk_denuncias_empresa
        FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- refresh_tokens
-- Permite invalidar tokens individuais no logout e no refresh.
-- Limpar tokens expirados periodicamente (cron job ou @Scheduled).
-- ============================================================
CREATE TABLE refresh_tokens (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    usuario_id  BIGINT       NOT NULL,
    token       VARCHAR(500) NOT NULL,
    expira_em   DATETIME     NOT NULL,
    revogado    BOOLEAN      NOT NULL DEFAULT FALSE,
    criado_em   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_refresh_tokens_token (token),
    KEY idx_refresh_tokens_usuario (usuario_id),
    CONSTRAINT fk_refresh_tokens_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- SEED — dados iniciais para desenvolvimento
-- Senha de todos os seeds: Admin@123
-- Hash BCrypt strength 12 gerado offline.
-- TROCAR antes de ir para produção.
-- ============================================================

-- Usuário admin
INSERT INTO usuarios (nome, email, senha_hash, role) VALUES
('Administrador',
 'admin@reconecta.com',
 '$2a$12$lhdtJGtEUUC1vQN/4L4maepEV6jp95.9LmRNjWQE4r2k3/qt0rX8i',  -- Admin@123
 'ADMIN');

-- Empresa de exemplo
INSERT INTO usuarios (nome, email, senha_hash, role) VALUES
('TechCorp RH',
 'rh@techcorp.exemplo',
 '$2a$12$lhdtJGtEUUC1vQN/4L4maepEV6jp95.9LmRNjWQE4r2k3/qt0rX8i',
 'EMPRESA');

INSERT INTO empresas (usuario_id, razao_social, cnpj, descricao, setor, tamanho, cidade, estado, verificada)
VALUES (2,
        'TechCorp Desenvolvimento Ltda',
        '12.345.678/0001-99',
        'Empresa comprometida com contratação de profissionais experientes e valorização de trajetórias 50+.',
        'Tecnologia',
        'C100_500',
        'São Paulo',
        'SP',
        TRUE);

-- Candidato de exemplo
INSERT INTO usuarios (nome, email, senha_hash, role) VALUES
('Maria Aparecida Silva',
 'maria@email.exemplo',
 '$2a$12$lhdtJGtEUUC1vQN/4L4maepEV6jp95.9LmRNjWQE4r2k3/qt0rX8i',
 'CANDIDATO');

INSERT INTO candidatos (usuario_id, data_nascimento, resumo, grupo_inclusivo, disponibilidade, cidade, estado)
VALUES (3,
        '1970-03-15',
        'Profissional 50+ com 25 anos de experiência em administração, gestão de equipes e melhoria de processos.',
        'MAIS_50',
        'IMEDIATA',
        'São Paulo',
        'SP');

-- Vaga de exemplo
INSERT INTO vagas (empresa_id, titulo, descricao, requisitos, salario_min, salario_max,
                   modalidade, tipo_contrato, cidade, estado, afirmativa, grupos_alvo, status)
VALUES (1,
        'Analista Administrativo Sênior',
        'Vaga voltada para profissionais 50+ com experiência em rotinas administrativas e organização de processos. '
        'Valorizamos maturidade profissional, comunicação e histórico de entrega.',
        'experiência em rotinas administrativas; pacote Office; boa comunicação escrita e oral.',
        3500.00,
        5000.00,
        'HIBRIDO',
        'CLT',
        'São Paulo',
        'SP',
        TRUE,
        'MAIS_50',
        'ATIVA');
