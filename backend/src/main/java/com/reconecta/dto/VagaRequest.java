package com.reconecta.dto;

import com.reconecta.model.Vaga;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record VagaRequest(
    @NotBlank String titulo,
    @NotBlank String descricao,
    String requisitos,
    java.math.BigDecimal salarioMin,
    java.math.BigDecimal salarioMax,
    @NotNull Vaga.Modalidade modalidade,
    @NotNull Vaga.TipoContrato tipoContrato,
    String cidade,
    String estado,
    LocalDate encerraEm
) {}
