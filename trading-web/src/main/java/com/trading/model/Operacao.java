package com.trading.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "operacoes")
@Data
public class Operacao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cliente_id")
    private Cliente cliente;

    private String tipo; // IMPORTACAO ou EXPORTACAO
    private LocalDate dataEmbarque;
    private String descricao;
}