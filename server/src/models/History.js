
const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const History = sequelize.define('History', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  materialId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'materials',
      key: 'id',
    },
  },
}, {
  tableName: 'history',
  timestamps: true,
  indexes: [
    {
      fields: ['userId', 'materialId'],
    },
  ],
});

module.exports = History;

