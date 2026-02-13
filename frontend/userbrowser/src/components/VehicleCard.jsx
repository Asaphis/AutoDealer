import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function VehicleCard({ vehicle, viewMode = 'grid', isFavorite = false, onToggleFavorite }) {
  const { user } = useAuth();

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

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite();
    }
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = window.location.origin + `/vehicle/${vehicle.id}`;
    const text = `Check out this ${vehicle.year} ${vehicle.make} ${vehicle.model}`;
    
    if (navigator.share) {
      navigator.share({
        title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
        text: text,
        url: url
      });
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <Link to={`/vehicle/${vehicle.id}`} className="vehicle-card">
      <div className="vehicle-image">
        <img 
          src={vehicle.photos?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'} 
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="vehicle-badges">
          {vehicle.featured && <span className="badge badge-featured">Featured</span>}
          {vehicle.status === 'new' && <span className="badge badge-new">New</span>}
          {vehicle.fuelType === 'electric' && <span className="badge badge-electric">Electric</span>}
        </div>
        
        {/* Status Badge */}
        <span className={`vehicle-status ${vehicle.status}`}>
          {vehicle.status === 'available' ? 'Available' : vehicle.status === 'sold' ? 'Sold' : 'Reserved'}
        </span>

        {/* Action Buttons */}
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      
      <div className="vehicle-content">
        <h3 className="vehicle-title">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
        
        <div className="vehicle-meta">
          <span>{formatNumber(vehicle.mileage)} mi</span>
          <span>•</span>
          <span style={{ textTransform: 'capitalize' }}>{vehicle.fuelType}</span>
          <span>•</span>
          <span style={{ textTransform: 'capitalize' }}>{vehicle.transmission}</span>
        </div>
        
        <div className="vehicle-price">
          {formatPrice(vehicle.price, vehicle.currency)}
          {vehicle.currency !== 'USD' && <span style={{ fontSize: '14px', fontWeight: '400', color: 'var(--gray-500)', marginLeft: '8px' }}>~{formatPrice(vehicle.price)} USD</span>}
        </div>
        
        <div className="vehicle-features">
          <span className="feature">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
            {vehicle.vehicleType || 'Car'}
          </span>
          
          {vehicle.engine && (
            <span className="feature">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              {vehicle.engine}
            </span>
          )}
          
          {vehicle.color && (
            <span className="feature">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3v9l3 3" />
              </svg>
              {vehicle.color}
            </span>
          )}
          
          {vehicle.location && (
            <span className="feature">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {vehicle.location}
            </span>
          )}
        </div>

        {/* VIN Display */}
        {vehicle.vin && (
          <div style={{ fontSize: '11px', color: 'var(--gray-400)', fontFamily: 'monospace', marginTop: '8px' }}>
            VIN: {vehicle.vin}
          </div>
        )}
      </div>
    </Link>
  );
}

export default VehicleCard;
