package com.reconecta.service;

import com.reconecta.dto.EmpresaRequest;
import com.reconecta.dto.EmpresaResponse;
import com.reconecta.model.Empresa;
import com.reconecta.model.Usuario;
import com.reconecta.repository.EmpresaRepository;
import com.reconecta.repository.UsuarioRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class EmpresaService {

    private final EmpresaRepository empresaRepository;
    private final UsuarioRepository usuarioRepository;

    public EmpresaService(EmpresaRepository empresaRepository, UsuarioRepository usuarioRepository) {
        this.empresaRepository = empresaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public EmpresaResponse criar(EmpresaRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioRepository.findByEmail(email).orElseThrow();
        
        Empresa empresa = Empresa.builder()
                .usuario(usuario)
                .razaoSocial(request.razaoSocial())
                .cnpj(request.cnpj())
                .siteUrl(request.siteUrl())
                .descricao(request.descricao())
                .setor(request.setor())
                .tamanho(request.tamanho())
                .cidade(request.cidade())
                .estado(request.estado())
                .verificada(false)
                .build();
        
        return new EmpresaResponse(empresaRepository.save(empresa));
    }

    public EmpresaResponse buscarPorId(Long id) {
        return empresaRepository.findById(id).map(EmpresaResponse::new).orElseThrow();
    }

    public Page<EmpresaResponse> listar(Pageable pageable) {
        return empresaRepository.findAll(pageable).map(EmpresaResponse::new);
    }

    public EmpresaResponse atualizar(Long id, EmpresaRequest request) {
        Empresa empresa = empresaRepository.findById(id).orElseThrow();
        empresa.setRazaoSocial(request.razaoSocial());
        empresa.setCnpj(request.cnpj());
        empresa.setSiteUrl(request.siteUrl());
        empresa.setDescricao(request.descricao());
        empresa.setSetor(request.setor());
        empresa.setTamanho(request.tamanho());
        empresa.setCidade(request.cidade());
        empresa.setEstado(request.estado());
        return new EmpresaResponse(empresaRepository.save(empresa));
    }

    public void deletar(Long id) {
        empresaRepository.deleteById(id);
    }
}
