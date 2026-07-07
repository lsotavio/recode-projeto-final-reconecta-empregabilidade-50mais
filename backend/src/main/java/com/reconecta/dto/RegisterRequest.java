package com.reconecta.dto;

import com.reconecta.model.Usuario;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record RegisterRequest(
    @NotBlank String nome,
    @NotBlank @Email String email,
    @NotBlank String senha,
    @NotNull Usuario.Role role
) {}
