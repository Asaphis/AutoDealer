import { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      fetchFavorites();
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/users/login', { email, password });
      const { token, user } = response.data.data;

      localStorage.setItem('userToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      await fetchFavorites();

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/users/register', userData);
      const { token, user } = response.data.data;

      localStorage.setItem('userToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      setFavorites([]);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('user');
    setUser(null);
    setFavorites([]);
  };

  const fetchFavorites = async () => {
    try {
      const token = localStorage.getItem('userToken');
      if (!token) return;

      const response = await api.get('/users/favorites');
      const favIds = response.data.data.favorites.map(v => v.id);
      setFavorites(favIds);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    }
  };

  const addToFavorites = async (vehicleId) => {
    if (!user) {
      return { success: false, message: 'Please login to save favorites' };
    }

    try {
      await api.post('/users/favorites', { vehicleId });
      setFavorites(prev => [...prev, vehicleId]);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Failed to add to favorites' };
    }
  };

  const removeFromFavorites = async (vehicleId) => {
    try {
      await api.delete(`/users/favorites/${vehicleId}`);
      setFavorites(prev => prev.filter(id => id !== vehicleId));
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Failed to remove from favorites' };
    }
  };

  const isFavorite = (vehicleId) => favorites.includes(vehicleId);

  const value = {
    user,
    loading,
    favorites,
    login,
    register,
    logout,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    fetchFavorites
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
