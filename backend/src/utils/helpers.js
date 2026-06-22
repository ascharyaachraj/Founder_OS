import crypto from 'crypto';

export const generateAPIKey = (userId) => {
  const timestamp = Date.now().toString();
  const randomPart = crypto.randomBytes(32).toString('hex');
  return `fos_${userId}_${timestamp}_${randomPart}`;
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const formatErrorResponse = (message, status = 400) => {
  return {
    success: false,
    error: message,
    status,
  };
};

export const formatSuccessResponse = (data, message = 'Success') => {
  return {
    success: true,
    data,
    message,
  };
};

export const sanitizeUser = (user) => {
  const { password, resetPasswordToken, emailVerificationToken, ...sanitized } = user.toObject();
  return sanitized;
};
