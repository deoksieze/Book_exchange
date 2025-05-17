import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [login, setLogin] = useState(localStorage.getItem('login') || '');
  const [password, setPassword] = useState(localStorage.getItem('password') || '');
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [token, setToken] = useState(localStorage.getItem(`token`) || '')
  const [avatar, setAvatar] = useState(localStorage.getItem('avatar') || '/default-avatar.png');
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favorites')) || []);

  const isAuthenticated = Boolean(username);

  useEffect(() => {
    localStorage.setItem('username', username);
    localStorage.setItem('avatar', avatar);
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [username, avatar, favorites]);

  return (
    <AuthContext.Provider value={{ username, setUsername, avatar, setAvatar, favorites, setFavorites, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
