// src/pages/LandingPage.jsx
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate('/register');
  };

  const handleLoginClick = () => {
    navigate('/login')
  };

  return (
    <div style={styles.container}>
      <h1 h1 style={styles.title}>Добро пожаловать!</h1>
            <div style={styles.buttonGroup}>
        <button style={styles.button} onClick={handleRegisterClick}>
          Зарегистрироваться
        </button>

        <button style={styles.button} onClick={handleLoginClick}>
          Войти
        </button>
      </div>
    </div>
  );
};

export default LandingPage;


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
  form: {
    marginTop: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
    buttonGroup: {
    display: 'flex',
    gap: '20px', // пространство между кнопками
  },
    title: {
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#aaa',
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
    color: '#0C2A24',
  },
};
