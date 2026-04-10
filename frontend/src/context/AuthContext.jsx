import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Para asegurar que sieeeempre vean la pantalla de inicio de sesión al correr la app:
    // comentamos la restauración automática.
    /*
    const token = localStorage.getItem('access_token');
    const userId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');
    if (token && userId) {
      setUser({ token, userId, username });
    }
    */
    setLoading(false);
  }, []);

  const login = (data) => {
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('userId', data.userId);
    localStorage.setItem('username', data.username);
    setUser({ token: data.access_token, userId: data.userId, username: data.username });
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
