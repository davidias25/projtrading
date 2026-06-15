package com.trading.repository;

import com.trading.model.Movimentacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MovimentacaoRepository extends JpaRepository<Movimentacao, Long> {
    
    // Adicione esta linha: o Spring cria a query SQL filtrando pelo ID do cliente automaticamente!
    List<Movimentacao> findByClienteId(Long clienteId);
}