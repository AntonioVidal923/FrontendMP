import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { AuthContext } from "../auth/AuthProvider";

const ExpedienteCreate = () => {
  const [codigo, setCodigo] = useState("");
  const [tecnico, setTecnico] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!codigo || !tecnico) return alert("Completa todos los campos.");

    setLoading(true);
    try {
      const response = await api.createExpediente({
  CodigoExpediente: codigo,
  IdTecnicoRegistro: Number(tecnico)
});

      const nuevoId = response.data.id; // asumimos que devuelve el ID
      console.log("BODY RECIBIDO:", nuevoId);
      navigate(`/expedientes/${nuevoId}`); // redirige al detalle
    } catch (err) {
      console.error(err);
      alert("Error al crear el expediente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h3>Nuevo Expediente</h3>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Código</label>
          <input
            type="text"
            className="form-control"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Técnico</label>
          <input
            type="text"
            className="form-control"
            value={tecnico}
            onChange={(e) => setTecnico(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Creando..." : "Crear Expediente"}
        </button>
      </form>
    </div>
  );
};

export default ExpedienteCreate;
