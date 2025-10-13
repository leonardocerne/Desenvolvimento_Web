import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Produto } from "../interfaces/Produto";
import type { ResultadoPaginado } from "../interfaces/ResultadoPaginado";

// const pessoa = {nome: "João Paulo", endereco: "Rua X n. 10"};
// const empregado = {...pessoa, salario: 5000};  // spread

const recuperarProdutosComPaginacao = async (
  queryString: QueryString
): Promise<ResultadoPaginado<Produto>> => {
  const response = await fetch(
    "http://localhost:8080/produtos/paginacao?" +
      new URLSearchParams({ ...queryString })
  );
  if (!response.ok) {
    throw new Error(
      "Ocorreu um erro ao recuperar produtos com paginação. Status code: " +
        response.status
    );
  }
  return await response.json();
};

interface QueryString {
  pagina: string;
  tamanho: string;
  nome: string;
}
const useRecuperarProdutosComPaginacao = (queryString: QueryString) => {
  return useQuery({
    queryKey: ["produtos", "paginacao", queryString],
    queryFn: () => recuperarProdutosComPaginacao(queryString),
    placeholderData: keepPreviousData,
  });
};
export default useRecuperarProdutosComPaginacao;
