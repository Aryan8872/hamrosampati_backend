'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Favorites", {
      favoriteId: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false
      },
      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "User",
          key: "id"
        },
        onDelete: "CASCADE"
      },
      propertyId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "Properties",
          key: "propertyId"
        },
        onDelete: "CASCADE"
      },
      isDeleted: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      }
      // ‑‑ no updatedAt: we don’t need it for a simple join table
    })

    await queryInterface.addConstraint("Favorites", {
      fields: ["userId", "propertyId"],
      type: "unique",
      name: "favorites_user_property_unique"
    });


  },


  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Favorites");
  }
};
