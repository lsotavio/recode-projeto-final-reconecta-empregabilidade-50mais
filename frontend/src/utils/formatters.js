export function text(value) {
  if (value === null || value === undefined || value === '') return '-';
  return String(value);
}

export function modalidade(value) {
  return {
    REMOTO: 'Remoto',
    HIBRIDO: 'Híbrido',
    PRESENCIAL: 'Presencial',
  }[value] || text(value);
}

export function tipoContrato(value) {
  return {
    CLT: 'CLT',
    PJ: 'PJ',
    TEMPORARIO: 'Temporário',
    ESTAGIO: 'Estágio',
  }[value] || text(value);
}

export function disponibilidade(value) {
  return {
    IMEDIATA: 'Disponível imediatamente',
    DIAS_30: 'Disponível em até 30 dias',
    DIAS_60: 'Disponível em até 60 dias',
    NEGOCIAR: 'Disponibilidade a negociar',
  }[value] || text(value);
}

export function statusVaga(value) {
  return {
    ATIVA: 'Ativa',
    PAUSADA: 'Pausada',
    ENCERRADA: 'Encerrada',
  }[value] || text(value);
}

export function tamanhoEmpresa(value) {
  return {
    ATE_50: 'Até 50 pessoas',
    C50_100: '50 a 100 pessoas',
    C100_500: '100 a 500 pessoas',
    ACIMA_500: 'Acima de 500 pessoas',
  }[value] || text(value);
}

export function currency(value) {
  if (value === null || value === undefined || value === '') return '';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(value));
}

export function currencyInput(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (!digits) return '';
  return currency(Number(digits) / 100);
}

export function currencyToNumber(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (!digits) return null;
  return Number(digits) / 100;
}


