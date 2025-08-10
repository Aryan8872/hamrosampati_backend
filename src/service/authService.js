// services/authService.js
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { transporter } from '../email/transporter.js';
import modelPromise from "../models/index.js";
import { AppError } from '../utils/appError.js';
import { cacheValidator } from '../utils/cache/cacheGetter.js';
import { CacheKeys } from '../utils/cache/cacheKeysTypes.js';
import { clearCache } from '../utils/cache/cacheRemover.js';
import { cacheSetter } from '../utils/cache/cacheSetter.js';
import { userSchema } from '../validation/userSchema.js';

dotenv.config();
const models = await modelPromise;

export const registerService = async (data) => {
  const parsedData = userSchema.safeParse(data)
  if (!parsedData.success) return new AppError(`user data validation failed ${parsedData.error.message}`)
  const existingEmailCheck = parsedData.data.email
  console.log("existing email", existingEmailCheck)
  const existingUser = await models.User.findOne({ where: { email: existingEmailCheck } });
  if (existingUser) throw new AppError("Email already in use!", 400);

  const hashedPassword = await bcrypt.hash(parsedData.data.password, 12);
  parsedData.data.password = hashedPassword
  const user = await models.User.create({
    email: parsedData.data.email,
    passwordHash: parsedData.data.password,
    phoneNumber: parsedData.data.phoneNumber,
    fullName: parsedData.data.fullName
  });
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    role: user.role,
    createdAt: user.createdAt
  };
};

export const loginService = async ({ email, password }) => {
  const user = await models.User.findOne({ where: { email } });
  if (!user) throw new AppError("Invalid credentials");

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) throw new AppError("Invalid credentials");

  return user;
};

export const generateTokens = (user) => {
  const payload = { id: user.id, role: user.role };
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

export const refreshAccessTokenService = (token) => {
  const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  return jwt.sign({ id: payload.id, role: payload.role }, process.env.JWT_SECRET, { expiresIn: '15m' });
};

export const requestPasswordResetService = async (email) => {
  console.log(email)
  const user = await models.User.findOne({ where: { email: email } });
  if (!user) throw new AppError("Invalid email address", 400);

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '3m' });
  await cacheSetter(CacheKeys.RESET_PASS(user.id), token);
  console.log(token)
  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
  await transporter.sendMail({
    from: `Hamro Sampati ${process.env.EMAIL_USER}`,
    to: user.email,
    subject: "Password reset",
    html: `<p>Click here to reset your password: <a href="${resetLink}">Reset Password</a></p>`,
  });

  return true;
};

export const resetPasswordService = async (token, newPassword) => {
  let tokenPayload;
  console.log(token)
  try {
    tokenPayload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError("Invalid or expired token", 400);
  }
  let cacheData
  const cachedToken = await cacheValidator(CacheKeys.RESET_PASS(tokenPayload.id));
  if (cachedToken) {
    cacheData = cachedToken.cache
  }
  console.log(cacheData)
  console.log(cachedToken)
  if (!cachedToken || token !== cacheData
  ) {
    throw new AppError("Invalid or expired token", 400);
  }

  const user = await models.User.findByPk(tokenPayload.id);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  const hashedPassword = await bcrypt.hash(newPassword, 12);
  user.passwordHash = hashedPassword;
  await user.save();
  await clearCache(CacheKeys.RESET_PASS(tokenPayload.id));

  return true;
};
