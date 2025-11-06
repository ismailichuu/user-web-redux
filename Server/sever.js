import express from 'express';
import { configDotenv } from 'dotenv';
import router from './routers/user/userRoutes.js';
import adminRoutes from './routers/admin/adminRoutes.js';
import mongoConnect from './config/db.js';
import cookieParser from 'cookie-parser';
import path from 'path';
import cors from 'cors';

const app = express();

configDotenv();
const port = process.env.PORT;

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

//Routes
app.use(router);
app.use('/admin', adminRoutes);


//server
mongoConnect().then(() => {
    app.listen(port, () => {
        console.log(`server is running on ${port}`);
    })
})