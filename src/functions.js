import fs from "node:fs/promises"

const filePath = "./src/database/blogs.json"

async function readB() {
    try{
        const data = await fs.readFile(filePath, "utf-8")
        return JSON.parse(data)
    }catch(err){
        throw new Error(err)
    }
}

async function saveB(blogs) {
    await fs.writeFile(filePath, JSON.stringify(blogs, null, 2))
}

export { readB, saveB }