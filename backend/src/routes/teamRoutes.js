import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /team/invite:
 *   post:
 *     summary: Invite team member
 *     tags: [Team]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Team member invited
 */
router.post('/invite', authenticate, (req, res) => {
  res.json({ message: 'Invite team member endpoint - to be implemented' });
});

export default router;
