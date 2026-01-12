import express from'express';
const app = express();
import cors from 'cors'

import boardRouter from './routes/board.router.js';
import commentRouter from './routes/comment.router.js';
import pinRouter from './routes/pin.router.js';
import userRouter from './routes/user.route.js';
import connectDB from './utils/connectDB.js';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';


app.use(express.json())
app.use(cors({
  origin: 'https://pinterest-frontend-5s1swu8fh-mohamed-salehs-projects-e3f5c537.vercel.app', // رابط الفرونت إند الخاص بك
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(cookieParser())
app.use(fileUpload())

app.use('/boards', boardRouter);
app.use('/comments', commentRouter);
app.use('/pins', pinRouter);
app.use('/users', userRouter);


app.listen(process.env.PORT || 3001, () => {
  connectDB()
  console.log(`Server listening on port ${process.env.PORT}`);
});
