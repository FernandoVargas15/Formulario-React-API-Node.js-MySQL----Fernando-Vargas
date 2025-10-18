import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/productos.css";

function FormularioProducto() {
  const [formData, setFormData] = useState({ nombre: "", precio: "", categoria: "" });
  const [editId, setEditId] = useState(null); 
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [recientes, setRecientes] = useState([]);

  const cargarRecientes = async () => {
    try {
      const { data } = await api.get("/productos", { params: { limit: 8 } });
      if (data.ok) setRecientes(data.items);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    cargarRecientes();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const resetForm = () => {
    setFormData({ nombre: "", precio: "", categoria: "" });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");
    setCargando(true);

    try {
      const payload = {
        ...formData,
        precio: formData.precio === "" ? "" : Number(formData.precio),
      };

      let res;
      if (editId) {
        // EDITAR
        res = await api.put(`/productos/${editId}`, payload);
        if (res.data.ok) setMensaje("Producto actualizado");
      } else {
        // CREAR
        res = await api.post("/productos", payload);
        if (res.data.ok) setMensaje("Producto agregado correctamente");
      }

      await cargarRecientes();
      resetForm();
    } catch (err) {
      console.error(err);
      setError(err.mensaje || "❌ Operación fallida");
    } finally {
      setCargando(false);
    }
  };

  // preparar edicion
  const handleEditClick = (p) => {
    setFormData({
      nombre: p.nombre,
      precio: String(p.precio),
      categoria: p.categoria,
    });
    setEditId(p.id);
    setMensaje("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // eliminar
  const handleDeleteClick = async (id) => {
    const ok = window.confirm("¿Eliminar este producto?");
    if (!ok) return;

    setMensaje("");
    setError("");
    setCargando(true);

    try {
      const res = await api.delete(`/productos/${id}`);
      if (res.data.ok) setMensaje("🗑️ Producto eliminado");
      await cargarRecientes();
      if (editId === id) resetForm();
    } catch (err) {
      console.error(err);
      setError(err.mensaje || "❌ No se pudo eliminar");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container">
      {/* Card del formulario */}
      <section className="card">
        <h2 className="section__title">
          {editId ? "Editar Producto" : "Agregar Producto"}
        </h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field">
            <label className="label">Nombre</label>
            <input
              className="input"
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej. Teclado mecánico"
              required
            />
          </div>

          <div className="field">
            <label className="label">Precio</label>
            <input
              className="input"
              type="number"
              step="0.01"
              min="0"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              placeholder="0.00"
              required
            />
          </div>

          <div className="field">
            <label className="label">Categoría</label>
            <input
              className="input"
              type="text"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              placeholder="Ej. Periféricos"
              required
            />
          </div>

          <div className="actions">
            <button className="btn" type="submit" disabled={cargando}>
              {cargando ? "Guardando..." : editId ? "Actualizar" : "Guardar"}
            </button>
            {editId && (
              <button
                className="btn btn-secondary"
                type="button"
                onClick={resetForm}
                disabled={cargando}
                style={{ marginLeft: 8 }}
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>

        {mensaje && <div className="feedback ok">{mensaje}</div>}
        {error && <div className="feedback err">{error}</div>}
      </section>

      {/* Card de lista */}
      <section className="card">
        <div className="list__header">
          <h3 className="section__title">Últimos agregados</h3>
          <span className="badge">{recientes.length} elementos</span>
        </div>

        <div className="table__wrap">
          <table className="list">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Creado</th>
                <th style={{ width: 140 }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {recientes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty">
                    Sin datos aún.
                  </td>
                </tr>
              ) : (
                recientes.map((p, i) => (
                  <tr key={p.id}>
                    <td>{i + 1}</td>
                    <td className="cell-strong">{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td>${Number(p.precio).toFixed(2)}</td>
                    <td>{new Date(p.creado_en).toLocaleString()}</td>
                    <td>
                      <button className="btn small" onClick={() => handleEditClick(p)}>
                        Editar
                      </button>
                      <button
                        className="btn small danger"
                        onClick={() => handleDeleteClick(p.id)}
                        style={{ marginLeft: 8 }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default FormularioProducto;
