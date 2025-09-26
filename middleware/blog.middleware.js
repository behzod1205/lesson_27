import { readB } from "../src/functions.js"

const resolveIndexByBlogId = async (req, res, next)=>{

    const { id } = req.params

    // console.log(`METHOD: ${method} | URL: ${url}`)

    const blogs = await readB()
    const blogIndex = blogs.findIndex(b=> b.id.toString() === id)
    if (blogIndex === -1){
        return res.status(404).send({
            message: `#blog with id ${id} not found⚠️`
        })
    }
    req.blog = blogs[blogIndex]
    req.blogIndex = blogIndex
    req.blogs = blogs
    next()
}

export { resolveIndexByBlogId }