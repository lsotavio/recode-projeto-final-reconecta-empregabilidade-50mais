package com.reconecta.dto;

import jakarta.validation.constraints.NotNull;

public record CandidaturaRequest(
    @NotNull Long vagaId,
    String cartaApresentacao
) {}
