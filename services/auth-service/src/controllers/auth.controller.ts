/**
 * Auth Service — Controller
 *
 * HTTP concerns only. Delegates to auth.service.ts for business logic.
 */
import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { signInSchema, signUpSchema, resetPasswordSchema } from '@codesense/validation';
import { logger } from '../index';

const authService = new AuthService();

export class AuthController {
  async signUp(req: Request, res: Response) {
    try {
      const validation = signUpSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: validation.error.flatten().fieldErrors },
        });
      }

      const result = await authService.signUp(validation.data);

      if (result.error) {
        return res.status(400).json({
          success: false,
          error: { code: 'AUTH_ERROR', message: result.error },
        });
      }

      logger.info({ email: validation.data.email }, 'User registered');

      res.status(201).json({
        success: true,
        data: { user: result.user, message: 'Check your email to verify your account' },
      });
    } catch (err) {
      logger.error({ error: (err as Error).message }, 'SignUp failed');
      res.status(500).json({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: 'Registration failed' },
      });
    }
  }

  async signIn(req: Request, res: Response) {
    try {
      const validation = signInSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: validation.error.flatten().fieldErrors },
        });
      }

      const result = await authService.signIn(validation.data);

      if (result.error) {
        return res.status(401).json({
          success: false,
          error: { code: 'AUTH_ERROR', message: result.error },
        });
      }

      logger.info({ email: validation.data.email }, 'User logged in');

      res.json({
        success: true,
        data: { user: result.user, session: result.session },
      });
    } catch (err) {
      logger.error({ error: (err as Error).message }, 'SignIn failed');
      res.status(500).json({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: 'Login failed' },
      });
    }
  }

  async resetPassword(req: Request, res: Response) {
    try {
      const validation = resetPasswordSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid email' },
        });
      }

      const result = await authService.resetPassword(validation.data.email);

      if (result.error) {
        return res.status(400).json({
          success: false,
          error: { code: 'AUTH_ERROR', message: result.error },
        });
      }

      res.json({
        success: true,
        data: { message: 'Password reset email sent' },
      });
    } catch (err) {
      logger.error({ error: (err as Error).message }, 'Password reset failed');
      res.status(500).json({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: 'Password reset failed' },
      });
    }
  }

  async getSession(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({
          success: false,
          error: { code: 'UNAUTHORIZED', message: 'No user context' },
        });
      }

      const user = await authService.getUser(userId);

      res.json({
        success: true,
        data: { user },
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: 'Failed to get session' },
      });
    }
  }
}
