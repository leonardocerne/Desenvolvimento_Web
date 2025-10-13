import { useParams } from "react-router-dom";

const CardsPorSlugCategoria = () => {
  const { slugCategoria } = useParams();

  if (!slugCategoria) {
    return <h5>Todos os produtos</h5>; // ou <HomePage /> se quiser
  }
  return (
    <>
      <h5>
        {slugCategoria
          ? slugCategoria.charAt(0).toUpperCase() + slugCategoria.slice(1)
          : "Produtos"}
      </h5>
    </>
  );
};

export default CardsPorSlugCategoria;
