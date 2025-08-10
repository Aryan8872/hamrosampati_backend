import { z } from 'zod';

const uuidSchema = z.string().uuid();
const dateSchema = z.coerce.date().optional();
const tagsSchema = z.array(z.string()).optional();

export const createBlogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  featuredImage: z.string().url("Featured image must be a valid URL"),
  publishDate: dateSchema,
  tags: tagsSchema,
  creatorId: uuidSchema,
  authorName:z.string().min(4)
});


