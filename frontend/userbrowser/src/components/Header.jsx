import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function Header() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout, favorites } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <>
      {/* Top Banner */}
      <div className="header-top">
        <div className="container">
          <div className="header-top-links">
            <Link to="/inventory">Browse Cars</Link>
            <Link to="/inventory?type=Electric">Electric Vehicles</Link>
            <Link to="/contact">Sell Your Car</Link>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Link to="/favorites" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill={favorites.length > 0 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              Saved ({favorites.length})
            </Link>
            {user ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px',
                    background: 'rgba(255,255,255,0.15)',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '13px'
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  {user.firstName}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {showUserMenu && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '8px',
                    background: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                    minWidth: '180px',
                    zIndex: 1000
                  }}>
                    <Link to="/favorites" onClick={() => setShowUserMenu(false)} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 16px',
                      color: '#374151',
                      textDecoration: 'none',
                      fontSize: '14px',
                      borderBottom: '1px solid #e5e7eb'
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                      My Saved
                    </Link>
                    <button onClick={handleLogout} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 16px',
                      color: '#dc2626',
                      fontSize: '14px',
                      background: 'none',
                      border: 'none',
                      width: '100%',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: '0 0 8px 8px'
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                      </svg>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" style={{ color: 'white', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
                </svg>
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header" style={{ boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.1)' : 'var(--shadow)' }}>
        <div className="header-main">
          <div className="container">
            {/* Logo */}
            <Link to="/" className="logo">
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
            <nav className="main-nav">
              <NavLink 
                to="/inventory" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Browse All
              </NavLink>
              <NavLink 
                to="/inventory?type=Used" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Used Cars
              </NavLink>
              <NavLink 
                to="/inventory?type=New" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                New Cars
              </NavLink>
              <NavLink 
                to="/inventory?type=Electric" 
                className={({ isActive }) => `nav-link electric ${isActive ? 'active' : ''}`}
              >
                Electric
              </NavLink>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Contact
              </NavLink>
            </nav>

            {/* Header Actions */}
            <div className="header-actions">
              <Link to="/inventory" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                Search
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setShowMobileMenu(true)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: 'var(--gray-700)'
              }}
              className="mobile-toggle"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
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
            <Link to="/" className="logo" style={{ fontSize: '20px' }}>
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
            <NavLink to="/inventory" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              Browse Inventory
            </NavLink>
            <NavLink to="/inventory?type=Used" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              Used Cars
            </NavLink>
            <NavLink to="/inventory?type=New" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              New Cars
            </NavLink>
            <NavLink to="/inventory?type=Electric" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              Electric Vehicles
            </NavLink>
            <NavLink to="/favorites" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              My Saved ({favorites.length})
            </NavLink>
            <NavLink to="/contact" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
              Contact Us
            </NavLink>
            {user ? (
              <button onClick={handleLogout} style={{ padding: '12px 0', color: '#dc2626', fontSize: '16px', fontWeight: '500', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>
                Sign Out
              </button>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
                  Sign In
                </NavLink>
                <NavLink to="/register" onClick={() => setShowMobileMenu(false)} style={{ padding: '12px 0', color: 'var(--gray-800)', fontSize: '16px', fontWeight: '500', textDecoration: 'none' }}>
                  Create Account
                </NavLink>
              </>
            )}
          </nav>
        </div>
      )}
      
      <style>{`
        @media (max-width: 768px) {
          .main-nav, .header-actions {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}

export default Header;
