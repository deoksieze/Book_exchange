import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [login, setLogin] = useState(localStorage.getItem('login') || '');
  const [password, setPassword] = useState(localStorage.getItem('password') || '');
  const [token, setToken] = useState(localStorage.getItem(`token`) || '')
  const [avatar, setAvatar] = useState(localStorage.getItem('avatar') || '/default-avatar.png');
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favorites')) || []);

  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [contacts, setContacts] = useState(localStorage.getItem('contacts') || '');
  const [age, setAge] = useState(localStorage.getItem('age') || '');
  const [role, setRole] = useState(localStorage.getItem('role') || '');
  const [id, setId] = useState(localStorage.getItem('id') || '');


  const isAuthenticated = Boolean(token);

  useEffect(() => {
    localStorage.setItem('username', username);
    localStorage.setItem('avatar', avatar);
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [username, avatar, favorites]);

  return (
    <AuthContext.Provider value={{
    username,
    setUsername,
    avatar,
    setAvatar,
    favorites,
    setFavorites,
    isAuthenticated,
    contacts,
    setContacts,
    age,
    setAge,
    role,
    setRole,
    id,
    setId,
    token,
    setToken,
  }}>
      {children}
    </AuthContext.Provider>
  );
};
