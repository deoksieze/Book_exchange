import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Header from './components/Header';
import LandingPage from './pages/Landing';
import ProfilePage from './pages/Profile';
import Main from './pages/Main';
import RegisterPage from './pages/Register'; 
import LoginPage from './pages/Login';
import UserBooksPage from './pages/UserBooksPage';
import MyTrades from './pages/MyTrades';
import AdminPage from './pages/Admin';


function AppRoutes() {
  const { isAuthenticated } = React.useContext(AuthContext);

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/main" element={<Main />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" />} />
        
      </Routes>
    );
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/profile" />} />
        <Route path="/main" element={<Main />} />
        <Route path="/profile" element={<ProfilePage />} />       
        <Route path="*" element={<Navigate to="/profile" />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/userBookPage" element={<UserBooksPage />} />
        <Route path="/myTrades" element={<MyTrades />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
