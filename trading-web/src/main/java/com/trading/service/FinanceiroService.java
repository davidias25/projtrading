package com.trading.service;

import com.trading.model.Movimentacao;
import com.trading.repository.MovimentacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class FinanceiroService {

    @Autowired
    private MovimentacaoRepository repository;

    public BigDecimal calcularLucroPorCliente(Long clienteId) {
        List<Movimentacao> movs = repository.findByClienteId(clienteId);
        
        BigDecimal entradas = movs.stream()
            .filter(m -> "ENTRADA".equals(m.getTipo()))
            .map(Movimentacao::getValor)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal saidas = movs.stream()
            .filter(m -> "SAIDA".equals(m.getTipo()))
            .map(Movimentacao::getValor)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        return entradas.subtract(saidas);
    }
}