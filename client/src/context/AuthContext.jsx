import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("nk_token"));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("nk_user") || "null"));

  const login = (token, user) => {
    localStorage.setItem("nk_token", token);
    localStorage.setItem("nk_user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("nk_token");
    localStorage.removeItem("nk_user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);