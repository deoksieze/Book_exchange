import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function NavBar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-darkTeal text-white flex items-center justify-between px-6 py-3 shadow-md">
      {/* Левая часть */}
      <div className="flex items-center space-x-4">
        <Link to="/" className="text-xl font-bold text-orange-400">BookSwap</Link>
        <Link to="/" className="hover:text-orange-300">Главная страница</Link>
        {isAuthenticated && <Link to="/catalog" className="hover:text-orange-300">Каталог</Link>}
      </div>

      {/* Правая часть */}
      <div className="flex items-center space-x-4">
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="hover:text-orange-300">Войти</Link>
            <Link to="/register" className="hover:text-orange-300">Зарегистрироваться</Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="hover:text-orange-300">
              {user?.name || "Профиль"}
            </Link>
            <button onClick={handleLogout} className="bg-orange-500 px-3 py-1 rounded hover:bg-orange-600">
              Выйти
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
