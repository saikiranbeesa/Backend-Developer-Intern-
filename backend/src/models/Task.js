const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  completed: { type: Boolean, default: false },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const { DataTypes, Model } = require('sequelize');
const sequelize = require('../lib/sequelize');
const User = require('./User');

class Task extends Model {}

Task.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  sequelize,
  modelName: 'Task',
  timestamps: true,
});

Task.belongsTo(User, { foreignKey: 'owner', as: 'user' });
User.hasMany(Task, { foreignKey: 'owner', as: 'tasks' });

module.exports = Task;
