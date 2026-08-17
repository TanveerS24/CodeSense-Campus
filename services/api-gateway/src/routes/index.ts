/**
 * API Gateway — Route Definitions
 */
import { Express, Request } from 'express';
import { createProxyMiddleware, type Options } from 'http-proxy-middleware';
import { authMiddleware, optionalAuthMiddleware, requireRole } from '../middleware/auth';
import { logger } from '../logger';

const DEFAULT_SERVICE_URLS: Record<string, string> = {
  AUTH_SERVICE_URL: 'http://localhost:4001',
  USER_SERVICE_URL: 'http://localhost:4002',
  COURSE_SERVICE_URL: 'http://localhost:4003',
  ENROLLMENT_SERVICE_URL: 'http://localhost:4004',
  PROGRESS_SERVICE_URL: 'http://localhost:4005',
  PRACTICE_SERVICE_URL: 'http://localhost:4006',
  PROJECT_SERVICE_URL: 'http://localhost:4007',
  ACHIEVEMENT_SERVICE_URL: 'http://localhost:4008',
  CERTIFICATE_SERVICE_URL: 'http://localhost:4009',
  COMMERCE_SERVICE_URL: 'http://localhost:4010',
  PAYMENT_SERVICE_URL: 'http://localhost:4011',
  DISCOUNT_SERVICE_URL: 'http://localhost:4012',
  REFERRAL_SERVICE_URL: 'http://localhost:4013',
  WALLET_SERVICE_URL: 'http://localhost:4014',
  NOTIFICATION_SERVICE_URL: 'http://localhost:4015',
  COMMUNICATION_SERVICE_URL: 'http://localhost:4016',
  FRAUD_SERVICE_URL: 'http://localhost:4017',
  ANALYTICS_SERVICE_URL: 'http://localhost:4018',
  AUDIT_SERVICE_URL: 'http://localhost:4019',
  SUPPORT_SERVICE_URL: 'http://localhost:4020',
  ADMIN_SERVICE_URL: 'http://localhost:4021',
  AI_RECOMMENDATION_SERVICE_URL: 'http://localhost:4022',
};

function proxyToService(envVar: string): Options {
  const target = process.env[envVar] || DEFAULT_SERVICE_URLS[envVar];
  if (!target) {
    logger.warn(`Service URL not configured: ${envVar}`);
  }

  return {
    target: target ?? 'http://localhost:9999',
    changeOrigin: true,
    on: {
      proxyReq: (proxyReq, req) => {
        const expressReq = req as unknown as Request;
        if (expressReq.correlationId) {
          proxyReq.setHeader('X-Correlation-ID', expressReq.correlationId);
        }
        if (expressReq.user) {
          proxyReq.setHeader('X-User-ID', expressReq.user.id);
          proxyReq.setHeader('X-User-Email', expressReq.user.email);
          proxyReq.setHeader('X-User-Role', expressReq.user.role);
        }
      },
      error: (err, _req, res) => {
        logger.error({ error: err.message }, 'Proxy error');
        if ('writeHead' in res && typeof res.writeHead === 'function') {
          (res as any).writeHead(502);
          (res as any).end(JSON.stringify({
            success: false,
            error: { code: 'SERVICE_UNAVAILABLE', message: 'Upstream service is unavailable' },
          }));
        }
      },
    },
  };
}

export function setupRoutes(app: Express) {
  // Public
  app.use('/api/v1/auth', createProxyMiddleware(proxyToService('AUTH_SERVICE_URL')));
  app.use('/api/v1/courses', optionalAuthMiddleware, createProxyMiddleware(proxyToService('COURSE_SERVICE_URL')));
  app.use('/api/v1/certificates/verify', createProxyMiddleware(proxyToService('CERTIFICATE_SERVICE_URL')));

  // Protected
  app.use('/api/v1/users', authMiddleware, createProxyMiddleware(proxyToService('USER_SERVICE_URL')));
  app.use('/api/v1/enrollments', authMiddleware, createProxyMiddleware(proxyToService('ENROLLMENT_SERVICE_URL')));
  app.use('/api/v1/progress', authMiddleware, createProxyMiddleware(proxyToService('PROGRESS_SERVICE_URL')));
  app.use('/api/v1/practice', authMiddleware, createProxyMiddleware(proxyToService('PRACTICE_SERVICE_URL')));
  app.use('/api/v1/projects', authMiddleware, createProxyMiddleware(proxyToService('PROJECT_SERVICE_URL')));
  app.use('/api/v1/achievements', authMiddleware, createProxyMiddleware(proxyToService('ACHIEVEMENT_SERVICE_URL')));
  app.use('/api/v1/certificates', authMiddleware, createProxyMiddleware(proxyToService('CERTIFICATE_SERVICE_URL')));
  app.use('/api/v1/commerce', authMiddleware, createProxyMiddleware(proxyToService('COMMERCE_SERVICE_URL')));
  app.use('/api/v1/payments', authMiddleware, createProxyMiddleware(proxyToService('PAYMENT_SERVICE_URL')));
  app.use('/api/v1/discounts', authMiddleware, createProxyMiddleware(proxyToService('DISCOUNT_SERVICE_URL')));
  app.use('/api/v1/referrals', authMiddleware, createProxyMiddleware(proxyToService('REFERRAL_SERVICE_URL')));
  app.use('/api/v1/wallet', authMiddleware, createProxyMiddleware(proxyToService('WALLET_SERVICE_URL')));
  app.use('/api/v1/notifications', authMiddleware, createProxyMiddleware(proxyToService('NOTIFICATION_SERVICE_URL')));
  app.use('/api/v1/support', authMiddleware, createProxyMiddleware(proxyToService('SUPPORT_SERVICE_URL')));
  app.use('/api/v1/recommendations', authMiddleware, createProxyMiddleware(proxyToService('AI_RECOMMENDATION_SERVICE_URL')));

  // Admin
  app.use('/api/v1/admin', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), createProxyMiddleware(proxyToService('ADMIN_SERVICE_URL')));
  app.use('/api/v1/analytics', authMiddleware, requireRole('ADMIN', 'ANALYST', 'SUPER_ADMIN'), createProxyMiddleware(proxyToService('ANALYTICS_SERVICE_URL')));
  app.use('/api/v1/audit', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), createProxyMiddleware(proxyToService('AUDIT_SERVICE_URL')));
  app.use('/api/v1/fraud', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), createProxyMiddleware(proxyToService('FRAUD_SERVICE_URL')));
  app.use('/api/v1/communications', authMiddleware, requireRole('ADMIN', 'CONTENT_MANAGER', 'SUPER_ADMIN'), createProxyMiddleware(proxyToService('COMMUNICATION_SERVICE_URL')));

  logger.info('All API routes configured');
}
