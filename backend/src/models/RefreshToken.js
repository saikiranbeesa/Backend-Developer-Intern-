const { DataTypes, Model } = require('sequelize');
const sequelize = require('../lib/sequelize');
const User = require('./User');

class RefreshToken extends Model {}

RefreshToken.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, {
  sequelize,
  modelName: 'RefreshToken',
  timestamps: true,
});

RefreshToken.belongsTo(User, { foreignKey: 'user' });
User.hasMany(RefreshToken, { foreignKey: 'user' });

module.exports = RefreshToken;
