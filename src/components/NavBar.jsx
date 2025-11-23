import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";

const NavBar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">DICRI - Evidencias</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            {user && <>
              <li className="nav-item"><Link to="/expedientes" className="nav-link">Expedientes</Link></li>
              <li className="nav-item"><Link to="/reports" className="nav-link">Informes</Link></li>
            </>}
          </ul>
          <ul className="navbar-nav">
            {user
              ? <>
                  <li className="nav-item nav-link">Hola, {user.Nombre} ({user.Rol})</li>
                  <li className="nav-item"><button className="btn btn-sm btn-outline-danger" onClick={logout}>Cerrar sesión</button></li>
                </>
              : <li className="nav-item"><Link to="/login" className="nav-link">Iniciar sesión</Link></li>
            }
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
