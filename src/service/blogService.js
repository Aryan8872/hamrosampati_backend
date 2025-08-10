// services/blogService.js
import { Op } from "sequelize";
import modelPromise from "../models/index.js";

export const createBlogService = async (data) => {
    const models = await modelPromise;
    const blog = await models.Blog.create(data);
    return blog;
};

export const getAllBlogService = async (query) => {
    const models = await modelPromise;
    const
        { limit = 6,
            page = 1 } = query
    const parsedLimit = parseInt(limit);
    const offset = (parseInt(page) - 1) * parsedLimit;

    const { rows: blogs, count: total } = await models.Blog.findAndCountAll({
        where: { isDeleted: false },
        limit: parsedLimit,
        offset,
        include: [
            {
                model: models.User,
                as: 'creator',
                attributes: ['id', 'fullName', 'email']
            }
        ]
    });
    return {
        total,
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parsedLimit),
        blogs,
    };
};

export const getBlogByIdService = async (id) => {
    const models = await modelPromise;
    const blog = await models.Blog.findByPk(id, {
        attributes: { exclude: ['isDeleted'] },
        include: [
            {
                model: models.User,
                as: 'creator',
                attributes: ['id', 'fullName', 'email']
            }
        ]
    });
    return blog;
};

export const updateBlogService = async (id, updateData) => {
    const models = await modelPromise;
    const blog = await models.Blog.findByPk(id);
    if (!blog) throw new Error("Blog not found");

    await blog.update(updateData);
    return blog;
};

export const deleteBlogService = async (id) => {
    const models = await modelPromise;
    await models.Blog.update({ isDeleted: true }, {
        where: { blogId: id }
    });
    return true;
};


export const searchBlogService = async (query) => {
    const models = await modelPromise;
    const
        {
            keyword,
            sortBy,
            limit = 6,
            page = 1
        } = query
    const whereClause = { isDeleted: false }

    if (keyword) {
        whereClause[Op.or] = [
            { title: { [Op.iLike]: `%${keyword}%` } },
            { content: { [Op.iLike]: `%${keyword}%` } },
            { excerpt: { [Op.iLike]: `%${keyword}%` } },
        ]
    }

    let order = []

    if (sortBy) {
        if (sortBy === 'recent') {
            order.push(['createdAt', 'ASC'])
        }
        else if (sortBy === 'oldest') {
            order.push(['createdAt', 'DESC'])
        }
    }
    const parsedLimit = parseInt(limit);
    const offset = (parseInt(page) - 1) * parsedLimit;

    const { rows: blogs, count: total } = await models.Blog.findAndCountAll({
        where: whereClause,
        limit: parsedLimit,
        offset,
        order,
        include: [
            {
                model: models.User,
                as: 'creator',
                attributes: ['id', 'fullName', 'email']
            }
        ]
    });
    return {
        total,
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parsedLimit),
        blogs,
    };

}

export const getRecentBlogsService = async () => {
    const models = await modelPromise;
    const blogs = await models.Blog.findAll({
        order: [['publishDate', 'DESC']],
        limit: 5,
    });
    return blogs;
}