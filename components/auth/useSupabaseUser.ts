'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export interface SupabaseUserInfo { id: string; email: string | null; name: string | null }

/** Current Supabase user for UI display only (authorization is server-side).
 * Returns null in demo mode or when signed out. */
export function useSupabaseUser(): SupabaseUserInfo | null {
  const [user, setUser] = useState<SupabaseUserInfo | null>(null);
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    if (!supabase) return;
    let mounted = true;
    supabase.auth.getUser().then(({ data }) => {
      if (mounted && data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email ?? null,
          name: (data.user.user_metadata?.display_name as string) ?? null,
        });
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setUser(session?.user ? {
        id: session.user.id,
        email: session.user.email ?? null,
        name: (session.user.user_metadata?.display_name as string) ?? null,
      } : null);
    });
    return () => { mounted = false; listener.subscription.unsubscribe(); };
  }, []);
  return user;
}

export async function supabaseSignOut() {
  const supabase = createClient();
  if (supabase) await supabase.auth.signOut();
}
