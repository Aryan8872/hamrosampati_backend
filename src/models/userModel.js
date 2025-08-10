import dotenv from 'dotenv';
import { DataTypes, Sequelize } from 'sequelize';
import { USER_TYPES } from '../utils/userTypes.js';

// Load environment variables
dotenv.config();

// Initialize Sequelize
const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false, // Disable logging for cleaner output
});

export default  () => {
    // Define the User model
    const User = sequelize.define('User', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4, // Automatically generates a UUID
            primaryKey: true,
        },
        fullName: {
            type: DataTypes.STRING,
            allowNull: true, // Name is required
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false, // Email is required
            unique: true,
        },
        passwordHash: {
            type: DataTypes.STRING,
            allowNull: false, // Password is required
        },
        phoneNumber: {
            type: DataTypes.STRING,
            allowNull: true, // Allow NULL values for phoneNumber
        },
        role: {
            type: DataTypes.STRING,
            defaultValue: USER_TYPES[0],
            allowNull: true, // Allow NULL values for role
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: Sequelize.NOW,
            allowNull: true, // Allow NULL values for createdAt
        },
    }, {
        timestamps: false,
        tableName: "User"
    });

    User.associate = (models) => {
        User.hasMany(models.TourRequest, {
            foreignKey: 'userId',
            sourceKey: 'id',
            onDelete: 'SET NULL',
        });
    };

    return User
}


