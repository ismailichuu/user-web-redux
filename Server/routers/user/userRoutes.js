import { Router } from "express";
import authController from "../../controllers/user/authController.js";
import { protect } from "../../middlewares/user/protect.js";
import userControllers from "../../controllers/user/userControllers.js";
import upload from "../../config/multer.js";


const router = Router();

router.post('/api/signup', authController.signup);

router.post('/api/login', authController.login);

router.post('/api/logout', authController.logout);

router.get('/api/user-details', protect, userControllers.getUserDetails);
 
router.post('/api/refresh', authController.refreshToken);

router.put('/api/user-details', protect, upload.single('image'), userControllers.updateUserDetails);


export default router;