/**
 * CodeSense Academy — Auth Service
 *
 * Thin wrapper around Supabase Auth.
 * Handles: login, signup, OAuth callbacks, password reset, email verification.
 * Emits: UserRegistered, UserLoggedIn events.
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();
import express from 'express';
import cors from 'cors';
import pino from 'pino';
import { authRoutes } from './routes/auth.routes';

const app = express();
const PORT = process.env.AUTH_SERVICE_PORT ?? 4001;

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'debug',
  transport: process.env.NODE_ENV !== 'production'
    ? { target: 'pino-pretty', options: { colorize: true } }
    : undefined,
  base: { service: 'auth-service' },
});

app.use(cors());
app.use(express.json());

// Health checks
app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    service: 'auth-service',
    version: '0.1.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/ready', (_req, res) => {
  res.json({ status: 'ready' });
});

// Routes
app.use('/', authRoutes);

// 404
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found' },
  });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error({ error: err.message, stack: err.stack }, 'Unhandled error');
  res.status(500).json({
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
  });
});

app.listen(PORT, () => {
  logger.info(`🔐 Auth Service running on http://localhost:${PORT}`);
});

export default app;
