import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { vehicleAPI, inquiryAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

function VehicleDetail() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [relatedVehicles, setRelatedVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    inquiryType: 'general'
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [calculator, setCalculator] = useState({
    downPayment: 5000,
    term: 60,
    interestRate: 5.5
  });
  const { user, addToFavorites, removeFromFavorites, isFavorite: checkIsFavorite, fetchFavorites } = useAuth();

  useEffect(() => {
    loadVehicle();
    loadRecentlyViewed();
  }, [id]);

  useEffect(() => {
    if (user) {
      fetchFavorites();
    }
  }, [user]);

  const loadVehicle = async () => {
    try {
      const response = await vehicleAPI.getById(id);
      const vehicleData = response.data.vehicle;
      setVehicle(vehicleData);
      
      // Load related vehicles
      const relatedResponse = await vehicleAPI.getAll({
        make: vehicleData.make,
        limit: 4,
        excludeId: id
      });
      setRelatedVehicles(relatedResponse.data.vehicles || []);
      
      // Add to recently viewed
      addToRecentlyViewed(vehicleData);
    } catch (error) {
      console.error('Failed to load vehicle:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadRecentlyViewed = () => {
    const viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    setRecentlyViewed(viewed);
  };

  const addToRecentlyViewed = (vehicleData) => {
    let viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    viewed = viewed.filter(v => v.id !== vehicleData.id);
    viewed.unshift({
      id: vehicleData.id,
      make: vehicleData.make,
      model: vehicleData.model,
      year: vehicleData.year,
      price: vehicleData.price,
      photos: vehicleData.photos,
      status: vehicleData.status
    });
    viewed = viewed.slice(0, 5);
    localStorage.setItem('recentlyViewed', JSON.stringify(viewed));
    setRecentlyViewed(viewed);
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

  const calculateMonthlyPayment = () => {
    if (!vehicle) return 0;
    const principal = vehicle.price - calculator.downPayment;
    const monthlyRate = calculator.interestRate / 100 / 12;
    const payments = calculator.term;
    
    if (monthlyRate === 0) {
      return principal / payments;
    }
    
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, payments)) / (Math.pow(1 + monthlyRate, payments) - 1);
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inquiryAPI.submit({
        ...inquiryForm,
        vehicleId: vehicle.id
      });
      setSubmitStatus({ success: true, message: 'Inquiry submitted successfully! We will contact you within 24 hours.' });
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
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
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
      <div className="vehicle-detail">
        <div className="container">
          <div className="loading" style={{ minHeight: '60vh' }}>
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="vehicle-detail">
        <div className="container page" style={{ textAlign: 'center' }}>
          <div className="empty-state">
            <div className="empty-state-icon">🚗</div>
            <h3>Vehicle not found</h3>
            <p>The vehicle you're looking for doesn't exist or has been removed.</p>
            <Link to="/inventory" className="btn btn-primary">Browse Inventory</Link>
          </div>
        </div>
      </div>
    );
  }

  const defaultImage = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800';
  const images = vehicle.photos?.length > 0 ? vehicle.photos : [defaultImage];
  const isFavorite = user && checkIsFavorite(vehicle.id);
  const monthlyPayment = calculateMonthlyPayment();

  return (
    <section className="vehicle-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="detail-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/inventory">Inventory</Link>
          <span>/</span>
          <Link to={`/inventory?make=${vehicle.make}`}>{vehicle.make}</Link>
          <span>/</span>
          <span>{vehicle.year} {vehicle.make} {vehicle.model}</span>
        </nav>

        <div className="detail-layout">
          {/* Left Column - Gallery & Details */}
          <div className="detail-main">
            {/* Gallery */}
            <div className="detail-gallery">
              <div className="gallery-main">
                <img 
                  src={images[currentImage]} 
                  alt={`${vehicle.make} ${vehicle.model}`}
                />
                
                {/* Navigation */}
                <button 
                  className="gallery-nav prev"
                  onClick={() => setCurrentImage(prev => prev > 0 ? prev - 1 : images.length - 1)}
                  disabled={images.length === 1}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button 
                  className="gallery-nav next"
                  onClick={() => setCurrentImage(prev => prev < images.length - 1 ? prev + 1 : 0)}
                  disabled={images.length === 1}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>

                {/* Badges */}
                <div className="gallery-badges">
                  {vehicle.featured && <span className="badge badge-featured">Featured</span>}
                  {vehicle.status === 'available' && <span className="badge badge-new">Available</span>}
                </div>

                {/* Actions */}
                <div className="gallery-actions">
                  <button className="gallery-action-btn" onClick={handleFavoriteClick} title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <button className="gallery-action-btn" onClick={() => handleShare('copy')} title="Share">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="gallery-thumbnails">
                  {images.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`View ${index + 1}`}
                      className={`gallery-thumb ${index === currentImage ? 'active' : ''}`}
                      onClick={() => setCurrentImage(index)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Vehicle Info Header */}
            <div className="detail-info-header">
              <h1 className="detail-title">{vehicle.year} {vehicle.make} {vehicle.model}</h1>
              <div className="detail-subtitle">
                <span style={{ fontWeight: '600', color: 'var(--gray-900)' }}>{vehicle.vehicleType || 'Car'}</span>
                <span>•</span>
                <span style={{ fontFamily: 'monospace', fontSize: '14px' }}>VIN: {vehicle.vin}</span>
                <span>•</span>
                <span>Stock #{vehicle.id.slice(0, 8).toUpperCase()}</span>
              </div>
            </div>

            {/* Highlights */}
            <div className="highlights-grid">
              <div className="highlight-card">
                <div className="highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <div className="highlight-value">{vehicle.year}</div>
                <div className="highlight-label">Year</div>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <div className="highlight-value">{formatNumber(vehicle.mileage)}</div>
                <div className="highlight-label">Miles</div>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                </div>
                <div className="highlight-value" style={{ textTransform: 'capitalize' }}>{vehicle.transmission}</div>
                <div className="highlight-label">Transmission</div>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2c-5.33 4-8 8.5-8 12a8 8 0 0 0 16 0c0-3.5-2.67-8-8-12Z" />
                  </svg>
                </div>
                <div className="highlight-value" style={{ textTransform: 'capitalize' }}>{vehicle.fuelType}</div>
                <div className="highlight-label">Fuel Type</div>
              </div>
            </div>

            {/* Additional Specs */}
            <div className="features-section">
              <h2 className="section-title">Vehicle Specifications</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                <div className="feature-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="18" height="12" x="3" y="4" rx="2" />
                    <line x1="3" x2="21" y1="10" y2="10" />
                  </svg>
                  <span>{vehicle.vehicleType || 'Car'}</span>
                </div>
                <div className="feature-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83" />
                  </svg>
                  <span>{vehicle.engine || 'N/A'}</span>
                </div>
                <div className="feature-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3v9l3 3" />
                  </svg>
                  <span>{vehicle.color || 'N/A'}</span>
                </div>
                <div className="feature-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{vehicle.location || 'N/A'}</span>
                </div>
                <div className="feature-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="22" height="18" rx="2" />
                    <line x1="1" x2="23" y1="9" y2="9" />
                  </svg>
                  <span style={{ textTransform: 'capitalize' }}>{vehicle.driveType || 'FWD'}</span>
                </div>
                <div className="feature-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span>{vehicle.condition || 'Used'}</span>
                </div>
              </div>
            </div>

            {/* Features */}
            {vehicle.features && vehicle.features.length > 0 && (
              <div className="features-section">
                <h2 className="section-title">Features & Options</h2>
                <div className="features-grid">
                  {vehicle.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="vehicle-description">
              <h2 className="section-title">Description</h2>
              <p>{vehicle.description || 'No description available for this vehicle. Please contact us for more information.'}</p>
            </div>

            {/* Related Vehicles */}
            {relatedVehicles.length > 0 && (
              <div className="related-vehicles">
                <h2 className="related-title">Similar Vehicles You May Like</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                  {relatedVehicles.map(related => (
                    <Link key={related.id} to={`/vehicle/${related.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <div className="vehicle-card">
                        <div className="vehicle-image">
                          <img 
                            src={related.photos?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400'} 
                            alt={`${related.year} ${related.make} ${related.model}`}
                            loading="lazy"
                          />
                          <span className={`vehicle-status ${related.status}`}>{related.status}</span>
                        </div>
                        <div className="vehicle-content">
                          <h3 className="vehicle-title">{related.year} {related.make} {related.model}</h3>
                          <div className="vehicle-price">{formatPrice(related.price, related.currency)}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="action-sidebar">
            {/* Price Card */}
            <div className="action-card">
              <div className="detail-price-large">
                {formatPrice(vehicle.price, vehicle.currency)}
              </div>
              
              {/* Payment Calculator */}
              <div className="calculator-section">
                <h3>Est. Monthly Payment</h3>
                <div className="calculator-result">
                  <div className="amount">{formatPrice(monthlyPayment)}/mo</div>
                  <div className="note">Based on {calculator.term} months @ {calculator.interestRate}% APR with ${formatNumber(calculator.downPayment)} down</div>
                </div>
                
                <div className="calculator-input">
                  <label>Down Payment</label>
                  <input 
                    type="range" 
                    min="0" 
                    max={vehicle.price} 
                    step="1000"
                    value={calculator.downPayment}
                    onChange={(e) => setCalculator({ ...calculator, downPayment: parseInt(e.target.value) })}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--gray-500)' }}>
                    <span>$0</span>
                    <span>{formatNumber(calculator.downPayment)}</span>
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group-full">
                    <label>Term (months)</label>
                    <select 
                      className="form-control"
                      value={calculator.term}
                      onChange={(e) => setCalculator({ ...calculator, term: parseInt(e.target.value) })}
                    >
                      <option value="36">36 months</option>
                      <option value="48">48 months</option>
                      <option value="60">60 months</option>
                      <option value="72">72 months</option>
                      <option value="84">84 months</option>
                    </select>
                  </div>
                </div>
                
                <p style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '12px' }}>
                  *Estimated payment. Subject to credit approval.
                </p>
              </div>
            </div>

            {/* Dealer Info */}
            <div className="action-card">
              <h3>Interested in this vehicle?</h3>
              <p>Send us an inquiry and we'll get back to you within 24 hours.</p>
              
              <div className="dealer-info">
                <div className="dealer-avatar">A</div>
                <div className="dealer-details">
                  <h4>AutoDealer Pro</h4>
                  <p>Premium Auto Sales</p>
                </div>
              </div>
              
              <button className="btn btn-primary btn-block btn-whatsapp" onClick={() => window.open('https://wa.me/1234567890', '_blank')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </button>
              
              <a href="tel:+1234567890" className="btn btn-secondary btn-block" style={{ marginTop: '12px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call Us
              </a>
            </div>

            {/* Inquiry Form */}
            <div className="inquiry-form-card">
              <h3>Send Inquiry</h3>
              <p>Fill out the form below and we'll contact you.</p>
              
              {submitStatus && (
                <div className={`alert ${submitStatus.success ? 'alert-success' : 'alert-error'}`}>
                  {submitStatus.message}
                </div>
              )}

              <form onSubmit={handleInquirySubmit}>
                <div className="form-group-full">
                  <label>Your Name *</label>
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
                    <label>Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group-full">
                    <label>Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group-full">
                  <label>Inquiry Type</label>
                  <select
                    className="form-control"
                    value={inquiryForm.inquiryType}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, inquiryType: e.target.value })}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="test_drive">Request Test Drive</option>
                    <option value="financing">Financing Question</option>
                    <option value="trade_in">Trade-In Question</option>
                    <option value="shipping">Shipping Quote</option>
                  </select>
                </div>

                <div className="form-group-full">
                  <label>Message</label>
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
                  className="btn btn-primary btn-lg btn-block" 
                  disabled={submitting}
                >
                  {submitting ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            </div>

            {/* Share Buttons */}
            <div className="action-card">
              <h3 style={{ marginBottom: '16px' }}>Share This Vehicle</h3>
              <div className="share-buttons">
                <button className="share-btn whatsapp" onClick={() => handleShare('whatsapp')}>
                  WhatsApp
                </button>
                <button className="share-btn facebook" onClick={() => handleShare('facebook')}>
                  Facebook
                </button>
                <button className="share-btn twitter" onClick={() => handleShare('twitter')}>
                  Twitter
                </button>
              </div>
            </div>

            {/* Recently Viewed */}
            {recentlyViewed.length > 1 && (
              <div className="action-card">
                <h3 style={{ marginBottom: '16px' }}>Recently Viewed</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {recentlyViewed.slice(0, 3).map(viewed => (
                    viewed.id !== vehicle.id && (
                      <Link key={viewed.id} to={`/vehicle/${viewed.id}`} style={{ display: 'flex', gap: '12px', textDecoration: 'none', color: 'inherit' }}>
                        <img 
                          src={viewed.photos?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100'} 
                          alt={`${viewed.year} ${viewed.make} ${viewed.model}`}
                          style={{ width: '70px', height: '50px', objectFit: 'cover', borderRadius: 'var(--radius)' }}
                        />
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '14px' }}>{viewed.year} {viewed.make} {viewed.model}</div>
                          <div style={{ fontSize: '14px', color: 'var(--primary)', fontWeight: '600' }}>{formatPrice(viewed.price)}</div>
                        </div>
                      </Link>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VehicleDetail;
