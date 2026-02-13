const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vehicle = sequelize.define('Vehicle', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  vin: {
    type: DataTypes.STRING(17),
    allowNull: false,
    unique: true,
    validate: {
      len: [17, 17]
    }
  },
  make: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  model: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1900,
      max: 2030
    }
  },
  mileage: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  engine: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  fuelType: {
    type: DataTypes.ENUM('gasoline', 'diesel', 'electric', 'hybrid', 'petrol', 'lpg', 'cng'),
    defaultValue: 'gasoline'
  },
  transmission: {
    type: DataTypes.ENUM('automatic', 'manual', 'semi-automatic', 'cvt'),
    defaultValue: 'automatic'
  },
  color: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD'
  },
  vehicleType: {
    type: DataTypes.ENUM('car', 'truck', 'motorcycle', 'electric', 'heavy', 'suv', 'van', 'Coupe', 'Sedan', 'Hatchback', 'Wagon', 'Convertible', 'SUV', 'Pickup'),
    defaultValue: 'car'
  },
  status: {
    type: DataTypes.ENUM('available', 'sold', 'reserved', 'pending'),
    defaultValue: 'available'
  },
  location: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  features: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  photos: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  featured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  viewCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  inquiryCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  slug: {
    type: DataTypes.STRING(300),
    allowNull: true,
    unique: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  publishedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'vehicles',
  indexes: [
    { fields: ['make', 'model'] },
    { fields: ['year'] },
    { fields: ['price'] },
    { fields: ['vehicleType'] },
    { fields: ['status'] },
    { fields: ['vin'] },
    { fields: ['slug'] }
  ]
});

module.exports = Vehicle;
