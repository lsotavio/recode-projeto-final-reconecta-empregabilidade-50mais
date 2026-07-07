package com.reconecta.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "empresas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Empresa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "usuario_id", nullable = false, unique = true)
    private Usuario usuario;

    @Column(nullable = false)
    private String razaoSocial;

    @Column(nullable = false, unique = true, length = 18)
    private String cnpj;

    private String logoUrl;
    private String siteUrl;
    
    @Column(columnDefinition = "TEXT")
    private String descricao;
    
    private String setor;
    
    @Enumerated(EnumType.STRING)
    private TamanhoEmpresa tamanho;

    private String cidade;
    
    @Column(columnDefinition = "VARCHAR(2)")
    private String estado;
    
    @Builder.Default
    private Boolean verificada = false;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private LocalDateTime criadoEm;

    @PrePersist
    protected void onCreate() {
        if (this.criadoEm == null) {
            this.criadoEm = LocalDateTime.now();
        }
    }

    public enum TamanhoEmpresa {
        ATE_50, C50_100, C100_500, ACIMA_500
    }
}
