import { Link } from 'react-router-dom';

function VehicleCard({ vehicle }) {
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
    </article>
  );
}

export default VehicleCard;
