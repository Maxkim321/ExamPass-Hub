
const sequelize = require('../config/sequelize');
const User = require('./User');
const Material = require('./Material');
const Favorite = require('./Favorite');
const History = require('./History');
const Download = require('./Download');

User.hasMany(Material, { foreignKey: 'uploaderId', as: 'materials' });
Material.belongsTo(User, { foreignKey: 'uploaderId', as: 'uploader' });

User.hasMany(Favorite, { foreignKey: 'userId', as: 'favorites' });
Favorite.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Favorite.belongsTo(Material, { foreignKey: 'materialId', as: 'material' });

User.hasMany(History, { foreignKey: 'userId', as: 'histories' });
History.belongsTo(User, { foreignKey: 'userId', as: 'user' });
History.belongsTo(Material, { foreignKey: 'materialId', as: 'material' });

User.hasMany(Download, { foreignKey: 'userId', as: 'downloads' });
Download.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Download.belongsTo(Material, { foreignKey: 'materialId', as: 'material' });

const db = {
  sequelize,
  User,
  Material,
  Favorite,
  History,
  Download,
};

module.exports = db;

