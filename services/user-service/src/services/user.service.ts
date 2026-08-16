/**
 * CodeSense Academy — User Service Business Logic
 */
import { UserRepository } from '../repositories/user.repository';
import type { UserProfile, UserPreferences } from '@codesense/types';

export class UserService {
  private userRepo: UserRepository;

  constructor() {
    this.userRepo = new UserRepository();
  }

  async getProfile(userId: string): Promise<UserProfile> {
    const profile = await this.userRepo.getProfileByUserId(userId);
    if (!profile) {
      // Create a default initial profile
      return this.userRepo.upsertProfile({
        user_id: userId,
        display_name: 'New Student',
        bio: '',
        is_public: true,
        skills: [],
      });
    }
    return profile;
  }

  async getPublicProfile(userId: string): Promise<Partial<UserProfile> | null> {
    const profile = await this.userRepo.getProfileByUserId(userId);
    if (!profile || !profile.is_public) {
      return null;
    }
    return {
      user_id: profile.user_id,
      display_name: profile.display_name,
      bio: profile.bio,
      avatar_url: profile.avatar_url,
      github_url: profile.github_url,
      linkedin_url: profile.linkedin_url,
      website: profile.website,
      skills: profile.skills,
      created_at: profile.created_at,
    };
  }

  async updateProfile(userId: string, data: Partial<UserProfile>): Promise<UserProfile> {
    return this.userRepo.upsertProfile({
      ...data,
      user_id: userId,
    });
  }

  async getPreferences(userId: string): Promise<UserPreferences> {
    return this.userRepo.getPreferences(userId);
  }

  async updatePreferences(userId: string, prefs: Partial<UserPreferences>): Promise<UserPreferences> {
    return this.userRepo.updatePreferences(userId, prefs);
  }
}
