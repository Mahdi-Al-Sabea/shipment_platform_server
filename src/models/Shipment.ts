import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  DataTypes,
  Sequelize,
  NonAttribute,
  ForeignKey
} from "sequelize";
import sequelize from "../database/sequelize";
import { User } from "./User";

export class Shipment extends Model<
  InferAttributes<Shipment,{omit: 'user'}>,   // What a Shipment has in DB
  InferCreationAttributes<Shipment, {omit: 'user'}> // What is required for creation
> {

  declare id: CreationOptional<number>;
  declare waybill: string;
  declare customerName: string;
  declare customerPhone: string;
  declare customerAddress: string;
  declare destinationLatitude: number;
  declare destinationLongitude: number;
  declare userId: ForeignKey<User['id']>;
  declare user?: NonAttribute<User>;// ? is for undefined ,this is not a DB column

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  
}


Shipment.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },

    waybill: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    customerName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

   customerPhone: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },

    customerAddress: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    destinationLatitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },

    destinationLongitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: "Shipments",
    modelName: "Shipment"
  }
);

export default Shipment;
