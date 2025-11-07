import jwt from "jsonwebtoken";
import userModel from "../../models/userModel.js";
import { passwordCompare } from "../../utils/bcryptPassword.js";
import { generateToken } from "../../utils/generateToken.js";
import { configDotenv } from "dotenv";

configDotenv();

const authController = {

    //POST /auth/admin-login
    login: async (req, res) => {
        try {
            const {
                email,
                password
            } = req.body;

            if (!email.trim() || !password.trim()) {
                return res.status(400).json({ message: 'fields are required' });
            }

            const admin = await userModel.findOne({ email, isAdmin: true }).select('-passwords');
            if (!admin) {
                return res.status(400).json({ message: 'Admin not found!' });
            }

            const isMatch = await passwordCompare(admin.password, password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Invalid email or password' });
            }

            const { refreshToken, accessToken } = generateToken(admin._id, 'admin');

            const users = await userModel.find({ isAdmin: false });
 
            res.cookie('refreshTokenAdmin', refreshToken, {
                path: '/admin/api/refresh',
                httpOnly: true,
                sameSite: 'none',
                secure: true,
                maxAge: 2 * 24 * 60 * 60 * 1000,
            })

            const userObj = admin.toObject();
            delete userObj.password;
            delete userObj._id;

            res.status(200).json({
                success: true,
                message: 'Login Successful',
                accessToken,
                admin,
                users
            })


        } catch (error) {
            console.log(error)
            res.status(500).json({
                message: 'Server Error',
                error: error.message
            })
        }
    },

    // POST /api/logout
    logout: (req, res) => {
        try {
            res.clearCookie('refreshTokenAdmin');
            res.status(200).json({ success: true, message: 'Logout success' });
        } catch (error) {
            res.status(400).json({ message: 'logout failed' });
        }
    },

    //GET /api/refresh
    refreshToken: (req, res) => {
        const token = req.cookies.refreshTokenAdmin;
        if(!token){
            return res.status(400).json({message: 'No refresh token'});
        }

        try {
            const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
            if(decoded.role !== 'admin'){
                return res.status(400).json({message: 'Not a valid token'});
            }
            const {accessToken} = generateToken(decoded.id, 'admin');

            res.status(200).json({
                success: true,
                message: 'token verified success',
                accessToken
            })
        } catch (error) {
            console.log(error)
            res.status(400).json({message: 'token verfication failed'});
        }
    }
}

export default authController;