import User from '../models/User.js';
import { generateTokens, generateEmailVerificationToken, generatePasswordResetToken } from '../utils/tokenUtils.js';
import { validateEmail, generateAPIKey, sanitizeUser } from '../utils/helpers.js';
import { AppError } from '../middleware/errorHandler.js';

export const authService = {
  async registerUser(userData) {
    const { firstName, lastName, email, password, role } = userData;

    // Validate email
    if (!validateEmail(email)) {
      throw new AppError('Invalid email format', 400);
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError('User with this email already exists', 400);
    }

    // Create new user
    const emailVerificationToken = generateEmailVerificationToken();
    const user = new User({
      firstName,
      lastName,
      email,
      password,
      role: role || 'founder',
      emailVerificationToken,
    });

    await user.save();

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user._id, user.role);

    return {
      user: sanitizeUser(user),
      accessToken,
      refreshToken,
      emailVerificationToken,
    };
  },

  async loginUser(email, password) {
    // Validate input
    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }

    // Find user and select password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    // Compare password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 401);
    }

    // Check if user is active
    if (!user.isActive) {
      throw new AppError('Account is inactive', 403);
    }

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user._id, user.role);

    return {
      user: sanitizeUser(user),
      accessToken,
      refreshToken,
    };
  },

  async verifyEmail(token) {
    const user = await User.findOne({ emailVerificationToken: token });
    if (!user) {
      throw new AppError('Invalid or expired verification token', 400);
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = null;
    await user.save();

    return sanitizeUser(user);
  },

  async requestPasswordReset(email) {
    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if email exists for security
      return { message: 'If email exists, reset link will be sent' };
    }

    const resetToken = generatePasswordResetToken();
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 1 * 60 * 60 * 1000); // 1 hour
    await user.save();

    return {
      resetToken,
      message: 'Password reset link sent to email',
    };
  },

  async resetPassword(token, newPassword) {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      throw new AppError('Password reset token is invalid or expired', 400);
    }

    user.password = newPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    return sanitizeUser(user);
  },

  async generateAPIKey(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    const apiKey = generateAPIKey(userId);
    user.apiKey = apiKey;
    await user.save();

    return { apiKey };
  },
};
