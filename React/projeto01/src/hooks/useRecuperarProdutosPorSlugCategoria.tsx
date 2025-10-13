import { useQuery } from "@tanstack/react-query";
import type { Produto } from "../interfaces/Produto";

const recuperarProdutosPorSlugCategoria = async (
  slugCategoria?: string
): Promise<Produto[]> => {
  const response = await fetch(
    "http://localhost:8080/produtos" +
      (slugCategoria ? "/categoria/" + slugCategoria : "")
  );
  if (!response.ok) {
    throw new Error(
      "Ocorreu um erro ao recuperar o produto com slugCategoria = " +
        slugCategoria +
        ". Status code: " +
        response.status
    );
  }
  return await response.json();
};

const useRecuperarProdutosPorSlugCategoria = (slugCategoria?: string) => {
  return useQuery({
    queryKey: slugCategoria ? ["produtos", slugCategoria] : ["produtos"],
    queryFn: () => recuperarProdutosPorSlugCategoria(slugCategoria),
    staleTime: 5_000,
  });
};
export default useRecuperarProdutosPorSlugCategoria;
