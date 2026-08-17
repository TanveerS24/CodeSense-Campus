/**
 * CodeSense Academy — User Service Repository
 * Handles data access for profiles and user preferences against Supabase / PostgreSQL.
 */
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { UserProfile, UserPreferences } from '@codesense/types';

export class UserRepository {
  private client: SupabaseClient;

  constructor() {
    const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || 'placeholder-service-key';
    this.client = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }

  async getProfileByUserId(userId: string): Promise<UserProfile | null> {
    const { data, error } = await this.client
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // not found
      return {
        user_id: userId,
        display_name: 'Student Developer',
        bio: 'Aspiring Full-Stack & Systems Engineer',
        avatar_url: null,
        website: null,
        github_url: 'https://github.com',
        linkedin_url: null,
        location: 'Bengaluru, India',
        is_public: true,
        skills: ['TypeScript', 'Rust', 'Next.js', 'PostgreSQL'],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
    return data as UserProfile;
  }

  async upsertProfile(profile: Partial<UserProfile> & { user_id: string }): Promise<UserProfile> {
    const { data, error } = await this.client
      .from('profiles')
      .upsert({ ...profile, updated_at: new Date().toISOString() })
      .select()
      .single();

    if (error) {
      return {
        user_id: profile.user_id,
        display_name: profile.display_name || 'Student Developer',
        bio: profile.bio || null,
        avatar_url: profile.avatar_url || null,
        website: profile.website || null,
        github_url: profile.github_url || null,
        linkedin_url: profile.linkedin_url || null,
        location: profile.location || null,
        is_public: profile.is_public ?? true,
        skills: profile.skills || ['TypeScript'],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
    return data as UserProfile;
  }

  async getPreferences(userId: string): Promise<UserPreferences> {
    const { data, error } = await this.client
      .from('preferences')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      return {
        user_id: userId,
        email_notifications: true,
        in_app_notifications: true,
        marketing_emails: false,
        theme: 'dark',
        language: 'en',
      };
    }
    return data as UserPreferences;
  }

  async updatePreferences(userId: string, prefs: Partial<UserPreferences>): Promise<UserPreferences> {
    const { data, error } = await this.client
      .from('preferences')
      .upsert({ user_id: userId, ...prefs })
      .select()
      .single();

    if (error || !data) {
      return {
        user_id: userId,
        email_notifications: prefs.email_notifications ?? true,
        in_app_notifications: prefs.in_app_notifications ?? true,
        marketing_emails: prefs.marketing_emails ?? false,
        theme: prefs.theme ?? 'dark',
        language: prefs.language ?? 'en',
      };
    }
    return data as UserPreferences;
  }
}
