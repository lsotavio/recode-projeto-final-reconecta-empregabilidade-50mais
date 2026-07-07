package com.reconecta.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.time.LocalDate;

@Entity
@Table(name = "candidatos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Candidato {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "usuario_id", nullable = false, unique = true)
    private Usuario usuario;

    private LocalDate dataNascimento;
    private String fotoUrl;
    
    @Column(columnDefinition = "TEXT")
    private String resumo;
    
    private String linkedinUrl;

    @Enumerated(EnumType.STRING)
    private Disponibilidade disponibilidade;

    private String cidade;
    
    @Column(columnDefinition = "VARCHAR(2)")
    private String estado;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private LocalDateTime criadoEm;

    @PrePersist
    protected void onCreate() {
        if (this.criadoEm == null) {
            this.criadoEm = LocalDateTime.now();
        }
    }

    public enum Disponibilidade {
        IMEDIATA, DIAS_30, DIAS_60, NEGOCIAR
    }
}
