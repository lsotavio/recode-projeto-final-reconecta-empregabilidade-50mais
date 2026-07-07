package com.reconecta.dto;

import com.reconecta.model.Usuario;
import lombok.Builder;

@Builder
public record AuthResponse(String accessToken, String refreshToken, String nome, String role) {
}
