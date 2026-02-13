import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" style={{ color: 'white' }}>
              <div className="logo-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="6" cy="16" r="3" />
                  <circle cx="18" cy="16" r="3" />
                  <path d="M6 16h12M6 16v5a2 2 0 002 2h8a2 2 0 002-2v-5" />
                </svg>
              </div>
              AutoDealer Pro
            </div>
            <p>Your trusted destination for premium vehicles. Quality cars, exceptional service.</p>
          </div>
          
          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/inventory">Inventory</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4>Vehicle Types</h4>
            <ul className="footer-links">
              <li><Link to="/inventory?type=Sedan">Sedans</Link></li>
              <li><Link to="/inventory?type=SUV">SUVs</Link></li>
              <li><Link to="/inventory?type=Truck">Trucks</Link></li>
              <li><Link to="/inventory?type=Electric">Electric</Link></li>
            </ul>
          </div>
          
          <div>
            <h4>Contact</h4>
            <ul className="footer-links">
              <li>123 Auto Drive</li>
              <li>Los Angeles, CA 90001</li>
              <li>Phone: +1-800-AUTO-PRO</li>
              <li>Email: sales@autodealerpro.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AutoDealer Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
