/**
 * CodeSense Academy — User Controller
 */
import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { updateProfileSchema } from '@codesense/validation';
import pino from 'pino';

const logger = pino({ level: process.env.LOG_LEVEL ?? 'debug', base: { service: 'user-service' } });
const userService = new UserService();

export class UserController {
  async getMyProfile(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing user ID' } });
      }
      const profile = await userService.getProfile(userId);
      res.json({ success: true, data: profile });
    } catch (err: any) {
      logger.error({ error: err.message }, 'Failed to fetch user profile');
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve profile' } });
    }
  }

  async updateMyProfile(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing user ID' } });
      }
      const validation = updateProfileSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid profile data', details: validation.error.flatten().fieldErrors }
        });
      }
      const updated = await userService.updateProfile(userId, validation.data);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      logger.error({ error: err.message }, 'Failed to update user profile');
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to update profile' } });
    }
  }

  async getPublicProfile(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const profile = await userService.getPublicProfile(id);
      if (!profile) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User profile not found or private' } });
      }
      res.json({ success: true, data: profile });
    } catch (err: any) {
      logger.error({ error: err.message }, 'Failed to fetch public profile');
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve public profile' } });
    }
  }

  async getMyPreferences(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing user ID' } });
      }
      const prefs = await userService.getPreferences(userId);
      res.json({ success: true, data: prefs });
    } catch (err: any) {
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to get preferences' } });
    }
  }

  async updateMyPreferences(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Missing user ID' } });
      }
      const updated = await userService.updatePreferences(userId, req.body);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to update preferences' } });
    }
  }
}
