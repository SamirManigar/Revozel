import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Verify a Paddle webhook `Paddle-Signature` header: `ts=<unix>;p1=<hex>`
 * where p1 = HMAC-SHA256(secret, `${ts}:${rawBody}`).
 * Pure and unit-testable. Fails closed on any malformed input.
 */
export function verifyPaddleSignature(
  rawBody: string,
  signatureHeader: string | null | undefined,
  secret: string | null | undefined,
  nowSeconds: number = Math.floor(Date.now() / 1000),
  toleranceSeconds: number = 300,
): boolean {
  if (!rawBody || !signatureHeader || !secret) return false;
  let ts: string | null = null;
  const signatures: string[] = [];
  for (const part of signatureHeader.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    const value = rest.join('=');
    if (key === 'ts') ts = value;
    if (key === 'p1' && value) signatures.push(value);
  }
  if (!ts || signatures.length === 0) return false;
  const tsNumber = Number(ts);
  if (!Number.isFinite(tsNumber)) return false;
  // Replay window.
  if (Math.abs(nowSeconds - tsNumber) > toleranceSeconds) return false;
  const expected = createHmac('sha256', secret).update(`${ts}:${rawBody}`).digest('hex');
  const expectedBuf = Buffer.from(expected, 'utf8');
  return signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, 'utf8');
    return sigBuf.length === expectedBuf.length && timingSafeEqual(sigBuf, expectedBuf);
  });
}

export function signPaddlePayload(rawBody: string, secret: string, ts: number): string {
  const p1 = createHmac('sha256', secret).update(`${ts}:${rawBody}`).digest('hex');
  return `ts=${ts};p1=${p1}`;
}
