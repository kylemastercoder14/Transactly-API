/**
 * @copyright 2025 Kyle Andre Lim
 * @license Apache-2.0
 */

// Node modules
import { Router } from 'express';

// Routes
import authRoutes from '@/routes/v1/auth';

const router = Router();

// Root route
router.get('/', (req, res) => {
  res.status(200).json({
    message: 'API is live!',
    status: 'ok',
    version: '1.0.0',
    docs: 'https://docs.blog-api.codewithsadee.com',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);

export default router;
