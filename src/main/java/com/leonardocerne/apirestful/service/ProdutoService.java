package com.leonardocerne.apirestful.service;

import com.leonardocerne.apirestful.exception.EntidadeNaoEncontradaException;
import com.leonardocerne.apirestful.model.Produto;
import com.leonardocerne.apirestful.repository.ProdutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;

import java.util.List;

@Service
public class ProdutoService {

    private final ProdutoRepository produtoRepository;

    public ProdutoService(ProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    public List<Produto> recuperarProdutos(){
        return produtoRepository.findAll();
    }

    public Produto cadastrarProduto(Produto produto) {
        return produtoRepository.save(produto);
    }

    public Produto atualizarProduto(Produto produto) {
        recuperarProdutoPorId(produto.getId());
        return produtoRepository.save(produto);
    }

    public Produto recuperarProdutoPorId(Long id) {
        return produtoRepository.findById(id)
                .orElseThrow(() -> new EntidadeNaoEncontradaException(
                        "Produto com id = " + id + " não encontrado"));
    }

    public void removerProdutoPorId(Long id) {
        produtoRepository.deleteById(id);
    }

}
