/**
 * @copyright 2025 Kyle Andre Lim
 * @license Apache-2.0
 */

// Custom modules
import { logger } from '@/lib/winston';
import config from '@/config';

// Types
import type { Request, Response } from 'express';
import { User } from '@prisma/client';
import db from '@/lib/prisma';

const register = async (req: Request, res: Response): Promise<void> => {
  const { email, password, role, firstName, lastName, clerkId } =
    req.body as User;

  if (role === 'admin' && !config.WHITELIST_ADMINS_MAIL.includes(email)) {
    res.status(403).json({
      code: 'AUTHORIZATION_ERROR',
      message: 'You cannot register as an admin',
    });

    logger.warn(
      `User with email ${email} tried to register as an admin but is not in the whitelist`,
    );
    return;
  }

  try {
    const newUser = await db.user.create({
      data: {
        email,
        password,
        role,
        firstName,
        lastName,
        clerkId,
      },
    });

    res.status(201).json({
      user: {
        email: newUser.email,
        role: newUser.role,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        clerkId: newUser.clerkId,
      },
    });

    logger.info('User registered successfully: ', {
      email: newUser.email,
      role: newUser.role,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      clerkId: newUser.clerkId,
    });
  } catch (err) {
    res.status(500).json({
      code: 'SERVER_ERROR',
      message: 'Internal server error',
      error: err,
    });

    logger.error('Error in register controller: ', err);
  }
};

export default register;
