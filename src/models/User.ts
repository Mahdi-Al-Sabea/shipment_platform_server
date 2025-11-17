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
import { Shipment } from "./Shipment";

export class User extends Model<
  InferAttributes<User,{omit: 'shipments'}>,   // What a User has in DB
  InferCreationAttributes<User, {omit: 'shipments'}> // What is required for creation
> {

  declare id: CreationOptional<number>;
  declare email: string;
  declare password: string;
  declare shipments?: NonAttribute<Shipment[]>;

  // timestamps
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;


}

User.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },


    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: "Users",
    modelName: "User"
  }
);

export default User;
