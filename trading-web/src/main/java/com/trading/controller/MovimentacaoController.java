package com.trading.controller;

import com.trading.model.Movimentacao;
import com.trading.repository.MovimentacaoRepository;
import com.trading.service.FinanceiroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/movimentacoes")
@CrossOrigin(origins = "*") // Libera para o React
public class MovimentacaoController {

    @Autowired
    private MovimentacaoRepository repository;

    @Autowired
    private FinanceiroService financeiroService;

    // Retorna todas as movimentações (entradas e saídas)
    @GetMapping
    public List<Movimentacao> listar() {
        return repository.findAll();
    }

    // Salva uma nova movimentação vinculada a um cliente
    @PostMapping
    public Movimentacao salvar(@RequestBody Movimentacao movimentacao) {
        return repository.save(movimentacao);
    }

    // Chama aquele cálculo de lucro que fizemos usando SOLID
    @GetMapping("/lucro/{clienteId}")
    public BigDecimal obterLucro(@PathVariable Long clienteId) {
        return financeiroService.calcularLucroPorCliente(clienteId);
    }
}