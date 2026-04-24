
const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Material = sequelize.define('Material', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  school: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  major: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  grade: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  subject: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  fileType: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  filePath: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  fileName: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  downloads: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  uploaderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
}, {
  tableName: 'materials',
  timestamps: true,
});

module.exports = Material;

