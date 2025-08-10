// controllers/authController.js
import jwt from 'jsonwebtoken';
import modelPromise from '../models/index.js';
import {
  generateTokens,
  loginService,
  refreshAccessTokenService,
  registerService,
  requestPasswordResetService,
  resetPasswordService
} from '../service/authService.js';
import catchAsync from '../utils/catchAsync.js';
import createResponse from '../utils/response.js';

export const registerController = catchAsync(async (req, res) => {
  const user = await registerService(req.body);
  res.status(201).json(createResponse('success', 'User registered successfully', { user }));
});

export const loginController = catchAsync(async (req, res) => {
  const user = await loginService(req.body);
  const { accessToken, refreshToken } = generateTokens(user);

  res
    .cookie('access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Strict',
      maxAge: 15 * 60 * 1000,
    })
    .cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .status(200)
    .json(createResponse('success', 'Login successful', {
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        createdAt: user.createdAt
      }
    }));
});

export const refreshTokenController = catchAsync(async (req, res) => {
  const token = req.cookies['refresh_token'];
  if (!token) return res.status(401).json({ message: 'Missing refresh token' });

  const newAccessToken = refreshAccessTokenService(token);
  res.cookie('access_token', newAccessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
    maxAge: 15 * 60 * 1000
  });

  // Get user data from the token payload
  const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const models = await modelPromise;
  const user = await models.User.findByPk(payload.id);

  res.status(200).json({
    message: 'Access token refreshed',
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      createdAt: user.createdAt
    }
  });
});

export const logoutController = (req, res) => {
  res.clearCookie('access_token');
  res.clearCookie('refresh_token');
  res.status(200).json({ message: 'Logged out successfully' });
};

export const requestResetPassController = catchAsync(async (req, res) => {
  await requestPasswordResetService(req.body.email);
  res.json({ message: 'Password reset email sent' });
});

export const resetPassController = catchAsync(async (req, res) => {
  const { token, newPassword } = req.body;
  await resetPasswordService(token, newPassword);
  res.json({ message: 'Password updated successfully' });
});

export const meController = catchAsync(async (req, res) => {
  // req.user is set by the JWT strategy
  if (!req.user) {
    return res.status(401).json({ message: 'Not authenticated' });
  }

  res.status(200).json({
    id: req.user.id,
    fullName: req.user.fullName,
    email: req.user.email,
    phoneNumber: req.user.phoneNumber,
    role: req.user.role,
    createdAt: req.user.createdAt
  });
});
