import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv();

const mongoUri = process.env.MONGO_URI;

const mongoConnect = () => {
    return mongoose.connect(mongoUri)
    .then(res => console.log('MongoDB Connected'))
    .catch(error => console.log('MongoDB connection error', error));
}

export default mongoConnect;