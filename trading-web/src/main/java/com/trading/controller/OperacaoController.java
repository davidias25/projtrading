package com.trading.controller;

import com.trading.model.Operacao;
import com.trading.repository.OperacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/operacoes")
@CrossOrigin(origins = "*")
public class OperacaoController {

    @Autowired
    private OperacaoRepository repository;

    @GetMapping
    public List<Operacao> listar() {
        return repository.findAll();
    }

    @PostMapping
    public Operacao salvar(@RequestBody Operacao operacao) {
        return repository.save(operacao);
    }
}