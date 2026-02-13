import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { vehicleAPI } from '../utils/api';

function Home() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [featuredVehicles, setFeaturedVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchType, setSearchType] = useState('all');
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    yearMin: '',
    yearMax: '',
    priceMin: '',
    priceMax: '',
    vehicleType: '',
    fuelType: '',
    transmission: '',
    mileageMax: ''
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const response = await vehicleAPI.getAll({ limit: 12, sortBy: 'createdAt', sortOrder: 'DESC' });
      setVehicles(response.data?.vehicles || []);
      
      const featuredResponse = await vehicleAPI.getAll({ featured: true, limit: 4 });
      setFeaturedVehicles(featuredResponse.data?.vehicles || []);
    } catch (error) {
      console.error('Failed to load vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    
    // Add search type
    if (searchType === 'used') {
      params.set('type', 'Used');
    } else if (searchType === 'new') {
      params.set('type', 'New');
    } else if (searchType === 'electric') {
      params.set('fuelType', 'electric');
    }
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    
    navigate(`/inventory?${params.toString()}`);
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const formatPrice = (price, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0
    }).format(price);
  };

  const vehicleTypes = [
    { value: '', label: 'All Types' },
    { value: 'Car', label: 'Car' },
    { value: 'SUV', label: 'SUV' },
    { value: 'Truck', label: 'Truck' },
    { value: 'Van', label: 'Van' },
    { value: 'Motorcycle', label: 'Motorcycle' },
    { value: 'Electric', label: 'Electric' }
  ];

  const fuelTypes = [
    { value: '', label: 'Any Fuel' },
    { value: 'gasoline', label: 'Gasoline' },
    { value: 'diesel', label: 'Diesel' },
    { value: 'electric', label: 'Electric' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  const transmissions = [
    { value: '', label: 'Any Transmission' },
    { value: 'automatic', label: 'Automatic' },
    { value: 'manual', label: 'Manual' },
    { value: 'semi-automatic', label: 'Semi-Auto' }
  ];

  const years = Array.from({ length: 25 }, (_, i) => new Date().getFullYear() - i);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Find Your Perfect Car</h1>
            <p className="hero-subtitle">
              Discover quality pre-owned and new vehicles at great prices. Search thousands of listings from trusted dealers.
            </p>
            
            {/* Search Box */}
            <div className="search-box">
              <div className="search-tabs">
                <button 
                  className={`search-tab ${searchType === 'all' ? 'active' : ''}`}
                  onClick={() => setSearchType('all')}
                >
                  All Vehicles
                </button>
                <button 
                  className={`search-tab ${searchType === 'used' ? 'active' : ''}`}
                  onClick={() => setSearchType('used')}
                >
                  Used Cars
                </button>
                <button 
                  className={`search-tab ${searchType === 'new' ? 'active' : ''}`}
                  onClick={() => setSearchType('new')}
                >
                  New Cars
                </button>
                <button 
                  className={`search-tab ${searchType === 'electric' ? 'active' : ''}`}
                  onClick={() => setSearchType('electric')}
                >
                  Electric
                </button>
              </div>
              
              <form className="search-form" onSubmit={handleSearch}>
                <div className="search-field">
                  <label>Make</label>
                  <select 
                    value={filters.make}
                    onChange={(e) => handleFilterChange('make', e.target.value)}
                  >
                    <option value="">Any Make</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Honda">Honda</option>
                    <option value="BMW">BMW</option>
                    <option value="Mercedes">Mercedes-Benz</option>
                    <option value="Ford">Ford</option>
                    <option value="Tesla">Tesla</option>
                    <option value="Audi">Audi</option>
                    <option value="Chevrolet">Chevrolet</option>
                    <option value="Nissan">Nissan</option>
                    <option value="Hyundai">Hyundai</option>
                    <option value="Lexus">Lexus</option>
                    <option value="Porsche">Porsche</option>
                    <option value="Volkswagen">Volkswagen</option>
                    <option value="Subaru">Subaru</option>
                    <option value="Mazda">Mazda</option>
                  </select>
                </div>
                
                <div className="search-field">
                  <label>Model</label>
                  <input 
                    type="text"
                    placeholder="Any Model"
                    value={filters.model}
                    onChange={(e) => handleFilterChange('model', e.target.value)}
                  />
                </div>
                
                <div className="search-field">
                  <label>Year From</label>
                  <select 
                    value={filters.yearMin}
                    onChange={(e) => handleFilterChange('yearMin', e.target.value)}
                  >
                    <option value="">Any</option>
                    {years.slice(0, 15).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                
                <div className="search-field">
                  <label>Max Price</label>
                  <select 
                    value={filters.priceMax}
                    onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                  >
                    <option value="">Any Price</option>
                    <option value="10000">$10,000</option>
                    <option value="20000">$20,000</option>
                    <option value="30000">$30,000</option>
                    <option value="50000">$50,000</option>
                    <option value="75000">$75,000</option>
                    <option value="100000">$100,000</option>
                    <option value="150000">$150,000</option>
                  </select>
                </div>
                
                <div className="search-field">
                  <label>Body Type</label>
                  <select 
                    value={filters.vehicleType}
                    onChange={(e) => handleFilterChange('vehicleType', e.target.value)}
                  >
                    {vehicleTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
                
                <button type="submit" className="btn-search">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                  Search
                </button>
              </form>
            </div>
            
            {/* CTA Buttons */}
            <div className="cta-buttons">
              <Link to="/inventory" className="btn-cta btn-cta-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
                Browse Inventory
              </Link>
              <Link to="/contact" className="btn-cta btn-cta-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section style={{ padding: '48px 0', background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { title: 'New Arrivals', desc: 'Latest additions to our inventory', icon: '🚗', link: '/inventory?sortBy=createdAt' },
              { title: 'Featured Vehicles', desc: 'Handpicked quality cars', icon: '⭐', link: '/inventory?featured=true' },
              { title: 'Best Deals', desc: 'Great prices on quality rides', icon: '💰', link: '/inventory?priceMax=25000' },
              { title: 'Low Mileage', desc: 'Find cars with fewer miles', icon: '📊', link: '/inventory?mileageMax=30000' },
              { title: 'Electric Vehicles', desc: 'Go green, save more', icon: '⚡', link: '/inventory?fuelType=electric' },
              { title: 'SUVs & Crossovers', desc: 'Family-friendly options', icon: '🚙', link: '/inventory?type=SUV' }
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  background: 'var(--gray-50)',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  color: 'var(--gray-800)',
                  transition: 'var(--transition)'
                }}
              >
                <span style={{ fontSize: '32px' }}>{item.icon}</span>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', margin: 0 }}>{item.title}</h3>
                  <p style={{ color: 'var(--gray-500)', fontSize: '13px', margin: '4px 0 0' }}>{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      {featuredVehicles.length > 0 && (
        <section style={{ padding: '60px 0' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--gray-900)', margin: 0 }}>Featured Vehicles</h2>
              <Link to="/inventory?featured=true" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}>View All Featured →</Link>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {featuredVehicles.map((vehicle) => (
                <Link key={vehicle.id} to={`/vehicle/${vehicle.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="vehicle-card">
                    <div className="vehicle-image">
                      <img 
                        src={vehicle.photos?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'} 
                        alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                        loading="lazy"
                      />
                      <div className="vehicle-badges">
                        <span className="badge badge-featured">Featured</span>
                      </div>
                      <span className={`vehicle-status ${vehicle.status}`}>{vehicle.status}</span>
                    </div>
                    <div className="vehicle-content">
                      <h3 className="vehicle-title">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                      <div className="vehicle-meta">
                        <span>{vehicle.mileage?.toLocaleString()} mi</span>
                        <span>•</span>
                        <span style={{ textTransform: 'capitalize' }}>{vehicle.fuelType}</span>
                        <span>•</span>
                        <span style={{ textTransform: 'capitalize' }}>{vehicle.transmission}</span>
                      </div>
                      <div className="vehicle-price">{formatPrice(vehicle.price, vehicle.currency)}</div>
                      <div className="vehicle-features">
                        <span className="feature">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          </svg>
                          {vehicle.vehicleType}
                        </span>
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
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Vehicles */}
      <section style={{ padding: '60px 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--gray-900)', margin: 0 }}>Latest Additions</h2>
            <Link to="/inventory" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}>View All Vehicles →</Link>
          </div>
          
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : vehicles.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🚗</div>
              <h3>No vehicles available yet</h3>
              <p>Check back soon for new inventory!</p>
              <Link to="/inventory" className="btn btn-primary">Browse Inventory</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {vehicles.slice(0, 8).map((vehicle) => (
                <Link key={vehicle.id} to={`/vehicle/${vehicle.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="vehicle-card">
                    <div className="vehicle-image">
                      <img 
                        src={vehicle.photos?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'} 
                        alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                        loading="lazy"
                      />
                      {vehicle.featured && <div className="vehicle-badges"><span className="badge badge-featured">Featured</span></div>}
                      <span className={`vehicle-status ${vehicle.status}`}>{vehicle.status}</span>
                    </div>
                    <div className="vehicle-content">
                      <h3 className="vehicle-title">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                      <div className="vehicle-meta">
                        <span>{vehicle.mileage?.toLocaleString()} mi</span>
                        <span>•</span>
                        <span style={{ textTransform: 'capitalize' }}>{vehicle.fuelType}</span>
                        <span>•</span>
                        <span style={{ textTransform: 'capitalize' }}>{vehicle.transmission}</span>
                      </div>
                      <div className="vehicle-price">{formatPrice(vehicle.price, vehicle.currency)}</div>
                      <div className="vehicle-features">
                        <span className="feature">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          </svg>
                          {vehicle.vehicleType}
                        </span>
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
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Browse by Brand */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '32px', textAlign: 'center' }}>
            Browse by Popular Brands
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
            {[
              { name: 'Toyota', logo: '🚗' },
              { name: 'Honda', logo: '🚙' },
              { name: 'BMW', logo: '🏎️' },
              { name: 'Mercedes', logo: '✨' },
              { name: 'Ford', logo: '🛻' },
              { name: 'Tesla', logo: '⚡' },
              { name: 'Audi', logo: '💨' },
              { name: 'Chevrolet', logo: '🏁' },
              { name: 'Nissan', logo: '🔵' },
              { name: 'Hyundai', logo: '🟣' },
              { name: 'Lexus', logo: '💎' },
              { name: 'Porsche', logo: '🏆' }
            ].map((brand) => (
              <Link
                key={brand.name}
                to={`/inventory?make=${brand.name}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '24px 16px',
                  background: 'white',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  color: 'var(--gray-800)',
                  boxShadow: 'var(--shadow)',
                  transition: 'var(--transition)'
                }}
              >
                <span style={{ fontSize: '36px', marginBottom: '12px' }}>{brand.logo}</span>
                <span style={{ fontWeight: '600', fontSize: '14px' }}>{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: '60px 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '32px', textAlign: 'center' }}>
            Our Services
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {[
              { title: 'Finance Calculator', desc: 'Calculate your payments', icon: '🧮', link: '/contact' },
              { title: 'Trade-In Value', desc: 'Get value for your car', icon: '🔄', link: '/contact' },
              { title: 'Book Test Drive', desc: 'Schedule a visit', icon: '🚗', link: '/contact' },
              { title: 'Insurance', desc: 'Coverage options', icon: '🛡️', link: '/contact' },
              { title: 'Warranty', desc: 'Protect your purchase', icon: '📋', link: '/contact' },
              { title: 'Delivery', desc: 'Nationwide shipping', icon: '🚚', link: '/contact' }
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '28px 20px',
                  background: 'white',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  color: 'var(--gray-800)',
                  boxShadow: 'var(--shadow)',
                  transition: 'var(--transition)'
                }}
              >
                <span style={{ fontSize: '40px', marginBottom: '16px' }}>{item.icon}</span>
                <h3 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 8px', textAlign: 'center' }}>{item.title}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '13px', margin: 0, textAlign: 'center' }}>{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section style={{ 
        padding: '60px 0', 
        background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>Follow Us on Social Media</h2>
          <p style={{ opacity: 0.8, marginBottom: '32px' }}>Stay updated with our latest arrivals and deals</p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {[
              { name: 'Facebook', icon: '📘', url: '#' },
              { name: 'Instagram', icon: '📷', url: '#' },
              { name: 'Twitter', icon: '🐦', url: '#' },
              { name: 'YouTube', icon: '📺', url: '#' },
              { name: 'WhatsApp', icon: '💬', url: '#' }
            ].map((social, i) => (
              <a
                key={i}
                href={social.url}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '20px 28px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  color: 'white',
                  transition: 'var(--transition)'
                }}
              >
                <span style={{ fontSize: '28px' }}>{social.icon}</span>
                <span style={{ fontSize: '13px', fontWeight: '500' }}>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
