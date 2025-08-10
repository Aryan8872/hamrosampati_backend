'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const {
      PROPERTY_TYPES,
      LISTING_TYPES,
      FURNISHING_TYPES,
      STATUS_TYPES
    } = await import('../utils/propertyTypes.js');

    await queryInterface.createTable('Properties', {
      propertyId: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        primaryKey: true,
        allowNull: false,
      },
      propertyName: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      propertyType: {
        type: Sequelize.ENUM(...PROPERTY_TYPES),
        allowNull: false,
      },
      listingType: {
        type: Sequelize.ENUM(...LISTING_TYPES),
        allowNull: false,
      },
      propertyPrice: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      areaTotal: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      bedrooms: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      bathrooms: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      kitchens: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      floorCount: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      furnishingStatus: {
        type: Sequelize.ENUM(...FURNISHING_TYPES),
        allowNull: true,
      },
      yearBuilt: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      address: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      city: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      district: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      latitude: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      longitude: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM(...STATUS_TYPES),
        allowNull: false,
        defaultValue: STATUS_TYPES[0],
      },
      isDeleted: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      createdAt: {
        allowNull: true,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        allowNull: true,
        type: Sequelize.DATE,
        defaultValue: null,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      amneties: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: true
      }

    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Properties')
  }
};
