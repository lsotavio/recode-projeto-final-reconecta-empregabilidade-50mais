package com.reconecta.dto;

import com.reconecta.model.Vaga;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record VagaResponse(
    Long id,
    Long empresaId,
    String titulo,
    String descricao,
    String requisitos,
    java.math.BigDecimal salarioMin,
    java.math.BigDecimal salarioMax,
    Vaga.Modalidade modalidade,
    Vaga.TipoContrato tipoContrato,
    String cidade,
    String estado,
    Boolean afirmativa,
    Vaga.StatusVaga status,
    LocalDateTime publicadaEm,
    LocalDate encerraEm
) {
    public VagaResponse(Vaga v) {
        this(v.getId(), v.getEmpresa().getId(), v.getTitulo(), v.getDescricao(), v.getRequisitos(),
             v.getSalarioMin(), v.getSalarioMax(), v.getModalidade(), v.getTipoContrato(),
             v.getCidade(), v.getEstado(), v.getAfirmativa(), v.getStatus(),
             v.getPublicadaEm(), v.getEncerraEm());
    }
}
