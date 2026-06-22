import { authService } from '../services/authService.js';
import { AppError } from '../middleware/errorHandler.js';
import { formatSuccessResponse } from '../utils/helpers.js';

export const authController = {
  async register(req, res, next) {
    try {
      const { firstName, lastName, email, password, role } = req.body;

      // Validate required fields
      if (!firstName || !lastName || !email || !password) {
        throw new AppError('First name, last name, email, and password are required', 400);
      }

      const result = await authService.registerUser({
        firstName,
        lastName,
        email,
        password,
        role,
      });

      res.status(201).json({
        ...formatSuccessResponse(result, 'User registered successfully'),
        message: 'Please verify your email',
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new AppError('Email and password are required', 400);
      }

      const result = await authService.loginUser(email, password);

      res.json(formatSuccessResponse(result, 'Login successful'));
    } catch (error) {
      next(error);
    }
  },

  async verifyEmail(req, res, next) {
    try {
      const { token } = req.body;

      if (!token) {
        throw new AppError('Verification token is required', 400);
      }

      const user = await authService.verifyEmail(token);

      res.json(formatSuccessResponse(user, 'Email verified successfully'));
    } catch (error) {
      next(error);
    }
  },

  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;

      if (!email) {
        throw new AppError('Email is required', 400);
      }

      const result = await authService.requestPasswordReset(email);

      res.json(formatSuccessResponse(result, 'Password reset link sent'));
    } catch (error) {
      next(error);
    }
  },

  async resetPassword(req, res, next) {
    try {
      const { token, newPassword } = req.body;

      if (!token || !newPassword) {
        throw new AppError('Token and new password are required', 400);
      }

      const user = await authService.resetPassword(token, newPassword);

      res.json(formatSuccessResponse(user, 'Password reset successfully'));
    } catch (error) {
      next(error);
    }
  },

  async generateAPIKey(req, res, next) {
    try {
      const userId = req.user.userId;

      const result = await authService.generateAPIKey(userId);

      res.json(formatSuccessResponse(result, 'API key generated successfully'));
    } catch (error) {
      next(error);
    }
  },
};
