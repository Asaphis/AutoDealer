const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Inquiry = sequelize.define('Inquiry', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  vehicleId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'vehicles',
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  phone: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  inquiryType: {
    type: DataTypes.ENUM('general', 'vehicle', 'test_drive', 'trade_in', 'financing', 'callback'),
    defaultValue: 'general'
  },
  status: {
    type: DataTypes.ENUM('new', 'contacted', 'in_progress', 'closed', 'spam'),
    defaultValue: 'new'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  source: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'inquiries',
  indexes: [
    { fields: ['vehicle_id'] },
    { fields: ['email'] },
    { fields: ['status'] },
    { fields: ['created_at'] }
  ]
});

module.exports = Inquiry;
