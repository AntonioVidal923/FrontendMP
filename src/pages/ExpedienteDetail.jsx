import React, { useEffect, useState, useContext } from "react";
import api from "../api/api";
import { useParams, Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";

const ExpedienteDetail = () => {
  const { id } = useParams();
  const [expediente, setExpediente] = useState(null);
  const [indicios, setIndicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, hasRole } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => { fetchData(); }, [id]);

  const fetchData = async () => {
    setLoading(true);
    const r1 = await api.getExpedienteById(id);
    const r2 = await api.getIndiciosByExpediente(id);
    setExpediente(r1.data);
    setIndicios(r2.data);
    setLoading(false);
  };

  const onApprove = async () => {
    if (!window.confirm("Aprobar expediente?")) return;

    // actualizar estado y registrar historial
    await api.updateExpedienteEstado({ IdExpediente: Number(id), Estado: "Aprobado", JustificacionRechazo: null });
    await api.createHistorial({ IdExpediente: Number(id), EstadoAnterior: expediente.Estado, EstadoNuevo: "Aprobado", IdUsuario: user.IdUsuario, Comentario: "Aprobado por coordinador" });
    fetchData();
  };

  const onReject = async () => {
    const motivo = window.prompt("Ingrese justificación del rechazo:");

    if (!motivo) return alert("Justificación requerida.");
    await api.updateExpedienteEstado({ IdExpediente: Number(id), Estado: "Rechazado", JustificacionRechazo: motivo });
    await api.createHistorial({ IdExpediente: Number(id), EstadoAnterior: expediente.Estado, EstadoNuevo: "Rechazado", IdUsuario: user.IdUsuario, Comentario: motivo });
    fetchData();
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h3>Expediente #{id}</h3>
        <div>
          <Link to="/expedientes" className="btn btn-secondary me-2">Volver</Link>
          {hasRole(["Coordinador"]) && expediente?.Estado !== "Aprobado" && <>
            <button className="btn btn-success me-2" onClick={onApprove}>Aprobar</button>
            <button className="btn btn-warning" onClick={onReject}>Rechazar</button>
          </>}
        </div>
      </div>

      {loading ? <p>Cargando...</p> : (
        <>
          <div className="card mb-3 p-3">
            <p><b>Código:</b> {expediente.CodigoExpediente}</p>
            <p><b>Fecha registro:</b> {new Date(expediente.FechaRegistro).toLocaleString()}</p>
            <p><b>Técnico:</b> {expediente.IdTecnicoRegistro}</p>
            <p><b>Estado:</b> {expediente.Estado}</p>
            {expediente.JustificacionRechazo && <p className="text-danger"><b>Justificación rechazo:</b> {expediente.JustificacionRechazo}</p>}
          </div>

          <div className="mb-3">
            <h5>Indicios</h5>
            <Link to={`/expedientes/${id}/indicios/nuevo`} className="btn btn-sm btn-success mb-2">Agregar indicio</Link>
            <table className="table">
              <thead><tr><th>#</th><th>Objeto</th><th>Desc</th><th>Color</th><th>Tamaño</th><th>Peso</th><th>Ubicación</th></tr></thead>
              <tbody>
                {indicios.map(i => (
                  <tr key={i.IdIndicio}>
                    <td>{i.IdIndicio}</td>
                    <td>{i.NombreObjeto}</td>
                    <td>{i.Descripcion}</td>
                    <td>{i.Color}</td>
                    <td>{i.Tamano}</td>
                    <td>{i.Peso}</td>
                    <td>{i.Ubicacion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ExpedienteDetail;
