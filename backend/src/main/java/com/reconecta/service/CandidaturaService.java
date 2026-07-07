package com.reconecta.service;

import com.reconecta.dto.CandidaturaRequest;
import com.reconecta.dto.CandidaturaResponse;
import com.reconecta.model.Candidatura;
import com.reconecta.model.Candidato;
import com.reconecta.model.Usuario;
import com.reconecta.model.Vaga;
import com.reconecta.repository.CandidaturaRepository;
import com.reconecta.repository.CandidatoRepository;
import com.reconecta.repository.UsuarioRepository;
import com.reconecta.repository.VagaRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class CandidaturaService {

    private final CandidaturaRepository candidaturaRepository;
    private final VagaRepository vagaRepository;
    private final CandidatoRepository candidatoRepository;
    private final UsuarioRepository usuarioRepository;

    public CandidaturaService(CandidaturaRepository candidaturaRepository, VagaRepository vagaRepository,
                              CandidatoRepository candidatoRepository, UsuarioRepository usuarioRepository) {
        this.candidaturaRepository = candidaturaRepository;
        this.vagaRepository = vagaRepository;
        this.candidatoRepository = candidatoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public CandidaturaResponse criar(CandidaturaRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioRepository.findByEmail(email).orElseThrow();
        Candidato candidato = candidatoRepository.findByUsuarioId(usuario.getId()).orElseThrow();
        Vaga vaga = vagaRepository.findById(request.vagaId()).orElseThrow();

        Candidatura candidatura = Candidatura.builder()
                .vaga(vaga)
                .candidato(candidato)
                .cartaApresentacao(request.cartaApresentacao())
                .status(Candidatura.StatusCandidatura.EM_ANALISE)
                .build();
        
        return new CandidaturaResponse(candidaturaRepository.save(candidatura));
    }
}
