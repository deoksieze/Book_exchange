import { useMemo } from "react";
import jwtDecode from "jwt-decode";

export function useAuth() {
  const token = localStorage.getItem("token");

  const user = useMemo(() => {
    if (!token) return null;
    try {
      return jwtDecode(token);
    } catch (e) {
      console.warn("Невалидный токен");
      return null;
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return {
    user,
    isAuthenticated: !!user,
    logout,
  };
}
