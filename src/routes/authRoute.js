import express from "express";
import { loginController, logoutController, meController, refreshTokenController, registerController, requestResetPassController, resetPassController } from '../controllers/authController.js';
import { authenticateJWT, authorizeRoles } from "../middleware/auth.js";
import { validate } from "../middleware/validator.js";
import "../startegies/localStrategy.js";
import { userSchema } from "../validation/userSchema.js";
const authRouter = express.Router();
// Public routes
authRouter.post('/register', validate(userSchema), registerController);
authRouter.post('/login', loginController);

authRouter.post('/refresh-token', refreshTokenController);

authRouter.post('/request-password-reset', requestResetPassController);
authRouter.post('/reset-password', resetPassController);

// Protected routes
authRouter.get('/me', authenticateJWT, meController);
authRouter.post('/logout', authenticateJWT, logoutController);

// Admin only routes
authRouter.get('/admin/users', authenticateJWT, authorizeRoles('ADMIN'), (req, res) => {
  res.json({ message: 'Admin access granted' });
});

export default authRouter;