/**
 * CodeSense Academy — User Routes
 */
import { Router } from 'express';
import { UserController } from '../controllers/user.controller';

const router = Router();
const controller = new UserController();

router.get('/me/profile', (req, res) => controller.getMyProfile(req, res));
router.patch('/me/profile', (req, res) => controller.updateMyProfile(req, res));
router.get('/me/preferences', (req, res) => controller.getMyPreferences(req, res));
router.patch('/me/preferences', (req, res) => controller.updateMyPreferences(req, res));
router.get('/:id/profile', (req, res) => controller.getPublicProfile(req, res));

export { router as userRoutes };
