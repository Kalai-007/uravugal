/**
 * Authentication Routes
 * API endpoints for user authentication
 */

import { Router, Request, Response } from 'express';
import { User, APIResponse } from '../types/index.js';

const router = Router();

// Mock user database (in production, use a real database)
const users: Map<string, User & { password: string }> = new Map();

/**
 * POST /api/auth/login
 * Login user with email and password
 */
router.post('/login', (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        error: 'Email and password are required',
      });
      return;
    }

    // Find user (mock implementation)
    let user = null;
    let token: string | null = null;

    for (const u of users.values()) {
      if (u.email === email && u.password === password) {
        user = {
          id: u.id,
          name: u.name,
          email: u.email,
          avatar: u.avatar,
        };
        // Generate mock token
        token = Buffer.from(`${email}:${Date.now()}`).toString('base64');
        break;
      }
    }

    if (!user || !token) {
      res.status(401).json({
        success: false,
        error: 'Invalid email or password',
      });
      return;
    }

    const response: APIResponse<{ token: string; user: User }> = {
      success: true,
      data: { token, user },
      message: 'Login successful',
    };
    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Login failed',
    });
  }
});

/**
 * POST /api/auth/signup
 * Register new user
 */
router.post('/signup', (req: Request, res: Response) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      res.status(400).json({
        success: false,
        error: 'All fields are required',
      });
      return;
    }

    if (password !== confirmPassword) {
      res.status(400).json({
        success: false,
        error: 'Passwords do not match',
      });
      return;
    }

    // Check if user already exists
    for (const u of users.values()) {
      if (u.email === email) {
        res.status(400).json({
          success: false,
          error: 'Email already registered',
        });
        return;
      }
    }

    // Create new user (mock implementation)
    const userId = `user_${Date.now()}`;
    const newUser = {
      id: userId,
      name,
      email,
      password, // In production, hash this!
    };

    users.set(userId, newUser);

    // Generate mock token
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');

    const userData: User = {
      id: userId,
      name,
      email,
    };

    const response: APIResponse<{ token: string; user: User }> = {
      success: true,
      data: { token, user: userData },
      message: 'Signup successful',
    };
    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Signup failed',
    });
  }
});

/**
 * GET /api/auth/me
 * Get current user (requires authentication)
 */
router.get('/me', (req: Request, res: Response) => {
  try {
    // In production, verify token from request headers
    const response: APIResponse<{ message: string }> = {
      success: true,
      data: { message: 'Authenticated' },
    };
    res.json(response);
  } catch (error) {
    res.status(401).json({
      success: false,
      error: 'Not authenticated',
    });
  }
});

export default router;
