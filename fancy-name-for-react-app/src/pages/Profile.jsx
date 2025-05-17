// src/pages/ProfilePage.jsx
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';


export default function ProfilePage() {
  const {
    username,
    setUsername,
    avatar,
    setAvatar,
    contacts,
    setContacts,
    age,
    setAge,
    role,
    id, 
    token,
    setToken
  } = useContext(AuthContext);

  const [newUsername, setNewUsername] = useState(username);
  const [newAvatar, setNewAvatar] = useState(avatar);
  // const token = localStorage.getItem('token');

  const [newContacts, setNewContacts]  = useState(contacts);
  const [newAge, setNewAge] = useState(age);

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

  const handleSave = async () => {
    try {
    setUsername(newUsername);
    setContacts(newContacts);
    setAge(newAge);
    setAvatar(newAvatar);
    console.log("ID пользователя:", id);


    const resp = await axios.put(`http://localhost:8080/users/${id}`, {
        name: newUsername,
        contacts: newContacts,
        age: newAge,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });

      alert("Данные успешно обновлены!");
      console.log(resp.data)

    } catch (error) {
      console.error("Ошибка при сохранении:", error);
      alert("Ошибка при сохранении данных.");

    }
  };

  const handleLogout = () => {
    console.log(token)
    setToken('');
    console.log(token)
    localStorage.clear();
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
            <input
        type="text"
        placeholder="Контакты"
        value={newContacts}
        onChange={(e) => setNewContacts(e.target.value)}
        style={styles.input}
      />
      <input
        type="number"
        placeholder="Возраст"
        value={newAge}
        onChange={(e) => setNewAge(e.target.value)}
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
    backgroundColor: '#0C2A24',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  logoutButton: {
    padding: '10px 20px',
    backgroundColor: '#300012',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
  },
};
