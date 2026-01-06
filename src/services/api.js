const API_URL = "http://localhost:3000/productos";

export async function obtenerProductos() {
  const res = await fetch(API_URL);
  return res.json();
}

export const addProducto = async (producto) => {
    try {
      const response = await fetch("http://localhost:3000/productos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      });
      return await response.json();
    } catch (error) {
      console.error("Error al agregar producto", error);
    }
  };

export async function deleteProducto(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
}

export const updateProducto = async (id, producto) => {
    try {
      const response = await fetch(`http://localhost:3000/productos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto),
      });
      return await response.json();
    } catch (error) {
      console.error("Error al actualizar producto", error);
    }
  };
  