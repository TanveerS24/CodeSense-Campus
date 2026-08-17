/**
 * CodeSense Academy — Course Service Server
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();
import express from 'express';
import cors from 'cors';
import pino from 'pino';
import { courseRoutes } from './routes/course.routes';

const app = express();
const PORT = process.env.COURSE_SERVICE_PORT ?? 4003;

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'debug',
  transport: process.env.NODE_ENV !== 'production'
    ? { target: 'pino-pretty', options: { colorize: true } }
    : undefined,
  base: { service: 'course-service' },
});

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    service: 'course-service',
    version: '0.1.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/ready', (_req, res) => {
  res.json({ status: 'ready' });
});

app.use('/', courseRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found in course-service' },
  });
});

app.listen(PORT, () => {
  logger.info(`📚 Course Service running on http://localhost:${PORT}`);
});

export default app;
