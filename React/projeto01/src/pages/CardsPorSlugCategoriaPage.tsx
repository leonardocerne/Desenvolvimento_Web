import { useParams } from "react-router-dom";
import Card from "../components/Card";
import useRecuperarProdutosPorSlugCategoria from "../hooks/useRecuperarProdutosPorSlugCategoria";
import { useState } from "react";
import type { Produto } from "../interfaces/Produto";

export interface ProdCarrinho {
  idProduto: number;
  quantidade: number;
}

const CardsPorSlugDaCategoriaPage = () => {
  const [carrinho, setCarrinho] = useState(() => {
    const itensDeCarrinho = localStorage.getItem("carrinho");
    return itensDeCarrinho ? JSON.parse(itensDeCarrinho) : [];
  });

  console.log(carrinho);

  const { slugCategoria } = useParams();
  const {
    data: produtos,
    isPending: recuperandoProdutosPorSlugCategoria,
    error: errorRecuperarProdutosPorSlugCategoria,
  } = useRecuperarProdutosPorSlugCategoria(slugCategoria);

  const adicionarProduto = (produto: Produto) => {
    setCarrinho((prevCarrinho: ProdCarrinho[]) => {
      const existe = prevCarrinho.find((item) => item.idProduto === produto.id);
      if (existe) {
        const novoCarrinho = prevCarrinho.map((item) =>
          item.idProduto === produto.id
            ? { idProduto: item.idProduto, quantidade: item.quantidade + 1 }
            : item
        );
        return novoCarrinho;
      } else {
        return [...prevCarrinho, { idProduto: produto.id, quantidade: 1 }];
      }
    });
  };

  const subtrairProduto = (produto: Produto) => {
    setCarrinho((prevCarrinho: ProdCarrinho[]) => {
      const existe = prevCarrinho.find((item) => item.idProduto === produto.id);
      if (existe) {
        const novoCarrinho = prevCarrinho.map((item) =>
          item.idProduto === produto.id
            ? { idProduto: item.idProduto, quantidade: item.quantidade - 1 }
            : item
        );
        return novoCarrinho.filter((item) => item.quantidade > 0);
      } else {
        throw new Error(
          "Ocorreu um erro ao subtrair uma unidade de produto do carrinho."
        );
      }
    });
  };

  if (errorRecuperarProdutosPorSlugCategoria)
    throw errorRecuperarProdutosPorSlugCategoria;
  if (recuperandoProdutosPorSlugCategoria)
    return <h6>Recuperando produtos...</h6>;

  //const produtosNoCarrinho
  return (
    <>
      <h5>
        {slugCategoria
          ? slugCategoria.charAt(0).toLocaleUpperCase() + slugCategoria.slice(1)
          : "Produtos"}
      </h5>
      <div className="row">
        {produtos.map((produto) => (
          <div className="col-lg-2 col-md-3 col-sm-4 col-6">
            <Card produto={produto} />
          </div>
        ))}
      </div>
    </>
  );
};
export default CardsPorSlugDaCategoriaPage;
