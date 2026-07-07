package com.reconecta.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "candidaturas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Candidatura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "vaga_id", nullable = false)
    private Vaga vaga;

    @ManyToOne
    @JoinColumn(name = "candidato_id", nullable = false)
    private Candidato candidato;

    @Column(columnDefinition = "TEXT")
    private String cartaApresentacao;

    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusCandidatura status = StatusCandidatura.EM_ANALISE;

    @Column(columnDefinition = "TEXT")
    private String feedbackEmpresa;

    @Column(name = "candidatado_em", nullable = false, updatable = false)
    private LocalDateTime candidatadoEm;

    @PrePersist
    protected void onCreate() {
        if (this.candidatadoEm == null) {
            this.candidatadoEm = LocalDateTime.now();
        }
    }

    public enum StatusCandidatura {
        EM_ANALISE, ENTREVISTA, APROVADO, REPROVADO, DESISTIU
    }
}
