import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import VehicleCard from '../components/VehicleCard';

const Favorites = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, favorites, fetchFavorites } = useAuth();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchFavorites = async () => {
      try {
        const response = await api.get('/users/favorites');
        setVehicles(response.data.data.favorites);
      } catch (error) {
        console.error('Failed to fetch favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [user]);

  const handleRemoveFavorite = async (vehicleId) => {
    try {
      await api.delete(`/users/favorites/${vehicleId}`);
      setVehicles(vehicles.filter(v => v.id !== vehicleId));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  if (!user) {
    return (
      <div className="favorites-page">
        <div className="container">
          <div className="auth-required">
            <div className="auth-required-icon">🔐</div>
            <h2>Sign In Required</h2>
            <p>Please sign in to view your saved vehicles</p>
            <Link to="/login" className="btn btn-primary">Sign In</Link>
            <Link to="/register" className="btn btn-secondary">Create Account</Link>
          </div>
        </div>

        <style>{`
          .auth-required {
            text-align: center;
            padding: 80px 20px;
            max-width: 400px;
            margin: 0 auto;
          }

          .auth-required-icon {
            font-size: 64px;
            margin-bottom: 24px;
          }

          .auth-required h2 {
            margin: 0 0 12px;
            color: #1a1a2e;
          }

          .auth-required p {
            color: #6b7280;
            margin: 0 0 32px;
          }

          .auth-required .btn {
            margin: 0 8px;
            padding: 14px 32px;
          }

          .btn-secondary {
            background: #f3f4f6;
            color: #374151;
            border: 1px solid #e5e7eb;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="container">
        <div className="page-header">
          <h1>My Saved Vehicles</h1>
          <p>{vehicles.length} vehicle{vehicles.length !== 1 ? 's' : ''} saved</p>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading your favorites...</p>
          </div>
        ) : vehicles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">❤️</div>
            <h2>No Saved Vehicles Yet</h2>
            <p>Start browsing and save vehicles you're interested in</p>
            <Link to="/inventory" className="btn btn-primary">Browse Inventory</Link>
          </div>
        ) : (
          <div className="vehicles-grid">
            {vehicles.map(vehicle => (
              <div key={vehicle.id} className="vehicle-wrapper">
                <VehicleCard
                  vehicle={vehicle}
                  isFavorite={true}
                  onRemoveFavorite={() => handleRemoveFavorite(vehicle.id)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .favorites-page {
          padding: 40px 0;
          min-height: 60vh;
        }

        .page-header {
          margin-bottom: 40px;
        }

        .page-header h1 {
          margin: 0 0 8px;
          font-size: 32px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .page-header p {
          color: #6b7280;
          margin: 0;
        }

        .loading {
          text-align: center;
          padding: 60px 20px;
        }

        .spinner {
          width: 48px;
          height: 48px;
          border: 4px solid #e5e7eb;
          border-top-color: #2563eb;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 16px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .empty-state {
          text-align: center;
          padding: 80px 20px;
          background: #f9fafb;
          border-radius: 16px;
        }

        .empty-icon {
          font-size: 64px;
          margin-bottom: 24px;
        }

        .empty-state h2 {
          margin: 0 0 12px;
          color: #1a1a2e;
        }

        .empty-state p {
          color: #6b7280;
          margin: 0 0 32px;
        }

        .vehicles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .vehicle-wrapper {
          position: relative;
        }
      `}</style>
    </div>
  );
};

export default Favorites;
