import { readB, saveB } from "../src/functions.js"


const createBlogs = async (req, res)=>{
    let blogs = await readB()
    const now = new Date().toLocaleString()

    const newBlog = { 
        id: Math.random().toString(36).substr(2, 9), 
        ...req.body,
        createdAt: now,
        updatedAt: now
    }
    blogs.push(newBlog)
    await saveB(blogs)
    res.status(201).json(await readB())
}

const getAllBlogs = async (req, res)=>{
    res.status(200).json(await readB())
}

const getBlogById = async (req, res)=>{
    res.status(200).json(req.blog)
}

const sortByTerm = async (req, res)=>{
    const { term } = req.query
    let blogs = await readB()
    
    const sortedBlogs = blogs.filter(b => b.tags.some(tag=>String(tag).toLowerCase().includes(term.toLowerCase())))

    if(sortedBlogs.length === 0) return res.status(404).json({message: `#Blogs with tag ${term} not found`})

    res.status(200).json(sortedBlogs)
}

const updateBlog = async (req, res)=>{
    const { blogs, blogIndex } = req

    blogs[blogIndex] = {
        ...blogs[blogIndex],
        ...req.body,
        updatedAt: new Date().toLocaleString()
    }
    await saveB(blogs)

    res.status(200).json({message: "Successfully updated"})
}

const deleteBlog = async (req, res)=>{
    const { blogs, blogIndex } = req
    blogs.splice(blogIndex, 1)
    await saveB(blogs)

    res.status(200).json({message: "Successfully deleted"})
}

export { createBlogs, getAllBlogs, getBlogById, sortByTerm, updateBlog, deleteBlog }