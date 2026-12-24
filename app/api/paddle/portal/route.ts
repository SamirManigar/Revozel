import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/server';
import { createAdminClient } from '@/lib/supabase/admin';

/**
 * POST /api/paddle/portal -> { url } Paddle Customer Portal session for the
 * signed-in user's mapped Paddle customer. Fails closed (503) without
 * PADDLE_API_KEY / DB mapping; never fakes a portal link.
 */
export async function POST() {
  const apiKey = process.env.PADDLE_API_KEY?.trim();
  const paddleEnv = process.env.PADDLE_ENV?.trim() || 'sandbox';
  if (!apiKey) {
    return NextResponse.json({ error: 'Customer portal is not configured yet.' }, { status: 503 });
  }
  if (paddleEnv === 'sandbox' && !apiKey.startsWith('pdl_sdbx_')) {
    return NextResponse.json({ error: 'Paddle API key does not match sandbox environment.' }, { status: 503 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  const { data: mapping } = await admin
    .from('paddle_customers')
    .select('paddle_customer_id')
    .eq('user_id', user.id)
    .single();
  if (!mapping) {
    return NextResponse.json({ error: 'No Paddle customer for this account yet.' }, { status: 404 });
  }
  const base = paddleEnv === 'production' ? 'https://api.paddle.com' : 'https://sandbox-api.paddle.com';
  const res = await fetch(`${base}/customers/${mapping.paddle_customer_id}/portal-sessions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  if (!res.ok) {
    console.error('paddle portal session failed', res.status);
    return NextResponse.json({ error: 'Could not create portal session.' }, { status: 502 });
  }
  const json = (await res.json()) as { data?: { urls?: { general?: { overview?: string } } } };
  const url = json.data?.urls?.general?.overview;
  if (!url) return NextResponse.json({ error: 'Portal URL missing in response.' }, { status: 502 });
  return NextResponse.json({ url });
}
