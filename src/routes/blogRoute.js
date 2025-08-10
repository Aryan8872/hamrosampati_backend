import express from 'express';
import {
    createBlog,
    deleteBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    searchBlog,
    getRecentBlogs
} from '../controllers/blogController.js';

const blogRouter = express.Router();

blogRouter.post('/', createBlog);
blogRouter.get("/recent/posts",getRecentBlogs)
blogRouter.get('/', getAllBlogs);
blogRouter.put('/:id', updateBlog);
blogRouter.get("/search/blog",searchBlog)
blogRouter.delete('/:id', deleteBlog);
blogRouter.get('/:id', getBlogById);


export default blogRouter;
