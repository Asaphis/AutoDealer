import { useState } from 'react';
import { inquiryAPI } from '../utils/api';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    inquiryType: 'general'
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inquiryAPI.submit(formData);
      setSubmitStatus({ success: true, message: 'Message sent successfully! We will contact you soon.' });
      setFormData({ name: '', email: '', phone: '', message: '', inquiryType: 'general' });
    } catch (error) {
      setSubmitStatus({ success: false, message: error.message || 'Failed to send message. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="page">
      <div className="container">
        <h1 className="section-title">Contact Us</h1>
        <p className="section-subtitle">Get in touch with our team for any questions or inquiries</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', marginTop: '40px' }}>
          {/* Contact Info */}
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>
              Get in Touch
            </h2>

            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                📍 Address
              </h3>
              <p style={{ color: 'var(--gray-600)' }}>
                123 Auto Drive<br />
                Los Angeles, CA 90001<br />
                United States
              </p>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                📞 Phone
              </h3>
              <p style={{ color: 'var(--gray-600)' }}>
                Sales: +1-800-AUTO-PRO<br />
                Support: +1-800-AUTO-SUP<br />
                Hours: Mon-Sat 9AM-7PM
              </p>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                ✉️ Email
              </h3>
              <p style={{ color: 'var(--gray-600)' }}>
                Sales: sales@autodealerpro.com<br />
                Support: support@autodealerpro.com
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>
                Follow Us
              </h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a href="#" className="btn btn-secondary">Facebook</a>
                <a href="#" className="btn btn-secondary">Instagram</a>
                <a href="#" className="btn btn-secondary">Twitter</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="inquiry-form">
            <h3>Send us a Message</h3>
            <p style={{ color: 'var(--gray-500)', fontSize: '14px', marginBottom: '20px' }}>
              Fill out the form below and we'll get back to you within 24 hours.
            </p>

            {submitStatus && (
              <div className={`alert ${submitStatus.success ? 'alert-success' : 'alert-error'}`}>
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group-full">
                  <label className="form-control">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group-full">
                  <label className="form-control">Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group-full">
                  <label className="form-control">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group-full">
                <label className="form-control">Inquiry Type</label>
                <select
                  name="inquiryType"
                  className="form-control"
                  value={formData.inquiryType}
                  onChange={handleChange}
                >
                  <option value="general">General Inquiry</option>
                  <option value="test_drive">Request Test Drive</option>
                  <option value="financing">Financing Question</option>
                  <option value="trade_in">Trade-In Question</option>
                </select>
              </div>

              <div className="form-group-full">
                <label className="form-control">Message *</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg" 
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div style={{ marginTop: '60px', borderRadius: '12px', overflow: 'hidden', height: '400px', background: 'var(--gray-200)' }}>
          <div style={{ 
            width: '100%', 
            height: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            background: 'linear-gradient(135deg, var(--gray-200) 0%, var(--gray-300) 100%)'
          }}>
            <div style={{ textAlign: 'center', color: 'var(--gray-500)' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
              <p>Map would be displayed here</p>
              <p style={{ fontSize: '14px' }}>Integration with Google Maps API available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
