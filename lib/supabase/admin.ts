import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { supabaseUrl } from './config';

/**
 * Service-role client. SERVER ONLY: bypasses RLS. Used for webhook writes
 * and entitlement reads after server-side identity verification.
 * Never import this from client components; the guard below throws if the
 * module is ever evaluated in a browser bundle.
 */
export function createAdminClient() {
  if (typeof window !== 'undefined') {
    throw new Error('Supabase admin client must never run in the browser');
  }
  const url = supabaseUrl();
  // New secret key (sb_secret_...) preferred; legacy service_role JWT accepted.
  const serviceRoleKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) return null;
  return createSupabaseClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
export function isSupabaseAdminConfigured(): boolean {
  return Boolean(
    supabaseUrl() &&
      (process.env.SUPABASE_SECRET_KEY?.trim() ||
        process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()),
  );
}
