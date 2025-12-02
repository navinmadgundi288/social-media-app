import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongoDB.js';
import userRouter from './routes/userRouters.js';
import postRouter from './routes/postRouter.js';

const app = express();
const PORT = process.env.PORT || 4000;
connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// app.get('/', (req, res) => {
//     res.send('Hello from server');
// });
app.use('/api/user', userRouter);
app.use('/api/posts', postRouter);

app.listen(PORT, () => {
    console.log(`Server is Connected : ${PORT}`);
})

// mongodb username - navinmadgundi_db_user
// password - 3o8GudMMMeR03hxk
