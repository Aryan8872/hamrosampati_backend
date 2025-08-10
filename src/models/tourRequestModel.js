import { DataTypes, Sequelize } from 'sequelize';
import { TOUR_STATUS_TYPES } from '../utils/tourRequestTypes.js';

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
});

export default () => {
    const TourRequest = sequelize.define('TourRequest', {
        tourRequestId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        propertyId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        fullName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isEmail: true,
            },
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        preferredDate: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        preferredTime: {
            type: DataTypes.TIME,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM(...Object.values(TOUR_STATUS_TYPES)),
            defaultValue: TOUR_STATUS_TYPES.PENDING
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
            allowNull: true,
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: null,
            allowNull: true,
        },
    }, {
        timestamps: false,
        tableName: 'TourRequest'
    });

    TourRequest.associate = (models) => {
        TourRequest.belongsTo(models.User, {
            foreignKey: 'userId',
            targetKey: 'id',
        });

        TourRequest.belongsTo(models.Properties, {
            foreignKey: 'propertyId',
            targetKey: 'propertyId',
        });
    };
    return TourRequest
}



