package com.reconecta.dto;

import com.reconecta.model.Usuario;
import java.time.LocalDateTime;

public record UsuarioResponse(
    Long id,
    String nome,
    String email,
    Usuario.Role role,
    Boolean ativo,
    LocalDateTime criadoEm
) {
    public UsuarioResponse(Usuario u) {
        this(u.getId(), u.getNome(), u.getEmail(), u.getRole(), u.getAtivo(), u.getCriadoEm());
    }
}
