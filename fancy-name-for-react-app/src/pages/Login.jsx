// src/pages/LoginPage.jsx
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from "axios";


export default function LoginPage() {
  const { setUsername } = useContext(AuthContext);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setUsername(login);

    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        login,
        password,
      });

      // Успешная вход — перенаправим на логин
      setToken(res.data)
      console.log("Успешный вход")
      console.log(res.data)
      navigate("/main");
    } catch (err) {
      setError("Ошибка при регистрации. Возможно, пользователь уже существует." + err);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Войдите</h1>
      <form onSubmit={handleRegister} style={styles.form}>
        <input
          type="text"
          placeholder="Введите логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="text"
          placeholder="Введите пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" style={styles.button}>
          Войти
        </button>
      </form>
      <p style={styles.footer}>© 2025 Все права защищены</p>
    </div>
  );
}

const styles = {
container: {
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#0D1A26',
  padding: '20px',
  textAlign: 'center',
},
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#aaa',
  },
  form: {
    marginTop: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    width: '250px',
  },
  button: {
    padding: '10px',
    fontSize: '16px',
    backgroundColor: '#BD935C',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
  },
  footer: {
    marginTop: '30px',
    fontSize: '14px',
    color: '#aaa',
  },
};
