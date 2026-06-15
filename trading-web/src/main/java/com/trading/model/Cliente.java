package com.trading.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "clientes")
@Data
public class Cliente {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nomeRazaoSocial;

    @Column(unique = true, nullable = false)
    private String cnpj;

    private String endereco;
    private String telefone;
    private String email;
    
}