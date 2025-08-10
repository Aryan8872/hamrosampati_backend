'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('TourRequest', 'userId', {
      type: Sequelize.UUID,
      allowNull: true,
    });

    // Add foreign key: TourRequests.userId → User.id
    await queryInterface.addConstraint('TourRequest', {
      fields: ['userId'],
      type: 'foreign key',
      name: 'fk_tourrequest_user',
      references: {
        table: 'User',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

   
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('TourRequest', 'fk_tourrequest_user');
    await queryInterface.removeColumn('TourRequest', 'userId');
  }
};
