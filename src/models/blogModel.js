import { DataTypes, Sequelize } from 'sequelize';
import { sequelize } from '../config/db.config.js';
export default () => {
    const Blog = sequelize.define('Blog', {
        blogId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        excerpt: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        authorName:{
            type:DataTypes.STRING,
            allowNull:false
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        featuredImage: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        publishDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        tags: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            allowNull: true,
        },
        creatorId: {
            type: DataTypes.UUID,
            allowNull: false,
        
        },
        isDeleted: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: null,
            allowNull: true,
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: Sequelize.NOW,
            allowNull: true,
        },
    }, {
        timestamps: false,
        tableName: "Blog",
    });

    Blog.associate = (models) => {
        Blog.belongsTo(models.User, {
            foreignKey: 'creatorId',
            targetKey: 'id',
            as: 'creator',
            onDelete: 'CASCADE',
        });
    };

    return Blog;
};
