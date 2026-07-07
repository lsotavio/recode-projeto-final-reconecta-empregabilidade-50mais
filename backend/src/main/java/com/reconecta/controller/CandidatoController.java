package com.reconecta.controller;

import com.reconecta.dto.CandidatoRequest;
import com.reconecta.dto.CandidatoResponse;
import com.reconecta.service.CandidatoService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/candidatos")
public class CandidatoController {

    private final CandidatoService candidatoService;

    public CandidatoController(CandidatoService candidatoService) {
        this.candidatoService = candidatoService;
    }

    @PostMapping
    public ResponseEntity<CandidatoResponse> criar(@Valid @RequestBody CandidatoRequest request) {
        return ResponseEntity.ok(candidatoService.criar(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CandidatoResponse> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(candidatoService.buscarPorId(id));
    }

    @GetMapping
    public ResponseEntity<Page<CandidatoResponse>> listar(Pageable pageable) {
        return ResponseEntity.ok(candidatoService.listar(pageable));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CandidatoResponse> atualizar(@PathVariable Long id, @Valid @RequestBody CandidatoRequest request) {
        return ResponseEntity.ok(candidatoService.atualizar(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        candidatoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
