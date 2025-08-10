'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        // Enable uuid-ossp extension if it doesn't exist
        await queryInterface.sequelize.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');

        await queryInterface.createTable('Notification', {
            notificationId: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                primaryKey: true,
            },
            userId: {
                type: Sequelize.UUID,
                allowNull: true,
                references: {
                    model: 'User',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            tourRequestId: {
                type: Sequelize.UUID,
                allowNull: true,
                references: {
                    model: 'TourRequest',
                    key: 'tourRequestId',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            type: {
                type: Sequelize.ENUM('TOUR_CREATED', 'TOUR_UPDATED', 'TOUR_CANCELLED', 'TOUR_RESCHEDULED', 'STATUS_CHANGED'),
                allowNull: false,
            },
            title: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            message: {
                type: Sequelize.TEXT,
                allowNull: false,
            },
            isRead: {
                type: Sequelize.BOOLEAN,
                defaultValue: false,
            },
            isAdminNotification: {
                type: Sequelize.BOOLEAN,
                defaultValue: false,
            },
            updatedAt: {
                type: Sequelize.DATE,
                defaultValue: null,
                allowNull: true,
            },
            createdAt: {
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
                allowNull: true,
            }
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('Notification');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Notification_type";');
    },
}; 