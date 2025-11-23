import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";

const Login = () => {
  const [usuario, setUsuario] = useState("");
  const [passwordHash, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
     console.log("Usuario:", usuario, "PasswordHash:", passwordHash);
    try {
       console.log("Llamando a login...");
      await login(usuario, passwordHash);
      console.log("Login exitoso");
      navigate("/");
    } catch (error) {
      console.log("Error en login:", error);
      setErr(error?.response?.data?.message || "Credenciales inválidas");
    }
  };

  return (
    <div className="container">
      <h3>Iniciar sesión</h3>
      <form onSubmit={submit} style={{ maxWidth: 420 }}>
        {err && <div className="alert alert-danger">{err}</div>}
        <div className="mb-2">
          <label>Usuario</label>
          <input className="form-control" value={usuario} onChange={e => setUsuario(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Contraseña</label>
          <input type="password" className="form-control" value={passwordHash} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className="btn btn-primary">Entrar</button>
      </form>
    </div>
  );
};

export default Login;
