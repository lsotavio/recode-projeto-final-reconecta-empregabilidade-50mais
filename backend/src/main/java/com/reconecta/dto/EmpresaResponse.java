package com.reconecta.dto;

import com.reconecta.model.Empresa;

public record EmpresaResponse(
    Long id,
    Long usuarioId,
    String razaoSocial,
    String cnpj,
    String siteUrl,
    String descricao,
    String setor,
    Empresa.TamanhoEmpresa tamanho,
    String cidade,
    String estado,
    Boolean verificada
) {
    public EmpresaResponse(Empresa e) {
        this(e.getId(), e.getUsuario().getId(), e.getRazaoSocial(), e.getCnpj(), e.getSiteUrl(), 
             e.getDescricao(), e.getSetor(), e.getTamanho(), e.getCidade(), e.getEstado(), e.getVerificada());
    }
}
