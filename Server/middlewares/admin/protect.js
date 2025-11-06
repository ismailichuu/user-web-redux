import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";
import userModel from '../../models/userModel.js';


configDotenv();

async function protect(req, res, next) {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ message: 'Token Expired' });
        }

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        const user = await userModel.findById(decoded.id).select('-password'); 

        if(decoded.role !== 'admin'){
            return res.status(401).json({messge: 'Not a valid token'})
        }

        if (!user || !user.isAdmin) {
            return res.status(404).json({ message: "User not found" });
        } 

        req.user = user; 

        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" }); 
    }
}

export {
    protect
}