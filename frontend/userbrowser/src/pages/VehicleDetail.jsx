import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { vehicleAPI, inquiryAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

function VehicleDetail() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    inquiryType: 'general'
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const { user, addToFavorites, removeFromFavorites, isFavorite: checkIsFavorite, fetchFavorites } = useAuth();

  useEffect(() => {
    loadVehicle();
  }, [id]);

  useEffect(() => {
    if (user) {
      fetchFavorites();
    }
  }, [user]);

  const loadVehicle = async () => {
    try {
      const response = await vehicleAPI.getById(id);
      setVehicle(response.data.vehicle);
    } catch (error) {
      console.error('Failed to load vehicle:', error);
    } finally {
      setLoading(false);
    }
  };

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

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inquiryAPI.submit({
        ...inquiryForm,
        vehicleId: vehicle.id
      });
      setSubmitStatus({ success: true, message: 'Inquiry submitted successfully! We will contact you soon.' });
      setInquiryForm({ name: '', email: '', phone: '', message: '', inquiryType: 'general' });
    } catch (error) {
      setSubmitStatus({ success: false, message: error.message || 'Failed to submit inquiry. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Check out this ${vehicle.year} ${vehicle.make} ${vehicle.model}`;
    
    switch (platform) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`);
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      default:
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
    }
  };

  const handleFavoriteClick = async () => {
    if (!user) {
      alert('Please sign in to save this vehicle to your favorites');
      return;
    }

    if (isFavorite) {
      await removeFromFavorites(vehicle.id);
    } else {
      await addToFavorites(vehicle.id);
    }
  };

  if (loading) {
    return (
      <div className="loading" style={{ minHeight: '60vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="container page" style={{ textAlign: 'center' }}>
        <h2>Vehicle not found</h2>
        <p style={{ color: 'var(--gray-500)', marginTop: '8px' }}>
          The vehicle you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/inventory" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Browse Inventory
        </Link>
      </div>
    );
  }

  const defaultImage = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800';
  const images = vehicle.photos?.length > 0 ? vehicle.photos : [defaultImage];
  const isFavorite = user && checkIsFavorite(vehicle.id);

  return (
    <section className="vehicle-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '20px', color: 'var(--gray-500)' }}>
          <Link to="/" style={{ color: 'var(--primary)' }}>Home</Link>
          {' / '}
          <Link to="/inventory" style={{ color: 'var(--primary)' }}>Inventory</Link>
          {' / '}
          <span>{vehicle.year} {vehicle.make} {vehicle.model}</span>
        </nav>

        <div className="detail-header">
          {/* Gallery */}
          <div className="detail-gallery">
            <img 
              src={images[currentImage]} 
              alt={`${vehicle.make} ${vehicle.model}`}
              className="main-image"
            />
            {images.length > 1 && (
              <div className="thumbnail-strip">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`View ${index + 1}`}
                    className={`thumbnail ${index === currentImage ? 'active' : ''}`}
                    onClick={() => setCurrentImage(index)}
                  />
                ))}
              </div>
            )}

            {/* Save Button */}
            <button
              onClick={handleFavoriteClick}
              className={`save-favorite-btn ${isFavorite ? 'saved' : ''}`}
              title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {isFavorite ? 'Saved' : 'Save'}
            </button>
          </div>

          {/* Info */}
          <div className="detail-info">
            <h1>{vehicle.year} {vehicle.make} {vehicle.model}</h1>
            <div style={{ color: 'var(--gray-500)', marginBottom: '16px' }}>
              {vehicle.vehicleType} • {vehicle.vin}
            </div>
            <div className="detail-price">
              {formatPrice(vehicle.price, vehicle.currency)}
            </div>

            {/* Key Specs */}
            <div className="detail-specs">
              <div className="spec-item">
                <div className="spec-label">Mileage</div>
                <div className="spec-value">{formatNumber(vehicle.mileage)} mi</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Fuel Type</div>
                <div className="spec-value">{vehicle.fuelType}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Transmission</div>
                <div className="spec-value">{vehicle.transmission}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Color</div>
                <div className="spec-value">{vehicle.color}</div>
              </div>
              {vehicle.engine && (
                <div className="spec-item">
                  <div className="spec-label">Engine</div>
                  <div className="spec-value">{vehicle.engine}</div>
                </div>
              )}
              <div className="spec-item">
                <div className="spec-label">Location</div>
                <div className="spec-value">{vehicle.location || 'N/A'}</div>
              </div>
            </div>

            {/* Share */}
            <div style={{ marginBottom: '24px' }}>
              <span style={{ marginRight: '12px', fontWeight: '500' }}>Share:</span>
              <button className="btn btn-sm btn-secondary" onClick={() => handleShare('whatsapp')}>
                WhatsApp
              </button>
              <button className="btn btn-sm btn-secondary" style={{ marginLeft: '8px' }} onClick={() => handleShare('facebook')}>
                Facebook
              </button>
              <button className="btn btn-sm btn-secondary" style={{ marginLeft: '8px' }} onClick={() => handleShare('copy')}>
                Copy Link
              </button>
            </div>

            {/* Status Badge */}
            <span style={{
              display: 'inline-block',
              padding: '8px 16px',
              background: vehicle.status === 'available' ? '#10b981' : '#f59e0b',
              color: 'white',
              borderRadius: '4px',
              fontWeight: '600',
              textTransform: 'capitalize'
            }}>
              {vehicle.status}
            </span>
          </div>
        </div>

        {/* Description & Features */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', marginBottom: '40px' }}>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>Description</h2>
            <p style={{ color: 'var(--gray-600)', lineHeight: '1.8' }}>
              {vehicle.description || 'No description available for this vehicle.'}
            </p>

            {vehicle.features && vehicle.features.length > 0 && (
              <>
                <h3 style={{ fontSize: '20px', fontWeight: '600', marginTop: '32px', marginBottom: '16px' }}>
                  Features & Options
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  {vehicle.features.map((feature, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--primary)' }}>✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Inquiry Form */}
          <div className="inquiry-form">
            <h3>Interested in this vehicle?</h3>
            <p style={{ color: 'var(--gray-500)', fontSize: '14px', marginBottom: '20px' }}>
              Send us an inquiry and we'll get back to you within 24 hours.
            </p>

            {submitStatus && (
              <div className={`alert ${submitStatus.success ? 'alert-success' : 'alert-error'}`}>
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleInquirySubmit}>
              <div className="form-group-full">
                <label className="form-control">Your Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={inquiryForm.name}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group-full">
                  <label className="form-control">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group-full">
                  <label className="form-control">Phone</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group-full">
                <label className="form-control">Inquiry Type</label>
                <select
                  className="form-control"
                  value={inquiryForm.inquiryType}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, inquiryType: e.target.value })}
                >
                  <option value="general">General Inquiry</option>
                  <option value="test_drive">Request Test Drive</option>
                  <option value="financing">Financing Question</option>
                  <option value="trade_in">Trade-In Question</option>
                </select>
              </div>

              <div className="form-group-full">
                <label className="form-control">Message</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={inquiryForm.message}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                  placeholder="Tell us what you'd like to know..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg" 
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>

        {/* Back Link */}
        <Link to="/inventory" className="btn btn-secondary">
          ← Back to Inventory
        </Link>
      </div>

      <style>{`
        .save-favorite-btn {
          position: absolute;
          top: 16px;
          left: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: white;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          transition: all 0.2s ease;
        }

        .save-favorite-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .save-favorite-btn.saved {
          background: #dc2626;
          color: white;
        }
      `}</style>
    </section>
  );
}

export default VehicleDetail;
