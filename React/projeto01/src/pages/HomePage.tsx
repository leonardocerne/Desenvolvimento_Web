import { NavLink, Outlet } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="row">
      <div className="col-lg-2">
        <h5>Categorias</h5>
        <nav className="nav nav-pills d-flex flex-column">
          <NavLink className="nav-link" to="/">
            Todos
          </NavLink>
          <NavLink className="nav-link" to="/frutas">
            Frutas
          </NavLink>
          <NavLink className="nav-link" to="/legumes">
            Legumes
          </NavLink>
          <NavLink className="nav-link" to="/verduras">
            Verduras
          </NavLink>
        </nav>
      </div>
      <div className="col-lg-10">
        <Outlet />
      </div>
    </div>
  );
};
export default HomePage;
