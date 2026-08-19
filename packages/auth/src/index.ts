export { getSupabaseBrowserClient } from './supabase-client';
export { AuthProvider, useAuth, resolveUserProfile } from './auth-provider';
export type { AuthState, AuthActions, AuthContextType, SignUpMetadata, UserProfileInfo } from './auth-provider';
export { AuthGuard } from './auth-guard';
export { useUserData } from './user-data';
export type { EnrolledCourseProgress, UserLearningState } from './user-data';

