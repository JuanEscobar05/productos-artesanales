import { useEffect, useState } from 'react'
import { obtenerProductos } from '../services/api'
import './HomePages.css'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const [productos, setProductos] = useState([])

  useEffect(() => {
    obtenerProductos().then(setProductos)
  }, [])

  const productosPorCategoria = productos.reduce((acc, producto) => {
    if (!acc[producto.categoria]) acc[producto.categoria] = []
    acc[producto.categoria].push(producto)
    return acc
  }, {})

  return (
        <div className='contenedor-home'>
            <header className="header">
                <div className="logo">
                    <img src="/logo.png" alt="Logo" />
                    <span>Alimentos Artesanales</span>
                </div>
                <Link to="/login" className="login-link">Iniciar sesión</Link>
            </header>

            <div className="home-container">
                <h1 className="titulo-principal">Tienda de Alimentos Artesanales</h1>
                {Object.entries(productosPorCategoria).map(([categoria, items]) => (
                    <div key={categoria} className="categoria-box">
                        <h2 className="categoria-titulo">{categoria}</h2>
                        <div className="productos-grid">
                            {items.map(p => (
                                <div
                                    key={p.id}
                                    className={`producto-card ${p.disponible ? '' : 'agotado'}`}
                                >
                                    <h3>{p.nombre}</h3>
                                    <p>{p.descripcion}</p>
                                    <p><strong>${p.precio}</strong></p>
                                    <p>{p.disponible ? 'Disponible' : 'Agotado'}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HomePage