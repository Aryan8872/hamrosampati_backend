import { DataTypes } from 'sequelize';

export default (sequelize) => {
    const Notification = sequelize.define('Notification', {
        notificationId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: true, // null for admin notifications
        },
        tourRequestId: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        type: {
            type: DataTypes.ENUM('TOUR_CREATED', 'TOUR_UPDATED', 'TOUR_CANCELLED', 'TOUR_RESCHEDULED', 'STATUS_CHANGED'),
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        message: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        isRead: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        isAdminNotification: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: null,
            allowNull: true,
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
            allowNull: true,
        },
    }, {
        timestamps: true,
        tableName: 'Notification'
    });

    Notification.associate = (models) => {
        Notification.belongsTo(models.User, {
            foreignKey: 'userId',
            targetKey: 'id',
        });

        Notification.belongsTo(models.TourRequest, {
            foreignKey: 'tourRequestId',
            targetKey: 'tourRequestId',
        });
    };

    return Notification;
}; 