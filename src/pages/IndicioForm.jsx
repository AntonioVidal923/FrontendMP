import React, { useState } from "react";
import api from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

const IndicioForm = () => {
  const { id } = useParams(); // id expediente
  const navigate = useNavigate();
  const [data, setData] = useState({ NombreObjeto: "", Descripcion: "", Color: "", Tamano: "", Peso: "", Ubicacion: "", IdTecnicoRegistro: 1 });

  const submit = async (e) => {
    e.preventDefault();
    const payload = { ...data, IdExpediente: Number(id), Peso: parseFloat(data.Peso || 0) };
    await api.createIndicio(payload);
    navigate(`/expedientes/${id}`);
  };

  return (
    <div className="container">
      <h4>Agregar indicio al expediente #{id}</h4>
      <form onSubmit={submit} style={{ maxWidth: 700 }}>
        <input className="form-control mb-2" placeholder="Nombre objeto" value={data.NombreObjeto} onChange={e => setData({...data, NombreObjeto: e.target.value})} required />
        <textarea className="form-control mb-2" placeholder="Descripción" value={data.Descripcion} onChange={e => setData({...data, Descripcion: e.target.value})}></textarea>
        <input className="form-control mb-2" placeholder="Color" value={data.Color} onChange={e => setData({...data, Color: e.target.value})} />
        <input className="form-control mb-2" placeholder="Tamaño" value={data.Tamano} onChange={e => setData({...data, Tamano: e.target.value})} />
        <input className="form-control mb-2" placeholder="Peso" value={data.Peso} onChange={e => setData({...data, Peso: e.target.value})} />
        <input className="form-control mb-2" placeholder="Ubicación" value={data.Ubicacion} onChange={e => setData({...data, Ubicacion: e.target.value})} />
        <button className="btn btn-primary">Guardar indicio</button>
      </form>
    </div>
  );
};

export default IndicioForm;
