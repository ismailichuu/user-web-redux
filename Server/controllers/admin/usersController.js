import userModel from "../../models/userModel.js";
import { passwordHashing } from "../../utils/bcryptPassword.js";

const usersController = {
    //GET /api/users
    fetchUsers: async (req, res) => {
        try {
            const {
                page = 5,
                limit = 10,
                search = ""
            } = req.query;

            const query = {
                isAdmin: false,
                $or: [
                    { name: { $regex: search, $options: "i" } },
                    { email: { $regex: search, $options: "i" } },
                ],
            };
            const skip = (page - 1) * limit;
            const totalUsers = await userModel.countDocuments(query);
            const totalPages = Math.ceil(totalUsers / limit);

            const users = await userModel
                .find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit)).select('-password');

            res.status(200).json({
                success: true,
                message: 'users fetch success',
                users,
                currentPage: Number(page),
                totalPages,
                totalUsers,
            })
        } catch (error) {
            res.status(400).json({
                message: 'users fetch failed'
            })
        }
    },

    //POST /api/user
    addUser: async (req, res) => {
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

            await userModel.create({
                name,
                email,
                password: hashPassword
            })

            const users = await userModel.find({ isAdmin: false });

            res.status(201).json({
                success: true,
                message: 'user created successfully',
                users
            })

        } catch (error) {
            console.log(error)
            res.status(400).json({
                message: 'user creation failed'
            })
        }
    },

    //DELETE /api/user
    deleteUser: async (req, res) => {
        try {
            const { id } = req.query;
            await userModel.findByIdAndDelete(id);

            const users = await userModel.find({ isAdmin: false });
            res.status(200).json({
                success: true,
                message: 'user deleted successfully',
                users
            })

        } catch (error) {
            res.status(400).json({ message: 'delete user failed' });
        }
    },

    //PUT /api/user
    editUser: async (req, res) => {
        try {
            const { id, name, email, contact } = req.body;
            const updatedData = { name, email, contact };

            if (req.file) {
                updatedData.image = req.file.filename;
            }

            const user = await userModel.findById(id);

            if (user.email !== email) {
                const exist = await userModel.findOne({ email });
                if (exist) {
                    return res.status(400).json({ message: 'a user with that email already exists' });
                }
            }

            const updatedUser = await userModel.findByIdAndUpdate(id, updatedData, { new: true }).select('-password');

            res.status(200).json({
                success: true,
                message: 'User updated successfully',
                user: updatedUser,
            });

        } catch (error) {
            console.log(error)
            res.status(400).json({ message: 'Failed to update user', error: error.message });
        }
    },

    //GET /api/user
    fetchUserDetails: async (req, res) => {
        try {
            const user = await userModel.findById(req.params.id).select('-password');
            if (!user) return res.status(404).json({ message: 'User not found' });
            res.status(200).json({
                success: true,
                message: 'user fetching completed',
                user,
            });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    }
}

export default usersController;