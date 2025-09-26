import { Router } from "express";
import BlogRouter from "./blogs.route.js";


const MainRouter = Router()

MainRouter.use("/blogs", BlogRouter)

export default MainRouter