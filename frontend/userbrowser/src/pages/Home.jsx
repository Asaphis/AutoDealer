import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { vehicleAPI } from '../utils/api';

function Home() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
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
      const response = await vehicleAPI.getAll({ limit: 12, sortBy: 'createdAt', sortOrder: 'DESC' });
      setVehicles(response.data?.vehicles || []);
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

  return (
    <>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
        color: 'white',
        padding: '80px 0',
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
          <div style={{ maxWidth: '700px' }}>
            <h1 style={{ fontSize: '48px', fontWeight: '700', marginBottom: '20px', lineHeight: '1.2' }}>
              Find Your Perfect Car
            </h1>
            <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '32px' }}>
              Discover quality vehicles at great prices. Search thousands of listings.
            </p>
            
            {/* Search Form */}
            <form onSubmit={handleSearch} style={{ 
              background: 'white', 
              borderRadius: '12px', 
              padding: '24px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              alignItems: 'flex-end'
            }}>
              <div style={{ flex: '1 1 180px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#374151' }}>Make</label>
                <input
                  type="text"
                  placeholder="Any Make"
                  value={filters.make}
                  onChange={(e) => handleFilterChange('make', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>
              
              <div style={{ flex: '1 1 180px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#374151' }}>Model</label>
                <input
                  type="text"
                  placeholder="Any Model"
                  value={filters.model}
                  onChange={(e) => handleFilterChange('model', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>
              
              <div style={{ flex: '1 1 120px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#374151' }}>Year From</label>
                <input
                  type="number"
                  placeholder="2020"
                  value={filters.yearMin}
                  onChange={(e) => handleFilterChange('yearMin', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>
              
              <div style={{ flex: '1 1 140px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#374151' }}>Max Price</label>
                <input
                  type="number"
                  placeholder="50000"
                  value={filters.priceMax}
                  onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>
              
              <button type="submit" className="btn" style={{ 
                padding: '14px 32px',
                background: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Discover More From */}
      <section style={{ padding: '60px 0', background: '#f9fafb' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#1a1a2e', marginBottom: '32px', textAlign: 'center' }}>
            Discover More From
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              { title: 'New Arrivals', desc: 'Check out our latest additions', link: '/inventory?sortBy=createdAt', icon: '🆕' },
              { title: 'Featured Vehicles', desc: 'Handpicked quality cars', link: '/inventory?featured=true', icon: '⭐' },
              { title: 'Best Deals', desc: 'Great prices on quality rides', link: '/inventory?priceMax=20000', icon: '💰' },
              { title: 'Low Mileage', desc: 'Find cars with fewer miles', link: '/inventory?mileageMax=30000', icon: '📉' }
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '24px',
                  background: 'white',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: '#1f2937',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '40px' }}>{item.icon}</span>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>{item.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '14px', margin: '4px 0 0' }}>{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lease a Brand New Car */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1a1a2e', marginBottom: '12px' }}>
              Lease a Brand New Car
            </h2>
            <p style={{ color: '#6b7280', fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
              Drive the latest models with flexible lease options. Low monthly payments, maintenance included.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Sedan Lease', price: '$299/mo', desc: 'From compact to luxury' },
              { title: 'SUV Lease', price: '$399/mo', desc: 'Family-friendly options' },
              { title: 'Electric Lease', price: '$449/mo', desc: 'Go green, save more' },
              { title: 'Sports Car', price: '$599/mo', desc: 'Performance & style' }
            ].map((lease, i) => (
              <div key={i} style={{
                padding: '32px',
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>{lease.title}</h3>
                <p style={{ fontSize: '28px', fontWeight: '700', color: '#2563eb', marginBottom: '8px' }}>{lease.price}</p>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '20px' }}>{lease.desc}</p>
                <Link to="/contact" className="btn" style={{ 
                  padding: '12px 24px',
                  background: '#2563eb',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}>
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buying Essentials */}
      <section style={{ padding: '60px 0', background: '#f9fafb' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#1a1a2e', marginBottom: '32px', textAlign: 'center' }}>
            Buying Essentials
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {[
              { title: 'Finance Calculator', desc: 'Calculate your payments', link: '/contact', icon: '🧮' },
              { title: 'Trade-In Value', desc: 'Get value for your car', link: '/contact', icon: '🔄' },
              { title: 'Book Test Drive', desc: 'Schedule a visit', link: '/contact', icon: '🚗' },
              { title: 'Insurance', desc: 'Coverage options', link: '/contact', icon: '🛡️' },
              { title: 'Warranty', desc: 'Protect your purchase', link: '/contact', icon: '📋' },
              { title: 'Delivery', desc: 'Nationwide shipping', link: '/contact', icon: '🚚' }
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '24px',
                  background: 'white',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: '#1f2937',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '36px', marginBottom: '12px' }}>{item.icon}</span>
                <h3 style={{ fontSize: '16px', fontWeight: '600', margin: 0, textAlign: 'center' }}>{item.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '13px', margin: '8px 0 0', textAlign: 'center' }}>{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The Latest From */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#1a1a2e', margin: 0 }}>The Latest From</h2>
            <Link to="/inventory" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500' }}>View All →</Link>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px' }}>
              <div className="spinner" style={{ margin: '0 auto' }}></div>
            </div>
          ) : vehicles.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', background: '#f9fafb', borderRadius: '16px' }}>
              <p style={{ color: '#6b7280', marginBottom: '16px' }}>No vehicles available yet.</p>
              <Link to="/inventory" className="btn btn-primary">Browse Inventory</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {vehicles.slice(0, 8).map((vehicle) => (
                <Link key={vehicle.id} to={`/vehicle/${vehicle.id}`} style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}>
                  <div style={{
                    background: 'white',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ height: '180px', overflow: 'hidden' }}>
                      <img 
                        src={vehicle.photos?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'} 
                        alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: '16px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: '#1a1a2e' }}>
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </h3>
                      <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>
                        {vehicle.mileage?.toLocaleString()} miles • {vehicle.fuelType}
                      </p>
                      <p style={{ fontSize: '20px', fontWeight: '700', color: '#2563eb' }}>
                        ${vehicle.price?.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Browse by Brand */}
      <section style={{ padding: '60px 0', background: '#f9fafb' }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#1a1a2e', marginBottom: '32px', textAlign: 'center' }}>
            Browse by Brand
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
            {['Toyota', 'Honda', 'BMW', 'Ford', 'Mercedes', 'Tesla', 'Audi', 'Chevrolet', 'Nissan', 'Hyundai', 'Lexus', 'Porsche'].map((brand) => (
              <Link
                key={brand}
                to={`/inventory?make=${brand}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '20px',
                  background: 'white',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: '#1f2937',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '32px', marginBottom: '8px' }}>🏁</span>
                <span style={{ fontWeight: '600', fontSize: '14px' }}>{brand}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Follow Us on Social Media */}
      <section style={{ 
        padding: '60px 0', 
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>Follow Us on Social Media</h2>
          <p style={{ opacity: 0.8, marginBottom: '32px' }}>Stay updated with our latest arrivals and deals</p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
            {[
              { name: 'Facebook', icon: '📘', link: '#' },
              { name: 'Instagram', icon: '📷', link: '#' },
              { name: 'Twitter', icon: '🐦', link: '#' },
              { name: 'YouTube', icon: '📺', link: '#' }
            ].map((social, i) => (
              <a
                key={i}
                href={social.link}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '20px 32px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: 'white',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '28px' }}>{social.icon}</span>
                <span style={{ fontSize: '14px', fontWeight: '500' }}>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
