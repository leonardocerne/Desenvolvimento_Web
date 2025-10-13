import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../main";

const removerProdutoPorId = async (id: number) => {
  const response = await fetch("http://localhost:8080/produtos/" + id, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(
      "Ocorreu um erro ao remover o produto com id = " +
        id +
        ". Status code: " +
        response.status
    );
  }
  // sem: return await response.json() pois o back-end retorna void.
};

const useRemoverProdutoPorId = () => {
  return useMutation({
    mutationFn: (id: number) => removerProdutoPorId(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["produtos"],
      });
    },
  });
};
export default useRemoverProdutoPorId;
