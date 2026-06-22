import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /competitors:
 *   post:
 *     summary: Add competitor
 *     tags: [Competitors]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Competitor added
 */
router.post('/', authenticate, (req, res) => {
  res.json({ message: 'Add competitor endpoint - to be implemented' });
});

export default router;
