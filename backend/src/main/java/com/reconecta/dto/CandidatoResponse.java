package com.reconecta.dto;

import com.reconecta.model.Candidato;
import java.time.LocalDate;

public record CandidatoResponse(
    Long id,
    Long usuarioId,
    String nomeUsuario,
    LocalDate dataNascimento,
    String resumo,
    String linkedinUrl,
    Candidato.Disponibilidade disponibilidade,
    String cidade,
    String estado
) {
    public CandidatoResponse(Candidato c) {
        this(c.getId(), c.getUsuario().getId(), c.getUsuario().getNome(), c.getDataNascimento(), 
             c.getResumo(), c.getLinkedinUrl(), c.getDisponibilidade(), c.getCidade(), c.getEstado());
    }
}
