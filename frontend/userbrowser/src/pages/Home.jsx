import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';
import { vehicleAPI } from '../utils/api';

function Home() {
  const navigate = useNavigate();
  const [featuredVehicles, setFeaturedVehicles] = useState([]);
  const [recentVehicles, setRecentVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    yearMin: '',
    yearMax: '',
    priceMin: '',
    priceMax: '',
    vehicleType: ''
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const [featured, recent] = await Promise.all([
        vehicleAPI.getFeatured(),
        vehicleAPI.getAll({ limit: 8, sortBy: 'createdAt', sortOrder: 'DESC' })
      ]);
      setFeaturedVehicles(featured.data?.vehicles || []);
      setRecentVehicles(recent.data?.vehicles || []);
    } catch (error) {
      console.error('Failed to load vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    navigate(`/inventory?${params.toString()}`);
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const vehicleTypes = [
    { name: 'Cars', path: '/inventory?type=Cars', count: 245, icon: '🚗' },
    { name: 'Vans', path: '/inventory?type=Vans', count: 52, icon: '🚐' },
    { name: 'Bikes', path: '/inventory?type=Bikes', count: 128, icon: '🏍️' },
    { name: 'Motorhomes', path: '/inventory?type=Motorhomes', count: 34, icon: '🚐' },
    { name: 'Caravans', path: '/inventory?type=Caravans', count: 21, icon: '🏠' },
    { name: 'Trucks', path: '/inventory?type=Trucks', count: 67, icon: '🚛' },
    { name: 'Electric', path: '/inventory?type=Electric', count: 89, icon: '⚡' },
    { name: 'Classic', path: '/inventory?type=Classic', count: 45, icon: '✨' }
  ];

  const browseBy = [
    { name: 'Under £10,000', path: '/inventory?priceMax=10000' },
    { name: 'Automatic', path: '/inventory?transmission=automatic' },
    { name: '4x4 / SUV', path: '/inventory?type=SUV' },
    { name: 'Low Mileage', path: '/inventory?mileageMax=20000' },
    { name: 'Recently Added', path: '/inventory?sortBy=createdAt' },
    { name: 'Premium', path: '/inventory?priceMin=50000' }
  ];

  return (
    <>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
        color: 'white',
        padding: '60px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '50%',
          background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '600px' }}>
            <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '16px', lineHeight: '1.2' }}>
              Find Your Perfect Vehicle
            </h1>
            <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '32px' }}>
              Discover quality pre-owned vehicles at unbeatable prices from trusted dealers nationwide.
            </p>
            
            {/* Search Box */}
            <div style={{ 
              background: 'white', 
              borderRadius: '12px', 
              padding: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div className="form-group">
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--gray-600)', marginBottom: '4px' }}>MAKE</label>
                  <select 
                    className="form-control"
                    style={{ fontWeight: '500' }}
                    value={filters.make}
                    onChange={(e) => handleFilterChange('make', e.target.value)}
                  >
                    <option value="">All Makes</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Honda">Honda</option>
                    <option value="BMW">BMW</option>
                    <option value="Ford">Ford</option>
                    <option value="Tesla">Tesla</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--gray-600)', marginBottom: '4px' }}>MODEL</label>
                  <select 
                    className="form-control"
                    style={{ fontWeight: '500' }}
                    value={filters.model}
                    onChange={(e) => handleFilterChange('model', e.target.value)}
                  >
                    <option value="">All Models</option>
                    <option value="Camry">Camry</option>
                    <option value="Accord">Accord</option>
                    <option value="3 Series">3 Series</option>
                    <option value="F-150">F-150</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--gray-600)', marginBottom: '4px' }}>PRICE</label>
                  <select 
                    className="form-control"
                    style={{ fontWeight: '500' }}
                    value={filters.priceMax}
                    onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                  >
                    <option value="">Any Price</option>
                    <option value="10000">Under £10,000</option>
                    <option value="20000">Under £20,000</option>
                    <option value="30000">Under £30,000</option>
                    <option value="50000">Under £50,000</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--gray-600)', marginBottom: '4px' }}>FUEL TYPE</label>
                  <select 
                    className="form-control"
                    style={{ fontWeight: '500' }}
                    value={filters.fuelType}
                    onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                  >
                    <option value="">All Types</option>
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn btn-primary btn-lg" 
                  style={{ flex: 1 }}
                  onClick={handleSearch}
                >
                  Search Vehicles
                </button>
                <button 
                  className="btn btn-secondary btn-lg"
                  onClick={() => navigate('/inventory')}
                >
                  View All
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <div style={{ background: 'white', padding: '40px 0', borderBottom: '1px solid var(--gray-200)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '80px', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', fontWeight: '700', color: 'var(--primary)' }}>500+</div>
              <div style={{ color: 'var(--gray-500)', fontSize: '14px' }}>Vehicles Available</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', fontWeight: '700', color: 'var(--primary)' }}>50+</div>
              <div style={{ color: 'var(--gray-500)', fontSize: '14px' }}>Car Brands</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', fontWeight: '700', color: 'var(--primary)' }}>10,000+</div>
              <div style={{ color: 'var(--gray-500)', fontSize: '14px' }}>Happy Customers</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', fontWeight: '700', color: 'var(--primary)' }}>15</div>
              <div style={{ color: 'var(--gray-500)', fontSize: '14px' }}>Locations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Browse by Vehicle Type */}
      <section style={{ padding: '60px 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Browse by Vehicle Type</h2>
          <p style={{ color: 'var(--gray-500)', marginBottom: '32px' }}>Find your ideal vehicle from our wide selection</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
            {vehicleTypes.map((type) => (
              <Link
                key={type.name}
                to={type.path}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '24px 16px',
                  textAlign: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                }}
              >
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>{type.icon}</div>
                <div style={{ fontWeight: '600', color: 'var(--gray-800)', marginBottom: '4px' }}>{type.name}</div>
                <div style={{ fontSize: '13px', color: 'var(--gray-500)' }}>{type.count} listings</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Featured Vehicles</h2>
              <p style={{ color: 'var(--gray-500)' }}>Hand-picked premium vehicles just for you</p>
            </div>
            <Link to="/inventory" className="btn btn-outline">
              View All Vehicles →
            </Link>
          </div>
          
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="vehicle-grid">
              {(featuredVehicles.length > 0 ? featuredVehicles : recentVehicles).slice(0, 6).map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Browse By Section */}
      <section style={{ padding: '60px 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Browse by Category</h2>
          <p style={{ color: 'var(--gray-500)', marginBottom: '32px' }}>Quick links to find exactly what you're looking for</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
            {browseBy.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                style={{
                  background: 'white',
                  borderRadius: '8px',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--primary)';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.color = 'var(--gray-800)';
                }}
              >
                <span style={{ fontWeight: '500' }}>{item.name}</span>
                <span style={{ fontSize: '18px' }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px', textAlign: 'center' }}>Why Choose AutoDealer?</h2>
          <p style={{ color: 'var(--gray-500)', marginBottom: '40px', textAlign: 'center' }}>
            We're committed to providing the best car buying experience
          </p>
          
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div className="feature-card">
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3>Quality Assured</h3>
              <p>Every vehicle is inspected for quality and safety before listing</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Best Prices</h3>
              <p>Competitive pricing with flexible financing options available</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Warranty Included</h3>
              <p>Extended warranty options on all vehicles for peace of mind</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3>Trade-In Welcome</h3>
              <p>Get fair value for your current vehicle with our trade-in service</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: '60px 0',
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '16px' }}>
            Ready to Find Your Perfect Car?
          </h2>
          <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '32px' }}>
            Browse our extensive collection of quality vehicles today
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link 
              to="/inventory" 
              className="btn btn-lg" 
              style={{ background: 'white', color: 'var(--primary)', fontWeight: '600' }}
            >
              Browse Inventory
            </Link>
            <Link 
              to="/contact" 
              className="btn btn-lg" 
            