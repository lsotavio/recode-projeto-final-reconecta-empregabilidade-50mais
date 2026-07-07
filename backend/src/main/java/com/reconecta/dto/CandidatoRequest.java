package com.reconecta.dto;

import com.reconecta.model.Candidato;
import java.time.LocalDate;

public record CandidatoRequest(
    LocalDate dataNascimento,
    String resumo,
    String linkedinUrl,
    Candidato.Disponibilidade disponibilidade,
    String cidade,
    String estado
) {}
