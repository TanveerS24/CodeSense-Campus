/**
 * Auth middleware — validates Supabase JWT from Authorization header.
 */
import { Request, Response, NextFunction } from 'express';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseAdmin: SupabaseClient;

function getSupabase(): SupabaseClient {
  if (!supabaseAdmin) {
    const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || 'placeholder-service-key';
    supabaseAdmin = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return supabaseAdmin;
}

async function verifyToken(token: string) {
  try {
    const supabase = getSupabase();
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return { valid: false, error: error?.message ?? 'Invalid token', userId: undefined, email: undefined, role: undefined };
    }
    return {
      valid: true,
      userId: user.id,
      email: user.email,
      role: (user.user_metadata?.role as string) ?? 'STUDENT',
      error: undefined,
    };
  } catch (err: any) {
    return { valid: false, error: err.message, userId: undefined, email: undefined, role: undefined };
  }
}

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: string;
      };
    }
  }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
    });
  }

  const token = authHeader.substring(7);

  verifyToken(token).then((result: { valid: boolean; userId?: string; email?: string; role?: string; error?: string }) => {
    if (!result.valid) {
      return res.status(401).json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: result.error ?? 'Invalid token' },
      });
    }

    req.user = {
      id: result.userId!,
      email: result.email!,
      role: result.role!,
    };

    next();
  }).catch(() => {
    res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Token verification failed' },
    });
  });
}

export function optionalAuthMiddleware(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.substring(7);

  verifyToken(token).then((result: { valid: boolean; userId?: string; email?: string; role?: string }) => {
    if (result.valid) {
      req.user = {
        id: result.userId!,
        email: result.email!,
        role: result.role!,
      };
    }
    next();
  }).catch(() => next());
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Insufficient permissions' },
      });
    }

    next();
  };
}
