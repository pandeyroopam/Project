import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import connectDb from './src/config/database.js';

import userRouter from './src/router/user.route.js';
import postRouter from './src/router/post.route.js';
import refreshRouter from './src/router/refreshToken.route.js'

dotenv.config();
const app = express();


const db = async()=>{
    try {
        await connectDb();
    } catch (error) {
        console.log("error in connecting db");
    }
    
}
 db();


// built in middleware for json
app.use(express.json());
// middleware for handling cookies
app.use(cookieParser());
app.get('/ping', (req, res) => {
  res.json({ message: 'Server is alive' });
});

app.use('/api/v1/users', userRouter);
app.use('/api/v1', refreshRouter )
app.use('/api/v1/posts', postRouter);

app.listen(process.env.PORT || 8000, ()=>{
    console.log(`Server is Listening on port ${process.env.PORT || 8000}`);
})