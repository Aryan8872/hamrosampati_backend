import dotenv from 'dotenv';
import { DataTypes, Sequelize } from 'sequelize';
import { City, District, FURNISHING_TYPES, LISTING_TYPES, PROPERTY_TYPES, STATUS_TYPES } from '../utils/propertyTypes.js';

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
});

export default () => {
    const Property = sequelize.define('Properties', {
        propertyId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        propertyName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        propertyType: {
            type: DataTypes.ENUM(PROPERTY_TYPES),
            allowNull: false
        },
        listingType: {
            type: DataTypes.ENUM(LISTING_TYPES),
            allowNull: false
        },
        propertyPrice: {
            type: DataTypes.NUMBER,
            allowNull: false,
        },
        areaTotal: {
            type: DataTypes.FLOAT,
            allowNull: true,
        },

        bedrooms: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        bathrooms: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        kitchens: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        floorCount: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        furnishingStatus: {
            type: DataTypes.ENUM(FURNISHING_TYPES),
            allowNull: true,
        },
        yearBuilt: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        city: {
            type: DataTypes.ENUM(City),
            allowNull: false,
        },
        district: {
            type: DataTypes.ENUM(District),
            allowNull:false,
        },

        latitude: {
            type: DataTypes.FLOAT,
            allowNull: true,
        },
        longitude: {
            type: DataTypes.FLOAT,
            allowNull: true,
        },
        status: {
            type: DataTypes.ENUM(STATUS_TYPES),
            allowNull: false,
            defaultValue: STATUS_TYPES[0]
        },
        images: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            allowNull: true,
        },
        isDeleted: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
            defaultValue: false

        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: Sequelize.NOW,
            allowNull: true,
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: null,
            allowNull: true,
        },
        isFeatured:{
            type:DataTypes.BOOLEAN,
            defaultValue:false
        },
        description:{
            type:DataTypes.TEXT,
            allowNull:false
        },
        amneties:{
            type:DataTypes.ARRAY(DataTypes.STRING),
            allowNull:true
        }
    }, {
        timestamps: false,
        tableName: "Properties"
    });

    Property.associate = models => {
        Property.hasMany(models.TourRequest, {
            foreignKey: 'propertyId',
            sourceKey: 'propertyId',
        });
    };
    return Property
}

