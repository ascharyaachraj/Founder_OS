import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /business-plans/generate:
 *   post:
 *     summary: Generate business plan
 *     tags: [Business Plans]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Business plan generated
 */
router.post('/generate', authenticate, (req, res) => {
  res.json({ message: 'Generate business plan endpoint - to be implemented' });
});

export default router;
