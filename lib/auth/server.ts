import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export type Role = 'buyer' | 'seller' | 'admin';
export interface Profile {
  id: string;
  email: string;
  display_name: string | null;
  role: Role;
}
export interface AuthedUser {
  id: string;
  email: string | null;
  profile: Profile | null;
}

/** Server-verified current user + profile, or null (demo mode / signed out).
 * Uses auth.getUser() which validates the token with Supabase — never trust
 * client-supplied ids or role claims. */
export async function getCurrentUser(): Promise<AuthedUser | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase
    .from('profiles')
    .select('id, email, display_name, role')
    .eq('id', user.id)
    .single();
  return { id: user.id, email: user.email ?? null, profile: (profile as Profile) ?? null };
}

export async function requireUser(): Promise<AuthedUser | null> {
  return getCurrentUser();
}

export async function requireRole(role: Role): Promise<AuthedUser | null> {
  const user = await getCurrentUser();
  if (!user || user.profile?.role !== role) return null;
  return user;
}
