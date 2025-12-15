import express from 'express';
const router = express.Router();
import { register, login } from '../controllers/authController.js';
import upload from '../middleware/uploadMiddleware.js';

router.post('/register', register);
router.post('/login', login);

export default router;
// upload.none(),