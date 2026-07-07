package com.reconecta.service;

import com.reconecta.dto.CandidatoRequest;
import com.reconecta.dto.CandidatoResponse;
import com.reconecta.model.Candidato;
import com.reconecta.model.Usuario;
import com.reconecta.repository.CandidatoRepository;
import com.reconecta.repository.UsuarioRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class CandidatoService {

    private final CandidatoRepository candidatoRepository;
    private final UsuarioRepository usuarioRepository;

    public CandidatoService(CandidatoRepository candidatoRepository, UsuarioRepository usuarioRepository) {
        this.candidatoRepository = candidatoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public CandidatoResponse criar(CandidatoRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioRepository.findByEmail(email).orElseThrow();
        
        Candidato candidato = Candidato.builder()
                .usuario(usuario)
                .dataNascimento(request.dataNascimento())
                .resumo(request.resumo())
                .linkedinUrl(request.linkedinUrl())
                .disponibilidade(request.disponibilidade())
                .cidade(request.cidade())
                .estado(request.estado())
                .build();
        
        return new CandidatoResponse(candidatoRepository.save(candidato));
    }

    public CandidatoResponse buscarPorId(Long id) {
        return candidatoRepository.findById(id).map(CandidatoResponse::new).orElseThrow();
    }

    public Page<CandidatoResponse> listar(Pageable pageable) {
        return candidatoRepository.findAll(pageable).map(CandidatoResponse::new);
    }

    public CandidatoResponse atualizar(Long id, CandidatoRequest request) {
        Candidato candidato = candidatoRepository.findById(id).orElseThrow();
        candidato.setDataNascimento(request.dataNascimento());
        candidato.setResumo(request.resumo());
        candidato.setLinkedinUrl(request.linkedinUrl());
        candidato.setDisponibilidade(request.disponibilidade());
        candidato.setCidade(request.cidade());
        candidato.setEstado(request.estado());
        return new CandidatoResponse(candidatoRepository.save(candidato));
    }

    public void deletar(Long id) {
        candidatoRepository.deleteById(id);
    }
}
