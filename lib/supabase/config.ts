export function supabaseUrl(): string | null {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || null;
}
export function supabaseAnonKey(): string | null {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || null;
}
/** True only when both public Supabase env vars are present. When false the
 * app runs in honest demo mode: demo catalogue + NextAuth demo accounts,
 * no real identities, no subscription entitlements. */
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl() && supabaseAnonKey());
}
