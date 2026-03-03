import express from 'express'
import { createPost, updatePost, deletePost, getAllPosts } from '../controllers/postController.js';
import { isAuthenticated } from '../middleware/authMiddleware.js';

const Router = express.Router()

Router.post('/create', isAuthenticated, createPost)
Router.post('/update', isAuthenticated, updatePost)
Router.delete('/:postId', isAuthenticated, deletePost)
Router.get('/all', isAuthenticated, getAllPosts)


export default Router;