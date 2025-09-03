/**
 * @copyright 2025 Kyle Andre Lim
 * @license Apache-2.0
 */

// Node modules
import { rateLimit } from 'express-rate-limit';

// Configure rate limiting middleware to prevent abuse
const limiter = rateLimit({
  windowMs: 60000, // 1 minute time window for request limiting
  limit: 60, // Allow a maximum of 60 requests per window per IP
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error:
      'You have sent too many requests in a short period of time. Please try again later.',
  },
});

export default limiter;
