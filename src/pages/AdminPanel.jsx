import { useEffect, useState } from "react";
import { obtenerProductos, addProducto, deleteProducto, updateProducto } from "../services/api";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import { useNavigate } from "react-router-dom";
import "./AdminPanel.css";

export default function AdminPanel() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [editando, setEditando] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    obtenerProductos().then(setProductos);
  }, []);

  const handleAdd = async (producto) => {
    const nuevo = await addProducto(producto);
    setProductos([...productos, nuevo]);
  };

  const handleDelete = async (id) => {
    await deleteProducto(id);
    setProductos(productos.filter(p => p.id !== id));
  };

  const handleEdit = (producto) => {
    setEditando(producto);
  };

  const handleUpdate = async (productoActualizado) => {
    const actualizado = await updateProducto(productoActualizado.id, productoActualizado);
    setProductos(productos.map(p => (p.id === actualizado.id ? actualizado : p)));
    setEditando(null);
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h2>Panel de Administración</h2>
        <button onClick={handleLogout} className="logout-button">Cerrar sesión</button>
      </header>

      <section className="form-section">
        <ProductForm onAdd={handleAdd} onUpdate={handleUpdate} editando={editando} />
      </section>

      <section className="list-section">
        <ProductList productos={productos} onDelete={handleDelete} onEdit={handleEdit} />
      </section>
    </div>
  );
}
