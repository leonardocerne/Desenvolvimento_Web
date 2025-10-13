import dayjs from "dayjs";
import type { Produto } from "../interfaces/Produto";
import { Link } from "react-router-dom";

interface Props {
  produtos: Produto[];
  tratarRemocao: (id: number) => void;
}

const TabelaDeProdutos = ({ produtos, tratarRemocao }: Props) => {
  // console.log(produtos);
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped table-hover table-sm">
        <thead>
          <tr>
            <th className="text-center align-middle">Id</th>
            <th className="text-center align-middle">Imagem</th>
            <th className="text-center align-middle">Categoria</th>
            <th className="text-center align-middle">Nome</th>
            <th className="text-center align-middle">Data de Cadastro</th>
            <th className="text-center align-middle">Quantidade</th>
            <th className="text-center align-middle">Preço</th>
            <th className="text-center align-middle">Ação</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td width="8%" className="text-center align-middle">
                {produto.id}
              </td>
              <td width="13%" className="text-center align-middle">
                <img src={produto.imagem} width="50px" alt="produto" />
              </td>
              <td width="13%" className="text-center align-middle">
                {produto.categoria.nome}
              </td>
              <td width="17%" className="align-middle ps-3">
                <Link
                  className="fw-bold"
                  style={{ textDecoration: "none", color: "#46860bfa" }}
                  to={"/produtos/" + produto.id}
                >
                  {produto.nome}
                </Link>
              </td>
              <td width="13%" className="text-center align-middle">
                {dayjs(produto.dataCadastro).format("DD/MM/YYYY")}
              </td>
              <td width="13%" className="text-center align-middle">
                {produto.qtdEstoque.toLocaleString("pt-BR", {
                  useGrouping: true,
                })}
              </td>
              <td width="10%" className="text-end align-middle pe-3">
                {produto.preco.toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                  useGrouping: true,
                })}
              </td>
              <td width="13%" className="text-center align-middle">
                <button
                  onClick={() => tratarRemocao(produto.id)}
                  type="button"
                  className="btn btn-sm btn-danger"
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={4}></td>
            <td className="text-center align-middle fw-bold">Total...</td>
            <td colSpan={2} className="text-center align-middle fw-bold">
              R${" "}
              {produtos
                .reduce(
                  (total, produto) =>
                    total + produto.qtdEstoque * produto.preco,
                  0
                )
                .toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                  useGrouping: true,
                })}
            </td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
export default TabelaDeProdutos;
