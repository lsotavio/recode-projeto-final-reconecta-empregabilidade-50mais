package com.reconecta.dto;

import com.reconecta.model.Empresa;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record EmpresaRequest(
    @NotBlank String razaoSocial,
    @NotBlank String cnpj,
    String siteUrl,
    String descricao,
    String setor,
    @NotNull Empresa.TamanhoEmpresa tamanho,
    String cidade,
    String estado
) {}
