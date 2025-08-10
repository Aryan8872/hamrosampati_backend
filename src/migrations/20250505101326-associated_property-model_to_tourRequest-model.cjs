'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint('TourRequest', {
      fields: ['propertyId'],
      type: 'foreign key',
      name: 'fk_tourrequest_property', // custom constraint name
      references: {
        table: 'Properties',
        field: 'propertyId',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('TourRequest', 'fk_tourrequest_property');
  }
};
