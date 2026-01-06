export default function ProductList({ productos, onDelete, onEdit }) {
    return (
      <div className="list-section">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Disponible</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td>{p.descripcion}</td>
                <td>${p.precio}</td>
                <td>{p.disponible ? "Sí" : "No"}</td>
                <td>{p.categoria}</td>
                <td>
                  <button onClick={() => onEdit(p)} className="edit-button">Editar</button>
                  <button onClick={() => onDelete(p.id)} className="delete-button">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  
