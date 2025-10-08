import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Style.css';

function Login() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = e.target.user.value;
    const passwd = e.target.passwd.value;

    try {
      const res = await fetch('http://localhost:3001/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, passwd }),
      });

      const data = await res.json();

      if (res.ok) {
        console.log('Login exitoso, navegando a /menu');
        navigate('/menu');
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error al conectarse al servidor');
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="user" placeholder="Usuario" required />
        <input
          type="password"
          name="passwd"
          placeholder="Contraseña"
          required
        />
        <button type="submit">Entrar</button>
      </form>
      <button
        type="button"
        className="register-btn"
        onClick={() => navigate('/registrar')}
      >
        Registrarse
      </button>
    </div>
  );
}

export default Login;
