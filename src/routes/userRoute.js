import express from 'express';
import { updateProfile } from '../controllers/userController.js';
import { authenticateJWT } from '../middleware/auth.js';

const router = express.Router();

router.put('/profile', authenticateJWT, updateProfile);

export default router; 