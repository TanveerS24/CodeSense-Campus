/**
 * CodeSense Academy — Enrollment Service Server
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();
import express from 'express';
import cors from 'cors';
import pino from 'pino';
import { enrollmentRoutes } from './routes/enrollment.routes';

const app = express();
const PORT = process.env.ENROLLMENT_SERVICE_PORT ?? 4004;

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'debug',
  transport: process.env.NODE_ENV !== 'production'
    ? { target: 'pino-pretty', options: { colorize: true } }
    : undefined,
  base: { service: 'enrollment-service' },
});

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    service: 'enrollment-service',
    version: '0.1.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/ready', (_req, res) => {
  res.json({ status: 'ready' });
});

app.use('/', enrollmentRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found in enrollment-service' },
  });
});

app.listen(PORT, () => {
  logger.info(`📋 Enrollment Service running on http://localhost:${PORT}`);
});

export default app;
