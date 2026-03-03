import express from 'express';
import dotenv from 'dotenv'
import { connectDB } from './DB.js'
import cors from "cors"
import cookieParser from "cookie-parser"
import userRoute from './Routes/userRoute.js';
import likeRoute from './Routes/likeRoute.js';
import postRoute from './Routes/postRoute.js';
import commentRoute from './Routes/commentRoute.js';

dotenv.config()

const app = express()

app.use(cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,            
}))

app.use(express.json());
app.use(cookieParser())



app.use('/api/user', userRoute)
app.use('/api/like', likeRoute)
app.use('/api/comment', commentRoute)
app.use('/api/post', postRoute)


const PORT = process.env.PORT;

connectDB(process.env.MongoURI)
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on ${PORT}`);
        })
    });