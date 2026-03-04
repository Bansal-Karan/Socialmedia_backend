import express from 'express'
import { userLikes } from '../controllers/likesController.js';
import { isAuthenticated } from '../middleware/authMiddleware.js';
const Router = express.Router()

Router.post('/', isAuthenticated, userLikes)


export default Router;