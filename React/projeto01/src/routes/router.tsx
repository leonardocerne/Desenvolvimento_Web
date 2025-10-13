import { createBrowserRouter } from "react-router-dom";
import CadastrarProdutoPage from "../pages/CadastrarProdutoPage";
import CarrinhoPage from "../pages/CarrinhoPage";
import ErrorPage from "../pages/ErrorPage";
import FavoritosPage from "../pages/FavoritosPage";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import ProdutoPage from "../pages/ProdutoPage";
import ProdutosComPaginacaoPage from "../pages/ProdutosComPaginacaoPage";
import Layout from "./Layout";
import CardsPorSlugDaCategoriaPage from "../pages/CardsPorSlugCategoriaPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "",
        element: <HomePage />,
        children: [
          { path: ":slugCategoria?", element: <CardsPorSlugDaCategoriaPage /> },
        ],
      },
      { path: "carrinho", element: <CarrinhoPage /> },
      { path: "favoritos", element: <FavoritosPage /> },
      { path: "listar-produtos", element: <ProdutosComPaginacaoPage /> },
      { path: "cadastrar-produto", element: <CadastrarProdutoPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "produtos/:id", element: <ProdutoPage /> },
    ],
  },
]);
export default router;
