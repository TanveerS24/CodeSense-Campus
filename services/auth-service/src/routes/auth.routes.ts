/**
 * Auth Service — Routes
 */
import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

const router = Router();
const controller = new AuthController();

// POST /signup — Register new user
router.post('/signup', (req, res) => controller.signUp(req, res));

// POST /signin — Email/password login
router.post('/signin', (req, res) => controller.signIn(req, res));

// POST /reset-password — Request password reset
router.post('/reset-password', (req, res) => controller.resetPassword(req, res));

// GET /session — Get current user session (requires X-User-ID header from gateway)
router.get('/session', (req, res) => controller.getSession(req, res));

export { router as authRoutes };
