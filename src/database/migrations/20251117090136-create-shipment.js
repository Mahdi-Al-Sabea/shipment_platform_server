'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Shipments', {
      id: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
      },

      waybill: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },

      customerName: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      customerPhone: {
        type: Sequelize.STRING(64),
        allowNull: false,
      },

      customerAddress: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      destinationLatitude: {
        type: Sequelize.DOUBLE,
        allowNull: false,
      },

      destinationLongitude: {
        type: Sequelize.DOUBLE,
        allowNull: false,
      },

      // Foreign key
      userId: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'Users', // name of the target table
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE', // delete shipments when user is deleted
      },

      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Shipments');
  }
};
