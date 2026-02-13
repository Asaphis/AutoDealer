import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

function Header() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const vehicleTypes = [
    { name: 'Cars', path: '/inventory?type=Cars', color: '#2563eb' },
    { name: 'Vans', path: '/inventory?type=Vans', color: '#7c3aed' },
    { name: 'Bikes', path: '/inventory?type=Bikes', color: '#dc2626' },
    { name: 'Motorhomes', path: '/inventory?type=Motorhomes', color: '#059669' },
    { name: 'Caravans', path: '/inventory?type=Caravans', color: '#d97706' },
    { name: 'Trucks', path: '/inventory?type=Trucks', color: '#475569' },
    { name: 'Farm/Plant', path: '/inventory?type=Farm', color: '#65a30d' },
    { name: 'Electric bikes', path: '/inventory?type=Electric bikes', color: '#0891b2' }
  ];

  return (
    <>
      {/* Top Banner */}
      <div style={{ background: 'var(--primary)', color: 'white', padding: '8px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          {/* Vehicle Type Links */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {vehicleTypes.map((type) => (
              <Link 
                key={type.name}
                to={type.path}
                style={{ 
                  color: 'white', 
                  fontSize: '12px', 
                  fontWeight: '600',
                  textDecoration: 'none',
                  padding: '4px 10px',
                  background: 'rgba(255,255,255,0.15)',
                  borderRadius: '4px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.25)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                }}
              >
                {type.name}
              </Link>
            ))}
          </div>

          {/* User Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Link 
              to="#" 
              style={{ 
                color: 'white', 
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              Saved
            </Link>
            <Link 
              to="#" 
              style={{ 
                color: 'white', 
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
              </svg>
              Sign in
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header" style={{ background: 'white' }}>
        <div className="container header-content">
          {/* Logo */}
          <Link to="/" className="logo" style={{ color: 'var(--primary)' }}>
            <div className="logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="6" cy="16" r="3" />
                <circle cx="18" cy="16" r="3" />
                <path d="M6 16h12M6 16v5a2 2 0 002 2h8a2 2 0 002-2v-5" />
              </svg>
            </div>
            AutoDealer
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav" style={{ display: 'flex', gap: '8px' }}>
            <NavLink 
              to="/inventory?type=Used" 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ 
                padding: '8px 16px', 
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '500',
                color: 'var(--gray-700)',
                textDecoration: 'none'
              }}
            >
              Used cars
            </NavLink>
            <NavLink 
              to="/inventory?type=New" 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ 
                padding: '8px 16px', 
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '500',
                color: 'var(--gray-700)',
                textDecoration: 'none'
              }}
            >
              New cars
            </NavLink>
            <NavLink 
              to="/inventory?type=Electric" 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ 
                padding: '8px 16px', 
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '500',
                color: 'var(--success)',
                textDecoration: 'none'
              }}
            >
              Electric cars
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ 
                padding: '8px 16px', 
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '500',
                color: 'var(--gray-700)',
                textDecoration: 'none'
              }}
            >
              Value your car
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ 
                padding: '8px 16px', 
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '500',
                color: 'var(--gray-700)',
                textDecoration: 'none'
              }}
            >
              Car reviews
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ 
                padding: '8px 16px', 
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '500',
                color: 'var(--gray-700)',
                textDecoration: 'none'
              }}
            >
              Car leasing
            </NavLink>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <Link 
              to="/inventory" 
              className="btn btn-primary"
              style={{ 
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              Search
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: 'var(--gray-700)'
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>

        {/* Secondary Navigation */}
        <div style={{ background: 'var(--gray-50)', borderTop: '1px solid var(--gray-200)', padding: '12px 0' }}>
          <div className="container" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <NavLink 
              to="/inventory" 
              style={{ 
                color: 'var(--gray-700)', 
                fontSize: '14px',
                fontWeight: '500',
                textDecoration: 'none'
              }}
            >
              Buy a car online
            </NavLink>
            <span style={{ color: 'var(--gray-300)' }}>|</span>
            <NavLink 
              to="/contact" 
              style={{ 
                color: 'var(--gray-700)', 
                fontSize: '14px',
                fontWeight: '500',
                textDecoration: 'none'
              }}
            >
              Sell your car
            </NavLink>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'white',
          zIndex: 1000,
          padding: '20px',
          overflowY: 'auto'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <Link to="/" className="logo" style={{ color: 'var(--primary)', fontSize: '20px' }}>
              AutoDealer
            </Link>
            <button 
              onClick={() => setShowMobileMenu(false)}
              style={{ background: 'none', border: 'none', fontSize: '32px', cursor: 'pointer', color: 'var(--gray-700)' }}
            >
              ×
            </button>
          </div>
          
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <NavLink to="/inventory" style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              Used cars
            </NavLink>
            <NavLink to="/inventory" style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              New cars
            </NavLink>
            <NavLink to="/inventory" style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              Electric cars
            </NavLink>
            <NavLink to="/contact" style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500