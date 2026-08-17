/**
 * CodeSense Academy — API Gateway
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { correlationMiddleware } from './middleware/correlation';
import { requestLogger } from './middleware/logger';
import { errorHandler } from './middleware/error-handler';
import { createRateLimiter } from './middleware/rate-limiter';
import { setupRoutes } from './routes';
import { logger } from './logger';

const app = express();
const PORT = process.env.API_GATEWAY_PORT ?? 4000;

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

app.use(cors({
  origin: (process.env.API_GATEWAY_CORS_ORIGIN ?? 'http://localhost:3000').split(','),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Correlation-ID'],
}));

app.use(express.json({ limit: '10mb' }));

app.use(correlationMiddleware);
app.use(requestLogger);
app.use(createRateLimiter());

app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    service: 'api-gateway',
    version: '0.1.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/ready', (_req, res) => {
  res.json({ status: 'ready' });
});

setupRoutes(app);

app.use(errorHandler);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found' },
  });
});

app.listen(PORT, () => {
  logger.info(`🚀 API Gateway running on http://localhost:${PORT}`);
});

export default app;
