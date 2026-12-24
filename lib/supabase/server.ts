import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from './config';

/** RLS-scoped server client bound to the request cookies (Next 15 async
 * cookies()). Returns null in demo mode. Always verify identity with
 * auth.getUser() (server-validated), never getSession() alone. */
export async function createClient() {
  if (!isSupabaseConfigured()) return null;
  const cookieStore = await cookies();
  return createServerClient(supabaseUrl()!, supabaseAnonKey()!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component render; middleware refreshes the
          // session cookie, so a failed set here is safe to ignore.
        }
      },
    },
  });
}
