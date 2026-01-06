export default function ProductItem({ producto, onDelete, onEdit }) {
    return (
      <li>
        <strong>{producto.nombre}</strong> - ${producto.precio} - {producto.disponible ? "Disponible" : "Agotado"}
        <button onClick={() => onEdit(producto)}>Editar</button>
        <button onClick={() => onDelete(producto.id)}>Eliminar</button>
      </li>
    );
  }
  