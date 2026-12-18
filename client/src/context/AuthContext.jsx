import { createContext, useContext, useEffect, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('pennywise_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem('pennywise_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await authAPI.getProfile();
        setUser(res.data);
        localStorage.setItem('pennywise_user', JSON.stringify(res.data));
      } catch {
        localStorage.removeItem('pennywise_token');
        localStorage.removeItem('pennywise_user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    verifySession();
  }, []);

  const login = async (credentials) => {
    const res = await authAPI.login(credentials);
    const { token, ...userData } = res.data;
    localStorage.setItem('pennywise_token', token);
    localStorage.setItem('pennywise_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const register = async (payload) => {
    const res = await authAPI.register(payload);
    const { token, ...userData } = res.data;
    localStorage.setItem('pennywise_token', token);
    localStorage.setItem('pennywise_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const updateUser = async (payload) => {
    const res = await authAPI.updateProfile(payload);
    localStorage.setItem('pennywise_user', JSON.stringify(res.data));
    setUser(res.data);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('pennywise_token');
    localStorage.removeItem('pennywise_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
