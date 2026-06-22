import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /financial-forecasts/generate:
 *   post:
 *     summary: Generate financial forecast
 *     tags: [Financial Forecasts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Financial forecast generated
 */
router.post('/generate', authenticate, (req, res) => {
  res.json({ message: 'Generate financial forecast endpoint - to be implemented' });
});

export default router;
