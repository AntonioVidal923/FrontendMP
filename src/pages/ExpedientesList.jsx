import React, { useEffect, useState, useContext } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";


const ExpedientesList = () => {
  const [expedientes, setExpedientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const [filter, setFilter] = useState({ estado: "", fechaDesde: "", fechaHasta: "" });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const res = await api.getExpedientes();
    setExpedientes(res.data);
    setLoading(false);
  };

  const remove = async (id) => {
    if (!window.confirm("Eliminar expediente?")) return;
    await api.deleteExpediente(id);
    fetchAll();
  };

  // filtrado simple en frontend
  const filtered = expedientes.filter(e => {
    if (filter.estado && e.Estado !== filter.estado) return false;
    if (filter.fechaDesde && new Date(e.FechaRegistro) < new Date(filter.fechaDesde)) return false;
    if (filter.fechaHasta && new Date(e.FechaRegistro) > new Date(filter.fechaHasta)) return false;
    return true;
  });

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Expedientes</h3>
        <Link to="/expedientes/nuevo" className="btn btn-success">Nuevo expediente</Link>
      </div>

      <div className="card p-2 mb-3">
        <div className="row g-2">
          <div className="col">
            <select className="form-select" value={filter.estado} onChange={e => setFilter(s => ({...s, estado: e.target.value}))}>
              <option value="">Todos los estados</option>
              <option value="Registrado">Registrado</option>
              <option value="EnRevision">EnRevision</option>
              <option value="Aprobado">Aprobado</option>
              <option value="Rechazado">Rechazado</option>
            </select>
          </div>
          <div className="col"><input type="date" className="form-control" value={filter.fechaDesde} onChange={e => setFilter(s => ({...s, fechaDesde: e.target.value}))} /></div>
          <div className="col"><input type="date" className="form-control" value={filter.fechaHasta} onChange={e => setFilter(s => ({...s, fechaHasta: e.target.value}))} /></div>
        </div>
      </div>

      {loading ? <p>Cargando...</p> : (
        <table className="table table-striped">
          <thead><tr><th>#</th><th>Código</th><th>Fecha</th><th>Técnico</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            {filtered.map(e => (
              <tr key={e.IdExpediente}>
                <td>{e.IdExpediente}</td>
                <td>{e.CodigoExpediente}</td>
                <td>{new Date(e.FechaRegistro).toLocaleString()}</td>
                <td>{e.IdTecnicoRegistro}</td>
                <td>{e.Estado}</td>
                <td>
                  <Link className="btn btn-sm btn-primary me-1" to={`/expedientes/${e.IdExpediente}`}>Ver</Link>
                  {(user.Rol === "Administrador" || user.Rol === "Tecnico") && <button className="btn btn-sm btn-danger" onClick={() => remove(e.IdExpediente)}>Eliminar</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExpedientesList;
