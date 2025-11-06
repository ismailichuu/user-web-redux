import { Router } from "express";
import authController from "../../controllers/admin/authController.js";
import usersController from "../../controllers/admin/usersController.js";
import { protect } from "../../middlewares/admin/protect.js";
import upload from "../../config/multer.js";

const router = Router();

router.post('/api/login', authController.login);

router.post('/api/logout', authController.logout);

router.get('/api/users', protect, usersController.fetchUsers);

router.post('/api/refresh', authController.refreshToken);

router.post('/api/user', protect, usersController.addUser);

router.delete('/api/user', protect, usersController.deleteUser);

router.get('/api/user/:id', protect, usersController.fetchUserDetails);

router.put('/api/user', protect, upload.single('image'), usersController.editUser);


export default router;