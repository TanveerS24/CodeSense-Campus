/**
 * CodeSense Academy — User Types
 */

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  status: UserStatus;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  user_id: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  website: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  location: string | null;
  is_public: boolean;
  skills: string[];
  created_at: string;
  updated_at: string;
}

export interface UserPreferences {
  user_id: string;
  email_notifications: boolean;
  in_app_notifications: boolean;
  marketing_emails: boolean;
  theme: 'dark' | 'light' | 'system';
  language: string;
}

export type UserRole =
  | 'STUDENT'
  | 'INSTRUCTOR'
  | 'ADMIN'
  | 'SUPPORT'
  | 'CONTENT_MANAGER'
  | 'ANALYST'
  | 'SUPER_ADMIN';

export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED';
