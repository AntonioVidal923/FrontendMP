import React, { createContext, useState, useEffect } from "react";
import api from "../api/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  });

  useEffect(() => {
    // si quieres validar token al iniciar, puedes llamar un endpoint /auth/validate
  }, []);

 const login = async (Usuario, Password) => {
  const res = await api.login(Usuario, Password);
  // API devuelve res.data.usuario
  const { token, usuario } = res.data;

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(usuario));
  setUser(usuario);

  return usuario;
};


  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const hasRole = (roles) => {
    if (!user) return false;
    if (!Array.isArray(roles)) roles = [roles];
    return roles.includes(user.Rol);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
};
