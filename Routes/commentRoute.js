import { getAllComments, userComments } from "../controllers/commentsController.js";
import {isAuthenticated} from "../middleware/authMiddleware.js"
import express from "express";
const Router = express.Router();

Router.post('/', isAuthenticated, userComments);
Router.get('/all', isAuthenticated, getAllComments)

export default Router;