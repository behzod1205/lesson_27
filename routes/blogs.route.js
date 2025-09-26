import { Router } from "express";
import { resolveIndexByBlogId } from "../middleware/blog.middleware.js";
import { createBlogs, deleteBlog, getAllBlogs, getBlogById, sortByTerm, updateBlog } from "../controller/blogs.controller.js";

const BlogRouter = Router()

BlogRouter.get("/", (req, res)=>{
    const { term } = req.query

    if (term) return sortByTerm(req, res)
    
    return getAllBlogs(req, res)
})
BlogRouter.get("/:id", resolveIndexByBlogId, getBlogById)
BlogRouter.post("/", createBlogs)
BlogRouter.patch("/:id", resolveIndexByBlogId, updateBlog)
BlogRouter.delete("/:id", resolveIndexByBlogId, deleteBlog)

export default BlogRouter