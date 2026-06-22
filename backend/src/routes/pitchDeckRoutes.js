import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /pitch-decks/generate:
 *   post:
 *     summary: Generate pitch deck
 *     tags: [Pitch Decks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Pitch deck generated
 */
router.post('/generate', authenticate, (req, res) => {
  res.json({ message: 'Generate pitch deck endpoint - to be implemented' });
});

export default router;
