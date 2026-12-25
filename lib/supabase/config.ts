export function supabaseUrl(): string | null {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || null;
}
export function supabaseAnonKey(): string | null {
  // New publishable key (sb_publishable_...) preferred; legacy anon JWT
  // still accepted until Supabase deprecates it (early 2027).
  return (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    null
  );
}
/** True only when both public Supabase env vars are present. When false the
 * app runs in honest demo mode: demo catalogue + NextAuth demo accounts,
 * no real identities, no subscription entitlements. */
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl() && supabaseAnonKey());
}
