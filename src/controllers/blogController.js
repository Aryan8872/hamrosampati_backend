import {
    createBlogService,
    deleteBlogService,
    getAllBlogService,
    getBlogByIdService,
    getRecentBlogsService,
    searchBlogService,
    updateBlogService
} from "../service/blogService.js";

import catchAsync from "../utils/catchAsync.js";
import { createBlogSchema } from "../validation/blogSchema.js";

export const createBlog = catchAsync(async (req, res) => {
    const parsedBlog = createBlogSchema.parse(req.body)
    const blog = await createBlogService(parsedBlog);
    res.status(201).json({ message: "Blog created", blog });
});

export const getAllBlogs = catchAsync(async (req, res) => {
    const blogs = await getAllBlogService(req.query);
    res.status(200).json({ message: "Fetched all blogs", blogs });
});

export const getBlogById = catchAsync(async (req, res) => {
    const blog = await getBlogByIdService(req.params.id);
    if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
    }
    res.status(200).json(blog);
});

export const updateBlog = catchAsync(async (req, res) => {
    const blog = await updateBlogService(req.params.id, req.body);
    res.status(200).json({ message: "Blog updated", blog });
});

export const deleteBlog = catchAsync(async (req, res) => {
    await deleteBlogService(req.params.id);
    res.status(200).json({ message: "Blog deleted" });
});

export const searchBlog = catchAsync(async (req, res) => {
    const blogs = await searchBlogService(req.query);
    res.status(200).json({ message: "Blog data found", blogs });
});

export const getRecentBlogs = catchAsync(async (req, res) => {
    const blogs = await getRecentBlogsService();
    res.status(200).json(blogs);
})