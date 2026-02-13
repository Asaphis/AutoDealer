import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

function VehicleCard({ vehicle, isFavorite = false, onRemoveFavorite = null }) {
  const { user, addToFavorites, removeFromFavorites, isFavorite: checkIsFavorite } = useAuth();
  const [saving, setSaving] = useState(false);
  const [isFav, setIsFav] = useState(isFavorite);

  const formatPrice = (price, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const mainPhoto = vehicle.photos?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800';

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      alert('Please sign in to save vehicles to your favorites');
      return;
    }

    setSaving(true);

    if (isFav) {
      await removeFromFavorites(vehicle.id);
      if (onRemoveFavorite) {
        onRemoveFavorite(vehicle.id);
      }
      setIsFav(false);
    } else {
      await addToFavorites(vehicle.id);
      setIsFav(true);
    }

    setSaving(false);
  };

  return (
    <article className="vehicle-card">
      <Link to={`/vehicle/${vehicle.id}`} className="vehicle-image">
        <img src={mainPhoto} alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`} />
        <div className="vehicle-badges">
          {vehicle.featured && <span className="badge badge-featured">Featured</span>}
        </div>
        <span className="vehicle-status" style={{ 
          background: vehicle.status === 'available' ? '#10b981' : '#f59e0b',
          color: 'white'
        }}>
          {vehicle.status}
        </span>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          disabled={saving}
          className={`favorite-btn ${isFav ? 'active' : ''}`}
          title={isFav ? 'Remove from favorites' : 'Save to favorites'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </Link>
      
      <div className="vehicle-content">
        <h3 className="vehicle-title">
          <Link to={`/vehicle/${vehicle.id}`}>
            {vehicle.year} {vehicle.make} {vehicle.model}
          </Link>
        </h3>
        
        <div className="vehicle-meta">
          <span>{vehicle.vehicleType}</span>
          <span>•</span>
          <span>{formatNumber(vehicle.mileage)} mi</span>
          <span>•</span>
          <span>{vehicle.fuelType}</span>
          <span>•</span>
          <span>{vehicle.transmission}</span>
        </div>
        
        <div className="vehicle-price">
          {formatPrice(vehicle.price, vehicle.currency)}
        </div>
        
        {vehicle.features && vehicle.features.length > 0 && (
          <div className="vehicle-features">
            {vehicle.features.slice(0, 3).map((feature, index) => (
              <span key={index} className="feature">
                ✓ {feature}
              </span>
            ))}
            {vehicle.features.length > 3 && (
              <span className="feature">+{vehicle.features.length - 3} more</span>
            )}
          </div>
        )}
      </div>

      <style>{`
        .favorite-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          transition: all 0.2s ease;
          z-index: 10;
        }

        .favorite-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .favorite-btn.active {
          background: #dc2626;
          color: white;
        }

        .favorite-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </article>
  );
}

export default VehicleCard;
