const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Branding = sequelize.define('Branding', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  dealerName: {
    type: DataTypes.STRING(200),
    allowNull: false,
    defaultValue: 'Auto Dealer'
  },
  logo: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  favicon: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  primaryColor: {
    type: DataTypes.STRING(7),
    defaultValue: '#2563eb'
  },
  secondaryColor: {
    type: DataTypes.STRING(7),
    defaultValue: '#1e40af'
  },
  accentColor: {
    type: DataTypes.STRING(7),
    defaultValue: '#3b82f6'
  },
  backgroundColor: {
    type: DataTypes.STRING(7),
    defaultValue: '#ffffff'
  },
  textColor: {
    type: DataTypes.STRING(7),
    defaultValue: '#1f2937'
  },
  fontFamily: {
    type: DataTypes.STRING(100),
    defaultValue: 'Inter, system-ui, sans-serif'
  },
  headerFontFamily: {
    type: DataTypes.STRING(100),
    defaultValue: 'Inter, system-ui, sans-serif'
  },
  contactEmail: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  contactPhone: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  contactAddress: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  socialMedia: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  metaTitle: {
    type: DataTypes.STRING(300),
    allowNull: true
  },
  metaDescription: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  googleAnalyticsId: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD'
  },
  currencySymbol: {
    type: DataTypes.STRING(5),
    defaultValue: '$'
  },
  isDefault: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'branding',
  timestamps: false
});

module.exports = Branding;
