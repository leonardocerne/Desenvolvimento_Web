package com.leonardocerne.apirestful.repository;

import com.leonardocerne.apirestful.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {

}
