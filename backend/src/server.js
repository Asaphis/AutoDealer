require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./config/database');
const { Admin, Branding, Vehicle, User } = require('./models');

// Import routes
const authRoutes = require('./routes/authRoutes');
const userAuthRoutes = require('./routes/userAuthRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const brandingRoutes = require('./routes/brandingRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userAuthRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/branding', brandingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Database connection and server start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected.');
    
    // Sync models - force: true drops and recreates tables
    await sequelize.sync({ force: true });
    console.log('Tables created.');
    
    // Create default admin
    await Admin.create({
      email: 'asaphis.org@gmail.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'super_admin'
    });
    console.log('Admin user created: asaphis.org@gmail.com / admin123');
    
    // Create demo user
    await User.create({
      email: 'demo@example.com',
      password: 'demo123',
      firstName: 'Demo',
      lastName: 'User',
      phone: '+1234567890'
    });
    console.log('Demo user created: demo@example.com / demo123');
    
    // Create default branding
    await Branding.create({
      dealerName: 'AutoDealer Pro',
      primaryColor: '#2563eb',
      secondaryColor: '#1e40af',
      accentColor: '#3b82f6',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      contactEmail: 'sales@autodealerpro.com',
      contactPhone: '+1 (800) 555-0123',
      contactAddress: '123 Auto Drive, Los Angeles, CA 90001',
      metaTitle: 'AutoDealer Pro - Quality Pre-Owned Vehicles',
      metaDescription: 'Discover quality pre-owned and new vehicles at great prices. Browse our extensive inventory of cars, SUVs, trucks, and more.',
      currency: 'USD',
      currencySymbol: '$',
      isDefault: true
    });
    console.log('Default branding created.');
    
    // Seed sample vehicles if requested
    if (process.env.SEED_DATA === 'true') {
      console.log('Seeding sample vehicles...');
      const { seedVehicles } = require('./seedData');
      await seedVehicles();
      console.log('Sample vehicles seeded.');
    }
    
    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on port ${PORT}`);
      console.log(`📡 API: http://localhost:${PORT}/api`);
      console.log(`🔑 Admin Login: http://localhost:5174/login`);
      console.log(`🌐 Frontend: http://localhost:5173`);
      console.log('\nTo seed sample data, set SEED_DATA=true in .env file\n');
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
