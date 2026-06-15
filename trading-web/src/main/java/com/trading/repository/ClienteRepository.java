package com.trading.repository;

import com.trading.model.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    
    // O Spring já cria métodos como save(), findAll() e findById() sozinho.
    Optional<Cliente> findByCnpj(String cnpj);
    
}