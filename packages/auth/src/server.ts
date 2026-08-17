/**
 * CodeSense Academy — Server-side Supabase Client
 *
 * Creates a Supabase admin client using the service role key.
 * For use in backend services only — NEVER expose service role key to the browser.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let serverClient: SupabaseClient | null = null;

export function getSupabaseServerClient(): SupabaseClient {
  if (serverClient) return serverClient;

  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      'Missing Supabase server environment variables. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY).',
    );
  }

  serverClient = createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return serverClient;
}

/**
 * Verify a JWT token from Supabase Auth.
 * Used by microservices to validate incoming requests.
 */
export async function verifyToken(token: string): Promise<{
  valid: boolean;
  userId?: string;
  email?: string;
  role?: string;
  error?: string;
}> {
  try {
    const supabase = getSupabaseServerClient();
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return { valid: false, error: error?.message ?? 'Invalid token' };
    }

    return {
      valid: true,
      userId: user.id,
      email: user.email,
      role: (user.user_metadata?.role as string) ?? 'STUDENT',
    };
  } catch (err) {
    return { valid: false, error: 'Token verification failed' };
  }
}
