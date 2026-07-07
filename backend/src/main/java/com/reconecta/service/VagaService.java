package com.reconecta.service;

import com.reconecta.dto.VagaRequest;
import com.reconecta.dto.VagaResponse;
import com.reconecta.model.Empresa;
import com.reconecta.model.Usuario;
import com.reconecta.model.Vaga;
import com.reconecta.repository.EmpresaRepository;
import com.reconecta.repository.UsuarioRepository;
import com.reconecta.repository.VagaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class VagaService {

    private final VagaRepository vagaRepository;
    private final EmpresaRepository empresaRepository;
    private final UsuarioRepository usuarioRepository;

    public VagaService(VagaRepository vagaRepository, EmpresaRepository empresaRepository, UsuarioRepository usuarioRepository) {
        this.vagaRepository = vagaRepository;
        this.empresaRepository = empresaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public VagaResponse criar(VagaRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioRepository.findByEmail(email).orElseThrow();
        Empresa empresa = empresaRepository.findByUsuarioId(usuario.getId())
                .or(() -> usuario.getRole() == Usuario.Role.ADMIN
                        ? empresaRepository.findAll().stream().findFirst()
                        : java.util.Optional.empty())
                .orElseThrow(() -> new IllegalStateException(
                        "Para criar uma vaga, entre com uma conta de empresa ou cadastre uma empresa para este usu\u00e1rio."));
        
        Vaga vaga = Vaga.builder()
                .empresa(empresa)
                .titulo(request.titulo())
                .descricao(request.descricao())
                .requisitos(request.requisitos())
                .salarioMin(request.salarioMin())
                .salarioMax(request.salarioMax())
                .modalidade(request.modalidade())
                .tipoContrato(request.tipoContrato())
                .cidade(request.cidade())
                .estado(request.estado())
                .afirmativa(true)
                .status(Vaga.StatusVaga.ATIVA)
                .encerraEm(request.encerraEm())
                .build();
        
        return new VagaResponse(vagaRepository.save(vaga));
    }

    public Page<VagaResponse> listar(Pageable pageable) {
        return vagaRepository.findAll(pageable).map(VagaResponse::new);
    }

    public VagaResponse buscarPorId(Long id) {
        return vagaRepository.findById(id).map(VagaResponse::new).orElseThrow();
    }

    public VagaResponse atualizar(Long id, VagaRequest request) {
        Vaga vaga = vagaRepository.findById(id).orElseThrow();
        vaga.setTitulo(request.titulo());
        vaga.setDescricao(request.descricao());
        vaga.setRequisitos(request.requisitos());
        vaga.setSalarioMin(request.salarioMin());
        vaga.setSalarioMax(request.salarioMax());
        vaga.setModalidade(request.modalidade());
        vaga.setTipoContrato(request.tipoContrato());
        vaga.setCidade(request.cidade());
        vaga.setEstado(request.estado());
        vaga.setEncerraEm(request.encerraEm());
        return new VagaResponse(vagaRepository.save(vaga));
    }

    public void deletar(Long id) {
        vagaRepository.deleteById(id);
    }
}
