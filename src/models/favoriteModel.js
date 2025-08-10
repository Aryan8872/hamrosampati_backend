import { DataTypes, Sequelize } from 'sequelize';
import { sequelize } from '../config/db.config.js';

export default () => {
    const Favorite = sequelize.define('Favorite', {
        favoriteId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        propertyId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        isDeleted:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
            defaultValue:false
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: Sequelize.NOW,
            allowNull: true,
        },
    }, {
        timestamps: false,
        tableName: "Favorites",
    });

    Favorite.associate = (models) => {
        Favorite.belongsTo(models.User, {
            foreignKey: 'userId',
            targetKey: 'id',
            as: 'user',
            onDelete: 'CASCADE',
        });

        Favorite.belongsTo(models.Properties, {
            foreignKey: 'propertyId',
            targetKey: 'propertyId',
            as: 'property',
            onDelete: 'CASCADE',
        });
    };

    return Favorite;
};
