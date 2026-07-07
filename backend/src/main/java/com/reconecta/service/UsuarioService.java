package com.reconecta.service;

import com.reconecta.dto.UsuarioRequest;
import com.reconecta.dto.UsuarioResponse;
import com.reconecta.model.Usuario;
import com.reconecta.repository.UsuarioRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public Page<UsuarioResponse> listar(Pageable pageable) {
        return usuarioRepository.findAll(pageable).map(UsuarioResponse::new);
    }

    public UsuarioResponse buscarPorId(Long id) {
        return usuarioRepository.findById(id).map(UsuarioResponse::new).orElseThrow();
    }

    public void deletar(Long id) {
        usuarioRepository.deleteById(id);
    }

    public void alternarAtivo(Long id) {
        Usuario usuario = usuarioRepository.findById(id).orElseThrow();
        usuario.setAtivo(!usuario.getAtivo());
        usuarioRepository.save(usuario);
    }
}
