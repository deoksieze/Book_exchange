// import { useMemo } from "react";
// import { jwtDecode as decode } from "jwt-decode";

// export function useAuth() {
//   const token = localStorage.getItem("token");

//   const user = useMemo(() => {
//     if (!token) return null;
//     try {
//       return decode(token);
//     } catch {
//       return null;
//     }
//   }, [token]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     window.location.href = "/login";
//   };

//   return {
//     user,
//     isAuthenticated: !!user,
//     logout,
//   };
// }
import { useState, useEffect } from "react";
import axios from "axios";
// import { useNavigate } from "react-router-dom";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("token")); // Делаем токен реактивным
  // const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:8080/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch((error) => {
        console.error("Ошибка проверки токена:", error);
        localStorage.removeItem("token"); // Чистим невалидный токен
        setToken(null); // Обновляем реактивное состояние
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]); // Зависимость от token

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null); // Обновляем состояние
    setUser(null);
    window.location.href = "/login";

  };

  return {
    user,
    isAuthenticated: !!user,
    isLoading: loading,
    logout,
  };
}
