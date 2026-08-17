/**
 * CodeSense Academy — User Service Server
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();
import express from 'express';
import cors from 'cors';
import pino from 'pino';
import { userRoutes } from './routes/user.routes';

const app = express();
const PORT = process.env.USER_SERVICE_PORT ?? 4002;

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'debug',
  transport: process.env.NODE_ENV !== 'production'
    ? { target: 'pino-pretty', options: { colorize: true } }
    : undefined,
  base: { service: 'user-service' },
});

app.use(cors());
app.use(express.json());

// Health checks
app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    service: 'user-service',
    version: '0.1.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/ready', (_req, res) => {
  res.json({ status: 'ready' });
});

// Routes
app.use('/', userRoutes);

// 404
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found in user-service' },
  });
});

app.listen(PORT, () => {
  logger.info(`👤 User Service running on http://localhost:${PORT}`);
});

export default app;
