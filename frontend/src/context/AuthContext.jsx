import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [owner, setOwner] = useState(() => {
    const savedOwner = localStorage.getItem('owner');
    return savedOwner ? JSON.parse(savedOwner) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await api.get('/owner/profile');
          if (res.success && res.data) {
            setOwner(res.data);
            localStorage.setItem('owner', JSON.stringify(res.data));
          }
        } catch (err) {
          console.error('Failed to fetch fresh owner profile:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = (authToken, ownerData) => {
    setToken(authToken);
    setOwner(ownerData);
    localStorage.setItem('token', authToken);
    localStorage.setItem('owner', JSON.stringify(ownerData));
  };

  const logout = () => {
    setToken(null);
    setOwner(null);
    localStorage.removeItem('token');
    localStorage.removeItem('owner');
  };

  const updateOwner = (updatedOwnerData) => {
    setOwner(updatedOwnerData);
    localStorage.setItem('owner', JSON.stringify(updatedOwnerData));
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        owner,
        isAuthenticated: !!token && !!owner,
        loading,
        login,
        logout,
        updateOwner,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
