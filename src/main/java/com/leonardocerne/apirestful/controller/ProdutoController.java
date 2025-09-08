package com.leonardocerne.apirestful.controller;

import com.leonardocerne.apirestful.exception.EntidadeNaoEncontradaException;
import com.leonardocerne.apirestful.model.Produto;
import com.leonardocerne.apirestful.service.ProdutoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("produtos")     // se chega requisição get http://localhost:bobo/produto é rodado o olaMundo
public class ProdutoController {

    @Autowired
    private ProdutoService produtoService;

    @GetMapping
    public List<Produto> recuperarProdutos() {
        return produtoService.recuperarProdutos();
    }

    @PostMapping
    public Produto cadastrarProduto(@RequestBody Produto produto) {
        return produtoService.cadastrarProduto(produto);
    }

    @PutMapping
    public Produto atualizarProduto(@RequestBody Produto produto) {
        return produtoService.atualizarProduto(produto);
    }

//    @GetMapping("{idProduto}")
//    public Produto recuperarProdutoPorId(@PathVariable("idProduto") Long idProduto) {
//        return produtoService.recuperarProdutoPorId(idProduto);
//    }

//    @GetMapping("{idProduto}")
//    public ResponseEntity<Produto> recuperarProdutoPorId2(@PathVariable("idProduto") Long id){
//        Produto produto = produtoService.recuperarProdutoPorId(id);
//        return new ResponseEntity<>(produto, HttpStatus.OK);
//    }
//
//    @GetMapping("{idProduto}")
//    public ResponseEntity<Produto> recuperarProdutoPorId3(@PathVariable("idProduto") Long id){
//        Produto produto = produtoService.recuperarProdutoPorId(id);
//        return ResponseEntity.ok(produto);
//    }
//
    @GetMapping("{idProduto}")
    public ResponseEntity<?> recuperarProdutoPorId(@PathVariable("idProduto") Long id){
        try{
            Produto produto = produtoService.recuperarProdutoPorId(id);
            return ResponseEntity
                    .ok()
                    .header("Content-Type", "application/json")
                    .body(produto);
        } catch(EntidadeNaoEncontradaException e){
            return new ResponseEntity<String>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("{idProduto}")
    public void deletarProduto(@PathVariable("idProduto") Long idProduto) {
        produtoService.removerProdutoPorId(idProduto);
    }

//    @DeleteMapping("{idProduto}")
//    public ResponseEntity<Void> deletarProduto2(@PathVariable("idProduto") Long idProduto) {
//        produtoService.removerProdutoPorId(idProduto);
//        return ResponseEntity.ok().build();
//    }
}
