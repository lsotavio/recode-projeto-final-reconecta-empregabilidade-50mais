package com.reconecta.dto;

import com.reconecta.model.Candidatura;
import java.time.LocalDateTime;

public record CandidaturaResponse(
    Long id,
    Long vagaId,
    Long candidatoId,
    String cartaApresentacao,
    Candidatura.StatusCandidatura status,
    String feedbackEmpresa,
    LocalDateTime candidatadoEm
) {
    public CandidaturaResponse(Candidatura c) {
        this(c.getId(), c.getVaga().getId(), c.getCandidato().getId(), c.getCartaApresentacao(), 
             c.getStatus(), c.getFeedbackEmpresa(), c.getCandidatadoEm());
    }
}
