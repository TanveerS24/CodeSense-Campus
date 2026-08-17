/**
 * Auth Service — Business Logic
 *
 * Wraps Supabase Admin SDK for auth operations.
 * The authoritative identity provider is Supabase; this service
 * provides the API layer and emits domain events.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let supabase: SupabaseClient;

function getClient(): SupabaseClient {
  if (!supabase) {
    const url = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
    if (!url || !serviceKey) {
      throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY)');
    }
    supabase = createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return supabase;
}

export class AuthService {
  async signUp(data: { email: string; password: string; full_name: string }) {
    const client = getClient();

    const { data: authData, error } = await client.auth.admin.createUser({
      email: data.email,
      password: data.password,
      user_metadata: {
        full_name: data.full_name,
        role: 'STUDENT',
      },
      email_confirm: false,
    });

    if (error) {
      return { error: error.message, user: null };
    }

    // TODO: Emit UserRegistered domain event
    // eventBus.emit({ event_type: 'UserRegistered', payload: { userId: authData.user.id, email: data.email } })

    return { error: null, user: authData.user };
  }

  async signIn(data: { email: string; password: string }) {
    // Note: For email/password sign-in, the client SDK handles this directly.
    // This endpoint is for server-side sign-in flows or validation.
    const client = getClient();

    const { data: authData, error } = await client.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      return { error: error.message, user: null, session: null };
    }

    // TODO: Emit UserLoggedIn domain event

    return { error: null, user: authData.user, session: authData.session };
  }

  async resetPassword(email: string) {
    const client = getClient();

    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.SITE_URL ?? 'http://localhost:3000'}/auth/reset-password`,
    });

    return { error: error?.message ?? null };
  }

  async getUser(userId: string) {
    const client = getClient();

    const { data, error } = await client.auth.admin.getUserById(userId);

    if (error) {
      throw new Error(error.message);
    }

    return data.user;
  }

  async updateUserRole(userId: string, role: string) {
    const client = getClient();

    const { error } = await client.auth.admin.updateUserById(userId, {
      user_metadata: { role },
    });

    if (error) {
      throw new Error(error.message);
    }

    // TODO: Emit RoleChanged domain event + audit log
  }
}
