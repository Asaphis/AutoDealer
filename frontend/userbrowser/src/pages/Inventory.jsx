import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';
import { vehicleAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

function Inventory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToFavorites, removeFromFavorites, fetchFavorites, favorites } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState({
    make: searchParams.get('make') || '',
    model: searchParams.get('model') || '',
    vehicleType: searchParams.get('type') || searchParams.get('vehicleType') || '',
    yearMin: searchParams.get('yearMin') || '',
    yearMax: searchParams.get('yearMax') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    fuelType: searchParams.get('fuelType') || '',
    transmission: searchParams.get('transmission') || '',
    mileageMax: searchParams.get('mileageMax') || '',
    status: searchParams.get('status') || 'available',
    search: searchParams.get('search') || '',
    sortBy: searchParams.get('sortBy') || 'createdAt',
    sortOrder: searchParams.get('sortOrder') || 'DESC',
    featured: searchParams.get('featured') || ''
  });
  
  const [page, setPage] = useState(1);
  const [expandedSections, setExpandedSections] = useState({
    bodyType: true,
    price: true,
    year: true,
    mileage: true,
    fuelType: true,
    transmission: true
  });

  useEffect(() => {
    loadVehicles();
    if (localStorage.getItem('token')) {
      fetchFavorites();
    }
  }, [searchParams, page]);

  const loadVehicles = async () => {
    setLoading(true);
    try {
      const params = { ...filters, page, limit: 12 };
      Object.entries(params).forEach(([key, value]) => {
        if (!value) delete params[key];
      });
      
      const response = await vehicleAPI.getAll(params);
      setVehicles(response.data.vehicles || []);
      setPagination(response.data.pagination || {});
    } catch (error) {
      console.error('Failed to load vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name, value) => {
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
    setPage(1);
    setShowFilters(false);
  };

  const clearFilters = () => {
    const defaultFilters = {
      make: '',
      model: '',
      vehicleType: '',
      yearMin: '',
      yearMax: '',
      priceMin: '',
      priceMax: '',
      fuelType: '',
      transmission: '',
      mileageMax: '',
      status: 'available',
      search: '',
      sortBy: 'createdAt',
      sortOrder: 'DESC',
      featured: ''
    };
    setFilters(defaultFilters);
    setSearchParams({});
    setPage(1);
  };

  const handleSort = (e) => {
    const [sortBy, sortOrder] = e.target.value.split('-');
    const newFilters = { ...filters, sortBy, sortOrder };
    setFilters(newFilters);
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
    setPage(1);
  };

  const vehicleTypes = [
    { value: 'Car', label: 'Cars', count: vehicles.filter(v => v.vehicleType === 'Car').length },
    { value: 'SUV', label: 'SUVs', count: vehicles.filter(v => v.vehicleType === 'SUV').length },
    { value: 'Truck', label: 'Trucks', count: vehicles.filter(v => v.vehicleType === 'Truck').length },
    { value: 'Van', label: 'Vans', count: vehicles.filter(v => v.vehicleType === 'Van').length },
    { value: 'Motorcycle', label: 'Motorcycles', count: vehicles.filter(v => v.vehicleType === 'Motorcycle').length },
    { value: 'Electric', label: 'Electric', count: vehicles.filter(v => v.vehicleType === 'Electric').length }
  ];

  const makes = [
    'Toyota', 'Honda', 'BMW', 'Ford', 'Mercedes-Benz', 'Tesla', 
    'Audi', 'Chevrolet', 'Nissan', 'Hyundai', 'Lexus', 'Porsche',
    'Volkswagen', 'Subaru', 'Mazda', 'Jeep', 'Kia', 'Dodge'
  ];

  const fuelTypes = ['gasoline', 'diesel', 'electric', 'hybrid', 'petrol'];
  const transmissions = ['automatic', 'manual', 'semi-automatic', 'cvt'];

  const sortOptions = [
    { value: 'createdAt-DESC', label: 'Newest First' },
    { value: 'createdAt-ASC', label: 'Oldest First' },
    { value: 'price-ASC', label: 'Price: Low to High' },
    { value: 'price-DESC', label: 'Price: High to Low' },
    { value: 'year-DESC', label: 'Year: Newest' },
    { value: 'year-ASC', label: 'Year: Oldest' },
    { value: 'mileage-ASC', label: 'Mileage: Lowest' },
    { value: 'mileage-DESC', label: 'Mileage: Highest' }
  ];

  const currentSortLabel = sortOptions.find(opt => 
    opt.value === `${filters.sortBy}-${filters.sortOrder}`)?.label || 'Newest First';

  return (
    <section className="inventory-page">
      <div className="container">
        <div className="inventory-header">
          <h1 className="inventory-title">Browse Our Inventory</h1>
          <p className="inventory-count">
            {pagination.total || 0} vehicles available
            {filters.make && ` • ${filters.make}`}
            {filters.vehicleType && ` • ${filters.vehicleType}`}
          </p>
        </div>

        <div className="inventory-layout">
          {/* Sidebar Filters */}
          <aside className={`filters-sidebar ${showFilters ? 'open' : ''}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Filters</h3>
              <span className="filter-clear" onClick={clearFilters}>Clear All</span>
            </div>

            {/* Search */}
            <div className="filter-section">
              <input
                type="text"
                className="form-control"
                placeholder="Search vehicles..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
              />
            </div>

            {/* Body Type */}
            <div className="filter-section">
              <div className="collapsible-header open" onClick={() => toggleSection('bodyType')}>
                <h4>Body Type</h4>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <div className={`collapsible-content ${expandedSections.bodyType ? '' : 'collapsed'}`}>
                <div className="filter-options">
                  {vehicleTypes.map(type => (
                    <label key={type.value} className="filter-option" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={filters.vehicleType === type.value}
                        onChange={() => handleFilterChange('vehicleType', filters.vehicleType === type.value ? '' : type.value)}
                      />
                      <span>{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Make */}
            <div className="filter-section">
              <div className="collapsible-header open" onClick={() => {}}>
                <h4>Make</h4>
              </div>
              <select
                className="form-control"
                value={filters.make}
                onChange={(e) => handleFilterChange('make', e.target.value)}
              >
                <option value="">All Makes</option>
                {makes.map(make => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="filter-section">
              <div className="collapsible-header open" onClick={() => toggleSection('price')}>
                <h4>Price Range</h4>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <div className={`collapsible-content ${expandedSections.price ? '' : 'collapsed'}`}>
                <div className="price-range">
                  <input
                    type="number"
                    className="price-input"
                    placeholder="Min"
                    value={filters.priceMin}
                    onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                  />
                  <input
                    type="number"
                    className="price-input"
                    placeholder="Max"
                    value={filters.priceMax}
                    onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Year */}
            <div className="filter-section">
              <div className="collapsible-header open" onClick={() => toggleSection('year')}>
                <h4>Year</h4>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <div className={`collapsible-content ${expandedSections.year ? '' : 'collapsed'}`}>
                <div className="price-range">
                  <select
                    className="form-control"
                    value={filters.yearMin}
                    onChange={(e) => handleFilterChange('yearMin', e.target.value)}
                  >
                    <option value="">Min Year</option>
                    {Array.from({ length: 25 }, (_, i) => new Date().getFullYear() - i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                  <select
                    className="form-control"
                    value={filters.yearMax}
                    onChange={(e) => handleFilterChange('yearMax', e.target.value)}
                  >
                    <option value="">Max Year</option>
                    {Array.from({ length: 25 }, (_, i) => new Date().getFullYear() - i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Mileage */}
            <div className="filter-section">
              <div className="collapsible-header open" onClick={() => toggleSection('mileage')}>
                <h4>Mileage</h4>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <div className={`collapsible-content ${expandedSections.mileage ? '' : 'collapsed'}`}>
                <select
                  className="form-control"
                  value={filters.mileageMax}
                  onChange={(e) => handleFilterChange('mileageMax', e.target.value)}
                >
                  <option value="">Any Mileage</option>
                  <option value="10000">Under 10,000 mi</option>
                  <option value="20000">Under 20,000 mi</option>
                  <option value="30000">Under 30,000 mi</option>
                  <option value="50000">Under 50,000 mi</option>
                  <option value="75000">Under 75,000 mi</option>
                  <option value="100000">Under 100,000 mi</option>
                </select>
              </div>
            </div>

            {/* Fuel Type */}
            <div className="filter-section">
              <div className="collapsible-header open" onClick={() => toggleSection('fuelType')}>
                <h4>Fuel Type</h4>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <div className={`collapsible-content ${expandedSections.fuelType ? '' : 'collapsed'}`}>
                <div className="filter-options">
                  {fuelTypes.map(type => (
                    <label key={type} className="filter-option" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={filters.fuelType === type}
                        onChange={() => handleFilterChange('fuelType', filters.fuelType === type ? '' : type)}
                      />
                      <span style={{ textTransform: 'capitalize' }}>{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Transmission */}
            <div className="filter-section">
              <div className="collapsible-header open" onClick={() => toggleSection('transmission')}>
                <h4>Transmission</h4>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <div className={`collapsible-content ${expandedSections.transmission ? '' : 'collapsed'}`}>
                <div className="filter-options">
                  {transmissions.map(type => (
                    <label key={type} className="filter-option" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={filters.transmission === type}
                        onChange={() => handleFilterChange('transmission', filters.transmission === type ? '' : type)}
                      />
                      <span style={{ textTransform: 'capitalize' }}>{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <button className="btn btn-primary btn-block" onClick={applyFilters}>
              Apply Filters
            </button>
          </aside>

          {/* Main Content */}
          <div className="inventory-content">
            {/* Toolbar */}
            <div className="inventory-toolbar">
              <div className="toolbar-left">
                <button 
                  className="btn-icon mobile-filter-toggle"
                  onClick={() => setShowFilters(!showFilters)}
                  style={{ display: 'none' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  Filters
                </button>
                
                <select className="sort-select" value={`${filters.sortBy}-${filters.sortOrder}`} onChange={handleSort}>
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="view-toggle">
                <button
                  className={`btn-icon ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  title="Grid View"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="7" height="7" x="3" y="3" rx="1" />
                    <rect width="7" height="7" x="14" y="3" rx="1" />
                    <rect width="7" height="7" x="14" y="14" rx="1" />
                    <rect width="7" height="7" x="3" y="14" rx="1" />
                  </svg>
                </button>
                <button
                  className={`btn-icon ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  title="List View"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="8" x2="21" y1="6" y2="6" />
                    <line x1="8" x2="21" y1="12" y2="12" />
                    <line x1="8" x2="21" y1="18" y2="18" />
                    <line x1="3" x2="3.01" y1="6" y2="6" />
                    <line x1="3" x2="3.01" y1="12" y2="12" />
                    <line x1="3" x2="3.01" y1="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Active Filters */}
            {(filters.make || filters.vehicleType || filters.priceMax || filters.yearMin || filters.fuelType) && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {filters.make && (
                  <span className="filter-tag active">
                    {filters.make}
                    <button onClick={() => handleFilterChange('make', '')} style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '4px' }}>×</button>
                  </span>
                )}
                {filters.vehicleType && (
                  <span className="filter-tag active">
                    {filters.vehicleType}
                    <button onClick={() => handleFilterChange('vehicleType', '')} style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '4px' }}>×</button>
                  </span>
                )}
                {filters.priceMax && (
                  <span className="filter-tag active">
                    Under ${parseInt(filters.priceMax).toLocaleString()}
                    <button onClick={() => handleFilterChange('priceMax', '')} style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '4px' }}>×</button>
                  </span>
                )}
                {filters.yearMin && (
                  <span className="filter-tag active">
                    {filters.yearMin}+
                    <button onClick={() => handleFilterChange('yearMin', '')} style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '4px' }}>×</button>
                  </span>
                )}
                {filters.fuelType && (
                  <span className="filter-tag active">
                    {filters.fuelType}
                    <button onClick={() => handleFilterChange('fuelType', '')} style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '4px' }}>×</button>
                  </span>
                )}
                <span className="filter-clear" onClick={clearFilters} style={{ alignSelf: 'center' }}>Clear All</span>
              </div>
            )}

            {/* Vehicle Grid */}
            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
              </div>
            ) : vehicles.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🚗</div>
                <h3>No vehicles found</h3>
                <p>Try adjusting your filters or search criteria</p>
                <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className={`vehicle-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                  {vehicles.map(vehicle => (
                    <VehicleCard 
                      key={vehicle.id} 
                      vehicle={vehicle} 
                      viewMode={viewMode}
                      isFavorite={favorites.includes(vehicle.id)}
                      onToggleFavorite={() => {
                        if (favorites.includes(vehicle.id)) {
                          removeFromFavorites(vehicle.id);
                        } else {
                          addToFavorites(vehicle.id);
                        }
                      }}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div className="pagination">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => setPage(page - 1)}
                      disabled={page === 1}
                    >
                      Previous
                    </button>
                    {Array.from({ length: Math.min(pagination.pages, 5) }, (_, i) => {
                      const start = Math.max(1, page - 2);
                      const p = start + i;
                      if (p > pagination.pages) return null;
                      return (
                        <button
                          key={p}
                          className={`page-btn ${p === page ? 'active' : ''}`}
                          onClick={() => setPage(p)}
                        >
                          {p}
                        </button>
                      );
                    })}
                    <button 
                      className="btn btn-secondary"
                      onClick={() => setPage(page + 1)}
                      disabled={page === pagination.pages}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .mobile-filter-toggle {
            display: flex !important;
            align-items: center;
            gap: 6px;
          }
        }
      `}</style>
    </section>
  );
}

export default Inventory;
