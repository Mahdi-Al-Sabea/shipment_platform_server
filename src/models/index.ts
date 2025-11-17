import sequelize from '../database/sequelize';
import User from './User';
import Shipment from './Shipment';


const db = {
  sequelize,
  User,
  Shipment
};

User.hasMany(Shipment, { foreignKey: 'userId', as: 'shipments' });
Shipment.belongsTo(User, { foreignKey: 'userId', as: 'user' });


export { sequelize, User, Shipment };
export default db;
