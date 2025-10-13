import { useState } from "react";
import TabelaDeProdutos from "../components/TabelaDeProdutos";
import useRecuperarProdutosComPaginacao from "../hooks/useRecuperarProdutosComPaginacao";
import type { Produto } from "../interfaces/Produto";
import Paginacao from "../components/Paginacao";
import Pesquisa from "../components/Pesquisa";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../main";
import useRemoverProdutoPorId from "../hooks/useRemoverProdutoPorId";

const ProdutosComPaginacaoPage = () => {
  const [pagina, setPagina] = useState(0);
  const [nome, setNome] = useState("");
  const tamanho: number = 5;

  const {
    data: resultadoPaginado,
    isPending: recuperandoProdutosComPaginacao,
    error: errorRecuperarProdutosComPaginacao,
  } = useRecuperarProdutosComPaginacao({
    pagina: pagina.toString(),
    tamanho: tamanho.toString(),
    nome: nome,
  });

  const {
    mutate: removerProduto,
    // isPending: removendoProduto,
    error: errorRemocaoProduto,
  } = useRemoverProdutoPorId();

  const tratarRemocao = (id: number) => {
    removerProduto(id);
    setPagina(0);
  };

  const tratarPesquisa = (nome: string) => {
    setNome(nome);
    setPagina(0);
  };

  const tratarPaginacao = (pagina: number) => {
    setPagina(pagina);
  };

  if (errorRecuperarProdutosComPaginacao)
    throw errorRecuperarProdutosComPaginacao;
  if (errorRemocaoProduto) throw errorRemocaoProduto;
  if (recuperandoProdutosComPaginacao) return <p>Recuperando produtos...</p>;
  // if (removendoProduto) return <p>Removendo um produto...</p>;

  const produtos: Produto[] = resultadoPaginado.itens;
  const totalDePaginas: number = resultadoPaginado.totalDePaginas;

  return (
    <>
      <h5>Lista de Produtos</h5>
      <hr className="mt-1" />

      <Pesquisa tratarPesquisa={tratarPesquisa} />
      <TabelaDeProdutos produtos={produtos} tratarRemocao={tratarRemocao} />
      <Paginacao
        pagina={pagina}
        totalDePaginas={totalDePaginas}
        tratarPaginacao={tratarPaginacao}
      />
    </>
  );
};
export default ProdutosComPaginacaoPage;
