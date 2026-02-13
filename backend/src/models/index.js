const sequelize = require('../config/database');
const Admin = require('./Admin');
const Vehicle = require('./Vehicle');
const Inquiry = require('./Inquiry');
const User = require('./User');
const Branding = require('./Branding');

// Define associations
Vehicle.hasMany(Inquiry, { foreignKey: 'vehicleId', as: 'inquiries' });
Inquiry.belongsTo(Vehicle, { foreignKey: 'vehicleId', as: 'vehicle' });

User.hasMany(Inquiry, { foreignKey: 'userId', as: 'inquiries' });
Inquiry.belongsTo(User, { foreignKey: 'userId', as: 'user' });

const models = {
  sequelize,
  Admin,
  Vehicle,
  Inquiry,
  User,
  Branding
};

module.exports = models;
