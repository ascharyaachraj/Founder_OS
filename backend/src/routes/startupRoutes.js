import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /startups:
 *   post:
 *     summary: Create a new startup
 *     tags: [Startups]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Startup created
 */
router.post('/', authenticate, (req, res) => {
  res.json({ message: 'Create startup endpoint - to be implemented' });
});

/**
 * @swagger
 * /startups:
 *   get:
 *     summary: Get user startups
 *     tags: [Startups]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of startups
 */
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Get startups endpoint - to be implemented' });
});

/**
 * @swagger
 * /startups/{id}:
 *   get:
 *     summary: Get startup details
 *     tags: [Startups]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Startup details
 */
router.get('/:id', authenticate, (req, res) => {
  res.json({ message: 'Get startup details endpoint - to be implemented' });
});

export default router;
