import React, { useEffect, useState } from "react";
import api from "../api/api";

const Reports = () => {
  const [expedientes, setExpedientes] = useState([]);
  const [filter, setFilter] = useState({ desde: "", hasta: "", estado: "" });
  const [showTable, setShowTable] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const res = await api.getExpedientes();
    setExpedientes(res.data);
  };

  const filtered = expedientes.filter(e => {
    if (filter.estado && e.Estado !== filter.estado) return false;
    if (filter.desde && new Date(e.FechaRegistro) < new Date(filter.desde)) return false;
    if (filter.hasta && new Date(e.FechaRegistro) > new Date(filter.hasta)) return false;
    return true;
  });

  const exportCSV = async () => {
    // crear CSV simple
    const rows = [["Id","Codigo","FechaRegistro","Tecnico","Estado","JustificacionRechazo"]];
    filtered.forEach(r => rows.push([r.IdExpediente, r.CodigoExpediente, r.FechaRegistro, r.IdTecnicoRegistro, r.Estado, (r.JustificacionRechazo || "")]));
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
    await api.downloadCSV("report_expedientes.csv", csv);
  };

    return (
    <div className="container">
      <h3>Informes y Estadísticas</h3>
      <div className="card p-2 mb-3">
        <div className="row g-2">
          <div className="col">
            <input
              type="date"
              className="form-control"
              value={filter.desde}
              onChange={e => setFilter(s => ({ ...s, desde: e.target.value }))}
            />
          </div>
          <div className="col">
            <input
              type="date"
              className="form-control"
              value={filter.hasta}
              onChange={e => setFilter(s => ({ ...s, hasta: e.target.value }))}
            />
          </div>
          <div className="col">
            <select
              className="form-select"
              value={filter.estado}
              onChange={e => setFilter(s => ({ ...s, estado: e.target.value }))}
            >
              <option value="">Todos</option>
              <option value="Registrado">Registrado</option>
              <option value="Aprobado">Aprobado</option>
              <option value="Rechazado">Rechazado</option>
            </select>
          </div>
          <div className="col-auto">
            <button className="btn btn-primary" onClick={exportCSV}>
              Exportar CSV
            </button>
          </div>
          <div className="col-auto">
            <button
              className="btn btn-secondary"
              onClick={() => setShowTable(s => !s)}
            >
              {showTable ? "Ocultar tabla" : "Ver tabla"}
            </button>
          </div>
        </div>
      </div>

      <div>
        <p>Total registros: <b>{filtered.length}</b></p>
      </div>

      {showTable && (
        <div className="table-responsive mt-3">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Id</th>
                <th>Código</th>
                <th>Fecha Registro</th>
                <th>Técnico</th>
                <th>Estado</th>
                <th>Justificación</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.IdExpediente}>
                  <td>{e.IdExpediente}</td>
                  <td>{e.CodigoExpediente}</td>
                  <td>{e.FechaRegistro}</td>
                  <td>{e.IdTecnicoRegistro}</td>
                  <td>{e.Estado}</td>
                  <td>{e.JustificacionRechazo || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reports;
