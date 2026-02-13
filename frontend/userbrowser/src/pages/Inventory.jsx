import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';
import { vehicleAPI } from '../utils/api';

function Inventory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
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
    status: 'available',
    search: searchParams.get('search') || ''
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadVehicles();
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

  const applyFilters = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      make: '',
      model: '',
      vehicleType: '',
      yearMin: '',
      yearMax: '',
      priceMin: '',
      priceMax: '',
      fuelType: '',
      transmission: '',
      status: 'available',
      search: ''
    });
    setSearchParams({});
    setPage(1);
  };

  const vehicleTypes = ['Sedan', 'SUV', 'Truck', 'Electric', 'Motorcycle', 'Van', 'Convertible', 'Pickup'];
  const makes = ['Toyota', 'Honda', 'BMW', 'Ford', 'Tesla', 'Chevrolet', 'Mercedes-Benz', 'Harley-Davidson', 'Yamaha', 'Porsche', 'Lucid', 'Freightliner'];
  const fuelTypes = ['gasoline', 'diesel', 'electric', 'hybrid'];
  const transmissions = ['automatic', 'manual', 'semi-automatic'];

  return (
    <section className="page">
      <div className="container">
        <h1 className="section-title">Browse Our Inventory</h1>
        <p className="section-subtitle">
          {pagination.total || 0} vehicles available
        </p>

        {/* Filters */}
        <div className="filters-section" style={{ marginBottom: '32px' }}>
          <div className="filters-content">
            <select 
              className="form-control"
              style={{ width: 'auto' }}
              value={filters.make}
              onChange={(e) => handleFilterChange('make', e.target.value)}
            >
              <option value="">All Makes</option>
              {makes.map(make => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>

            <select 
              className="form-control"
              style={{ width: 'auto' }}
              value={filters.vehicleType}
              onChange={(e) => handleFilterChange('vehicleType', e.target.value)}
            >
              <option value="">All Types</option>
              {vehicleTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <select 
              className="form-control"
              style={{ width: 'auto' }}
              value={filters.fuelType}
              onChange={(e) => handleFilterChange('fuelType', e.target.value)}
            >
              <option value="">All Fuel Types</option>
              {fuelTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <select 
              className="form-control"
              style={{ width: 'auto' }}
              value={filters.transmission}
              onChange={(e) => handleFilterChange('transmission', e.target.value)}
            >
              <option value="">All Transmissions</option>
              {transmissions.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <input
              type="text"
              className="form-control"
              placeholder="Search..."
              style={{ width: 'auto' }}
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />

            <button className="btn btn-primary" onClick={applyFilters}>
              Apply Filters
            </button>
            <button className="btn btn-secondary" onClick={clearFilters}>
              Clear All
            </button>
          </div>
        </div>

        {/* Vehicle Grid */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : vehicles.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h3>No vehicles found</h3>
            <p style={{ color: 'var(--gray-500)', marginTop: '8px' }}>
              Try adjusting your filters or search criteria
            </p>
            <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="vehicle-grid">
              {vehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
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
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    className={`page-btn ${p === page ? 'active' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                ))}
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
    </section>
  );
}

export default Inventory;
