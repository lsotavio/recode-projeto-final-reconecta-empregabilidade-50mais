package com.reconecta.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.time.LocalDate;

@Entity
@Table(name = "vagas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vaga {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "empresa_id", nullable = false)
    private Empresa empresa;

    @Column(nullable = false)
    private String titulo;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String descricao;
    
    @Column(columnDefinition = "TEXT")
    private String requisitos;

    @Column(precision = 10, scale = 2)
    private java.math.BigDecimal salarioMin;
    
    @Column(precision = 10, scale = 2)
    private java.math.BigDecimal salarioMax;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Modalidade modalidade;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoContrato tipoContrato;

    private String cidade;
    
    @Column(columnDefinition = "VARCHAR(2)")
    private String estado;
    
    @Builder.Default
    private Boolean afirmativa = true;

    @Builder.Default
    @Enumerated(EnumType.STRING)
    private StatusVaga status = StatusVaga.ATIVA;

    @Column(name = "publicada_em", nullable = false, updatable = false)
    private LocalDateTime publicadaEm;
    
    private LocalDate encerraEm;

    @PrePersist
    protected void onCreate() {
        if (this.publicadaEm == null) {
            this.publicadaEm = LocalDateTime.now();
        }
    }

    public enum Modalidade {
        PRESENCIAL, HIBRIDO, REMOTO
    }

    public enum TipoContrato {
        CLT, PJ, TEMPORARIO, ESTAGIO
    }

    public enum StatusVaga {
        ATIVA, PAUSADA, ENCERRADA
    }
}
