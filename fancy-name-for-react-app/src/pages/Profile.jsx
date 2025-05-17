// src/pages/ProfilePage.jsx
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProfilePage() {
  const {
    username,
    setUsername,
    avatar,
    setAvatar,
  } = useContext(AuthContext);

  const [newUsername, setNewUsername] = useState(username);
  const [newAvatar, setNewAvatar] = useState(avatar);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setUsername(newUsername);
    setAvatar(newAvatar);
  };

  const handleLogout = () => {
    console.log(token)
    setToken('');
    console.log(token)
    setUsername('');
    setAvatar('/default-avatar.png');
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Профиль</h1>
      <div style={styles.profile}>
        <img src={newAvatar} alt="Аватар" style={styles.avatar} />
        <input type="file" accept="public/images/*" onChange={handleAvatarChange} style={styles.fileInput} />
      </div>
      <input
        type="text"
        value={newUsername}
        onChange={(e) => setNewUsername(e.target.value)}
        style={styles.input}
      />
      <div style={styles.buttons}>
        <button onClick={handleSave} style={styles.saveButton}>Сохранить</button>
        <button onClick={handleLogout} style={styles.logoutButton}>Выход</button>
      </div>
    </div>
  );
}

const styles = {
container: {
  padding: '40px 20px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: '#0D1A26',
  minHeight: '100vh',
},
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#BD935C',
  },
  profile: {
    margin: '20px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  avatar: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  fileInput: {
    marginTop: '10px',
  },
  input: {
    margin: '10px 0',
    padding: '10px',
    width: '250px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
  },
  buttons: {
    marginTop: '20px',
    display: 'flex',
    gap: '15px',
  },
  saveButton: {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  logoutButton: {
    padding: '10px 20px',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
  },
};
