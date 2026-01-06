// src/pages/LoginPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './LoginPages.css'

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Aquí puedes agregar tu lógica de validación de usuario
    if (email === "admin@gmail" && password === "1234") {
      // Guardar el token al iniciar sesión
      localStorage.setItem("token", "usuarioAdmin");

      // Redirigir a /admin
      navigate("/admin");
    } else {
      alert("Credenciales incorrectas");
    }
  };


  const handleGoHome = () => {
    navigate("/");
  };

   
  

    return (
        <div className="login-container">
            {/* Header con logo y enlace al home */}
            <header className="Header">
                <img
                    src="/logo.png"
                    alt="Logo"
                    className="header-logo"
                    onClick={handleGoHome}
                />
                <nav>
                    <button onClick={handleGoHome} className="home-button">
                        Volver al inicio
                    </button>
                </nav>
            </header>

            <h1 className="login-title">Iniciar Sesión</h1>
            <form onSubmit={handleLogin} className="login-form">
                <div className="input-group">
                    <label htmlFor="email">Correo electrónico</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Ingresa tu correo electrónico"
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Contraseña</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Ingresa tu contraseña"
                        required
                    />
                </div>
                <button type="submit" className="login-button">
                    Iniciar Sesión
                </button>
            </form>
        </div>
    );
}
