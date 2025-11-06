import userModel from "../../models/userModel.js";
import { passwordCompare, passwordHashing } from "../../utils/bcryptPassword.js";
import { generateToken } from "../../utils/generateToken.js";
import { configDotenv } from "dotenv";
import jwt from 'jsonwebtoken';

configDotenv();

const authController = {

    //POST /auth/signup
    signup: async (req, res) => {
        try {
            const {
                email,
                password,
                name
            } = req.body;

            if (!email.trim() || !password.trim() || !name.trim()) {
                return res.status(400).json({ message: 'All fields are required' });
            }

            const exist = await userModel.findOne({ email });
            if (exist) {
                return res.status(400).json({ message: 'User already exists' });
            }

            const hashPassword = await passwordHashing(password);

            const newUser = await userModel.create({
                name,
                email,
                password: hashPassword
            })

            const { refreshToken, accessToken } = generateToken(newUser._id);

            res.cookie('refreshTokenUser', refreshToken, {
                path: '/api/refresh',
                sameSite: 'none',
                httpOnly: true,
                secure: true,
                maxAge: 2 * 24 * 60 * 60 * 1000
            });

            const userObj = newUser.toObject();
            delete userObj.password;
            delete userObj.__v;
            delete userObj._id;

            res.status(201).json({
                success: true,
                message: 'User Registered Successfully',
                accessToken,
                user: userObj
            })


        } catch (error) {
            res.status(500).json({
                message: 'Server Error',
                error: error.message
            });
        }
    },

    //POST /auth/login
    login: async (req, res) => {
        try {
            const {
                email,
                password
            } = req.body;

            if (!email.trim() || !password.trim()) {
                return res.status(400).json({ message: 'fields are required' });
            }

            const user = await userModel.findOne({ email });
            if (!user) {
                return res.status(400).json({ message: 'User not found!' });
            }

            const isMatch = await passwordCompare(user.password, password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Invalid email or password' });
            }

            const { refreshToken, accessToken } = generateToken(user._id);

            res.cookie('refreshTokenUser', refreshToken, {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
                maxAge: 2 * 24 * 60 * 60 * 1000,
                path: '/api/refresh',
            })

            const userObj = user.toObject();
            delete userObj.password;
            delete userObj._id;

            res.status(200).json({
                success: true,
                message: 'Login Successful',
                accessToken,
                user: userObj
            })


        } catch (error) {
            res.status(500).json({
                message: 'Server Error',
                error: error.message
            })
        }
    },

    //POST /auth/logout
    logout: (req, res) => {
        res.clearCookie('refreshTokenUser');
        res.status(200).json({ success: true, message: 'Logout success' });
    },

    //POST /auth/refresh
    refreshToken: (req, res) => {
        const token = req.cookies.refreshTokenUser;
        if (!token) {
            return res.status(400).json({ message: 'No refresh token' });
        }

        try {
            const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
            const { accessToken } = generateToken(decoded.id);

            res.status(200).json({
                success: true,
                accessToken
            })
        } catch (error) {
            res.status(403).json({ message: 'Invalid refresh token' });
        }
    }
}

export default authController;