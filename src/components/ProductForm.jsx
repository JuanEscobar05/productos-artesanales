import { useEffect, useState } from "react";

import './ProductoForm.css'

export default function ProductForm({ onAdd, onUpdate, editando }) {
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    categoria: "",
    disponible: true,
  });

  useEffect(() => {
    if (editando) {
      setFormData({
        nombre: editando.nombre || "",
        descripcion: editando.descripcion || "",
        precio: editando.precio || "",
        categoria: editando.categoria || "",
        disponible: Boolean(editando.disponible),
      });
    }
  }, [editando]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productoFinal = {
      ...formData,
      precio: parseFloat(formData.precio),
      disponible: Boolean(formData.disponible),
    };

    if (editando) {
      onUpdate({ ...editando, ...productoFinal });
    } else {
      onAdd(productoFinal);
    }

    setFormData({
      nombre: "",
      descripcion: "",
      precio: "",
      categoria: "",
      disponible: true,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h3 className="form-title">{editando ? "Editar Producto" : "Agregar Producto"}</h3>

      <label className="form-label">
        Nombre:
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required className="form-input" />
      </label>

      <label className="form-label">
        Descripción:
        <input type="text" name="descripcion" value={formData.descripcion} onChange={handleChange} required className="form-input" />
      </label>

      <label className="form-label">
        Precio:
        <input type="number" name="precio" value={formData.precio} onChange={handleChange} required className="form-input" />
      </label>

      <label className="form-label">
        Categoría:
        <input type="text" name="categoria" value={formData.categoria} onChange={handleChange} required className="form-input" />
      </label>

      <label className="form-checkbox">
        <input
          type="checkbox"
          checked={formData.disponible}
          onChange={(e) =>
            setFormData({ ...formData, disponible: e.target.checked })
          }
        />
        Disponible
      </label>

      <button type="submit" className="form-button">
        {editando ? "Actualizar" : "Agregar"}
      </button>
    </form>
  );
}

