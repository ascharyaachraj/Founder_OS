import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /tasks:
 *   post:
 *     summary: Create task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Task created
 */
router.post('/', authenticate, (req, res) => {
  res.json({ message: 'Create task endpoint - to be implemented' });
});

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Get tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 */
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Get tasks endpoint - to be implemented' });
});

export default router;
