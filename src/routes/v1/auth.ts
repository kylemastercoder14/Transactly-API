/**
 * @copyright 2025 Kyle Andre Lim
 * @license Apache-2.0
 */

// Node modules
import { Router } from 'express';
import { body } from 'express-validator';

// Controllers
import register from '@/controllers/v1/auth/register';

// Middlewares
import validationError from '@/middlewares/validation-error';
import db from '@/lib/prisma';

// Models

const router = Router();

router.post(
  '/register',
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email address')
    .custom(async (value) => {
      const userExists = await db.user.findUnique({ where: { email: value } });
      if (userExists) {
        throw new Error('User already exists');
      }
    }),
  body('password').notEmpty().withMessage('Password is required'),
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('clerkId').notEmpty().withMessage('Clerk ID is required'),
  body('role')
    .optional()
    .isString()
    .withMessage('Role must be a string')
    .isIn(['admin', 'user'])
    .withMessage("Role must be either 'admin' or 'user'"),
  validationError,
  register,
);

export default router;
