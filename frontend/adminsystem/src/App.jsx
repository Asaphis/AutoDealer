import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { useState, createContext, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('adminToken'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (localStorage.getItem('adminToken')) {
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }
    
    localStorage.setItem('adminToken', data.data.token);
    setToken(data.data.token);
    setUser(data.data.admin);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
    setUser(null);
  };

  const value = { user, token, login, logout, loading, setLoading };

  return (
    <AuthContext.Provider value={value}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={<PrivateRoutes />} />
      </Routes>
    </AuthContext.Provider>
  );
}

function PrivateRoutes() {
  const { token, loading } = useAuth();
  
  if (loading) {
    return <LoadingScreen />;
  }
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return <AdminLayout />;
}

function LoadingScreen() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      background: 'var(--gray-100)'
    }}>
      <div className="spinner" style={{ marginBottom: '16px' }}></div>
      <p style={{ color: 'var(--gray-500)' }}>Loading...</p>
    </div>
  );
}

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-logo">
          <h1>AutoDealer Pro</h1>
          <p>Admin Panel</p>
        </div>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@autodealer.com"
              required
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <Link to="/" style={{ color: 'var(--primary)' }}>Back to Website</Link>
        </div>
      </div>
    </div>
  );
}

function AdminLayout() {
  const { logout, user } = useAuth();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">AutoDealer Pro</div>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <div className="nav-section-title">Overview</div>
            <Link to="/dashboard" className="nav-item">Dashboard</Link>
          </div>
          
          <div className="nav-section">
            <div className="nav-section-title">Inventory</div>
            <Link to="/vehicles" className="nav-item">Vehicles</Link>
            <Link to="/vehicles/new" className="nav-item">Add Vehicle</Link>
          </div>
          
          <div className="nav-section">
            <div className="nav-section-title">Communication</div>
            <Link to="/inquiries" className="nav-item">Inquiries</Link>
          </div>
          
          <div className="nav-section">
            <div className="nav-section-title">Settings</div>
            <Link to="/branding" className="nav-item">Branding</Link>
          </div>
          
          <div className="nav-section" style={{ marginTop: 'auto' }}>
            <Link to="/" className="nav-item">View Website</Link>
            <button className="nav-item" onClick={logout} style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}>
              Logout
            </button>
          </div>
        </nav>
      </aside>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicles/new" element={<VehicleForm />} />
          <Route path="/vehicles/:id/edit" element={<VehicleForm />} />
          <Route path="/inquiries" element={<Inquiries />} />
          <Route path="/branding" element={<Branding />} />
        </Routes>
      </main>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [vehicleRes, inquiryRes] = await Promise.all([
        fetch('/api/vehicles/stats').then(r => r.json()),
        fetch('/api/inquiries/stats').then(r => r.json())
      ]);
      
      setStats({
        vehicles: vehicleRes.data,
        inquiries: inquiryRes.data
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
      // Set empty stats
      setStats({
        vehicles: { byStatus: [], totalViews: 0 },
        inquiries: { byStatus: [], new: 0 }
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen />;

  const totalVehicles = stats?.vehicles?.byStatus?.reduce((sum, s) => sum + parseInt(s.count || 0), 0) || 0;
  const availableVehicles = stats?.vehicles?.byStatus?.find(s => s.status === 'available')?.count || 0;
  const newInquiries = stats?.inquiries?.new || 0;
  const totalViews = stats?.vehicles?.totalViews || 0;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">Vehicles</div>
          <div className="stat-value">{totalVehicles}</div>
          <div className="stat-label">Total Vehicles</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">Available</div>
          <div className="stat-value">{availableVehicles}</div>
          <div className="stat-label">Available</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon yellow">Inquiries</div>
          <div className="stat-value">{newInquiries}</div>
          <div className="stat-label">New Inquiries</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red">Views</div>
          <div className="stat-value">{totalViews}</div>
          <div className="stat-label">Total Views</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Vehicles by Status</h3>
          </div>
          <div>
            {stats?.vehicles?.byStatus?.length > 0 ? (
              stats.vehicles.byStatus.map(status => (
                <div key={status.status} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--gray-200)' }}>
                  <span style={{ textTransform: 'capitalize' }}>{status.status}</span>
                  <span className={`badge badge-${status.status === 'available' ? 'success' : status.status === 'sold' ? 'danger' : 'warning'}`}>
                    {status.count}
                  </span>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--gray-500)', textAlign: 'center', padding: '20px' }}>No data available</p>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Inquiries by Status</h3>
          </div>
          <div>
            {stats?.inquiries?.byStatus?.length > 0 ? (
              stats.inquiries.byStatus.map(status => (
                <div key={status.status} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--gray-200)' }}>
                  <span style={{ textTransform: 'capitalize' }}>{status.status}</span>
                  <span className={`badge badge-${status.status === 'new' ? 'info' : status.status === 'closed' ? 'success' : 'warning'}`}>
                    {status.count}
                  </span>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--gray-500)', textAlign: 'center', padding: '20px' }}>No data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const response = await fetch('/api/vehicles?limit=100');
      const data = await response.json();
      setVehicles(data.data?.vehicles || []);
    } catch (error) {
      console.error('Failed to load vehicles:', error);
      setVehicles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    
    try {
      await fetch(`/api/vehicles/${id}`, { method: 'DELETE' });
      setVehicles(vehicles.filter(v => v.id !== id));
    } catch (error) {
      alert('Failed to delete vehicle');
    }
  };

  const filteredVehicles = vehicles.filter(v =>
    `${v.make} ${v.model}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingScreen />;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Vehicles</h1>
        <Link to="/vehicles/new" className="btn btn-primary">+ Add Vehicle</Link>
      </div>

      <div className="card">
        <div className="filters-bar">
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search vehicles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredVehicles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">Vehicles</div>
            <p>{vehicles.length === 0 ? 'No vehicles yet. Add your first vehicle!' : 'No vehicles match your search'}</p>
            <Link to="/vehicles/new" className="btn btn-primary" style={{ marginTop: '16px' }}>Add Vehicle</Link>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>VIN</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Views</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVehicles.map(vehicle => (
                  <tr key={vehicle.id}>
                    <td>
                      <strong>{vehicle.year} {vehicle.make} {vehicle.model}</strong>
                      <div style={{ fontSize: '12px', color: 'var(--gray-500)' }}>{vehicle.vehicleType}</div>
                    </td>
                    <td style={{ fontFamily: 'monospace' }}>{vehicle.vin}</td>
                    <td>${vehicle.price?.toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-${vehicle.status === 'available' ? 'success' : vehicle.status === 'sold' ? 'danger' : 'warning'}`}>
                        {vehicle.status}
                      </span>
                    </td>
                    <td>{vehicle.viewCount || 0}</td>
                    <td>
                      <div className="action-btns">
                        <Link to={`/vehicles/${vehicle.id}/edit`} className="icon-btn edit" title="Edit">Edit</Link>
                        <button className="icon-btn delete" title="Delete" onClick={() => handleDelete(vehicle.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function VehicleForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    vin: '', make: '', model: '', year: '', mileage: '', engine: '',
    fuelType: 'gasoline', transmission: 'automatic', color: '', price: '',
    currency: 'USD', vehicleType: 'Cars', status: 'available',
    location: '', city: '', country: '', description: '',
    features: [], photos: [], featured: false
  });

  useEffect(() => {
    if (isEdit) {
      loadVehicle();
    }
  }, [id]);

  const loadVehicle = async () => {
    try {
      const response = await fetch(`/api/vehicles/${id}`);
      const data = await response.json();
      if (data.data?.vehicle) {
        setFormData(data.data.vehicle);
      }
    } catch (error) {
      console.error('Failed to load vehicle:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const url = isEdit ? `/api/vehicles/${id}` : '/api/vehicles';
      const method = isEdit ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) throw new Error('Failed to save vehicle');
      
      alert(isEdit ? 'Vehicle updated!' : 'Vehicle created!');
      window.location.href = '/vehicles';
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const vehicleTypes = ['Cars', 'Vans', 'Bikes', 'Motorhomes', 'Caravans', 'Trucks', 'Farm', 'Electric bikes', 'Classic', 'Electric'];
  const fuelTypes = ['gasoline', 'diesel', 'electric', 'hybrid', 'petrol'];
  const transmissions = ['automatic', 'manual', 'semi-automatic', 'cvt'];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{isEdit ? 'Edit Vehicle' : 'Add New Vehicle'}</h1>
        <Link to="/vehicles" className="btn btn-secondary">Back</Link>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '16px' }}>Basic Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>VIN *</label>
              <input type="text" className="form-control" value={formData.vin} onChange={(e) => setFormData({...formData, vin: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Make *</label>
              <input type="text" className="form-control" value={formData.make} onChange={(e) => setFormData({...formData, make: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Model *</label>
              <input type="text" className="form-control" value={formData.model} onChange={(e) => setFormData({...formData, model: e.target.value})} required />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Year *</label>
              <input type="number" className="form-control" value={formData.year} onChange={(e) => setFormData({...formData, year: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Mileage</label>
              <input type="number" className="form-control" value={formData.mileage} onChange={(e) => setFormData({...formData, mileage: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Price *</label>
              <input type="number" className="form-control" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Vehicle Type</label>
              <select className="form-control" value={formData.vehicleType} onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}>
                {vehicleTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Fuel Type</label>
              <select className="form-control" value={formData.fuelType} onChange={(e) => setFormData({...formData, fuelType: e.target.value})}>
                {fuelTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Transmission</label>
              <select className="form-control" value={formData.transmission} onChange={(e) => setFormData({...formData, transmission: e.target.value})}>
                {transmissions.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Color</label>
              <input type="text" className="form-control" value={formData.color} onChange={(e) => setFormData({...formData, color: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Engine</label>
              <input type="text" className="form-control" value={formData.engine} onChange={(e) => setFormData({...formData, engine: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select className="form-control" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Location</label>
              <input type="text" className="form-control" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
            </div>
            <div className="form-group">
              <label>City</label>
              <input type="text" className="form-control" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Country</label>
              <input type="text" className="form-control" value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})} />
            </div>
          </div>
          
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label>Description</label>
            <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
          </div>
          
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label>Photo URL</label>
            <input type="text" className="form-control" value={formData.photos} onChange={(e) => setFormData({...formData, photos: e.target.value.split(',').map(p => p.trim())})} placeholder="URL1, URL2, URL3" />
          </div>
          
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" checked={formData.featured} onChange={(e) => setFormData({...formData, featured: e.target.checked})} />
              Featured Vehicle
            </label>
          </div>
          
          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            {loading ? 'Saving...' : (isEdit ? 'Update Vehicle' : 'Create Vehicle')}
          </button>
        </form>
      </div>
    </div>
  );
}

function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
    try {
      const response = await fetch('/api/inquiries');
      const data = await response.json();
      setInquiries(data.data?.inquiries || []);
    } catch (error) {
      console.error('Failed to load inquiries:', error);
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await fetch(`/api/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      setInquiries(inquiries.map(i => i.id === id ? { ...i, status } : i));
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    
    try {
      await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      setInquiries(inquiries.filter(i => i.id !== id));
    } catch (error) {
      alert('Failed to delete');
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Inquiries</h1>
      </div>

      <div className="card">
        {inquiries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">Inquiries</div>
            <p>No inquiries yet</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Vehicle</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map(inquiry => (
                  <tr key={inquiry.id}>
                    <td>
                      <strong>{inquiry.name}</strong>
                      {inquiry.phone && <div style={{ fontSize: '12px', color: 'var(--gray-500)' }}>{inquiry.phone}</div>}
                    </td>
                    <td>{inquiry.email}</td>
                    <td>
                      {inquiry.vehicle ? `${inquiry.vehicle.year} ${inquiry.vehicle.make} ${inquiry.vehicle.model}` : '-'}
                    </td>
                    <td style={{ textTransform: 'capitalize' }}>{inquiry.inquiryType?.replace('_', ' ')}</td>
                    <td>
                      <select 
                        className="form-control" 
                        value={inquiry.status}
                        onChange={(e) => updateStatus(inquiry.id, e.target.value)}
                        style={{ width: 'auto', padding: '4px 8px' }}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="in_progress">In Progress</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td>{new Date(inquiry.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="icon-btn delete" title="Delete" onClick={() => deleteInquiry(inquiry.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function Branding() {
  const [formData, setFormData] = useState({
    dealerName: '', primaryColor: '#2563eb', secondaryColor: '#1e40af',
    contactEmail: '', contactPhone: '', contactAddress: '', currency: 'USD'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBranding();
  }, []);

  const loadBranding = async () => {
    try {
      const response = await fetch('/api/branding');
      const data = await response.json();
      if (data.data?.branding) {
        setFormData(data.data.branding);
      }
    } catch (error) {
      console.error('Failed to load branding:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await fetch('/api/branding', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      alert('Branding updated!');
    } catch (error) {
      alert('Failed to update branding');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Branding Settings</h1>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '16px' }}>Dealer Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Dealer Name</label>
              <input type="text" className="form-control" value={formData.dealerName} onChange={(e) => setFormData({...formData, dealerName: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Currency</label>
              <select className="form-control" value={formData.currency} onChange={(e) => setFormData({...formData, currency: e.target.value})}>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (Euro)</option>
                <option value="GBP">GBP (Pound)</option>
              </select>
            </div>
          </div>
          
          <h3 style={{ margin: '24px 0 16px' }}>Contact Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Contact Email</label>
              <input type="email" className="form-control" value={formData.contactEmail} onChange={(e) => setFormData({...formData, contactEmail: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Contact Phone</label>
              <input type="text" className="form-control" value={formData.contactPhone} onChange={(e) => setFormData({...formData, contactPhone: e.target.value})} />
            </div>
          </div>
          
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label>Address</label>
            <textarea className="form-control" rows="2" value={formData.contactAddress} onChange={(e) => setFormData({...formData, contactAddress: e.target.value})}></textarea>
          </div>
          
          <h3 style={{ margin: '24px 0 16px' }}>Colors</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Primary Color</label>
              <input type="color" className="form-control" value={formData.primaryColor} onChange={(e) => setFormData({...formData, primaryColor: e.target.value})} style={{ height: '42px', padding: '4px' }} />
            </div>
            <div className="form-group">
              <label>Secondary Color</label>
              <input type="color" className="form-control" value={formData.secondaryColor} onChange={(e) => setFormData({...formData, secondaryColor: e.target.value})} style={{ height: '42px', padding: '4px' }} />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            {loading ? 'Saving...' : 'Save Branding'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
