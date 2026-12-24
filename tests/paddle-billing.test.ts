import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verifyPaddleSignature, signPaddlePayload } from '../lib/paddle/signature.ts';
import { planForPriceId, priceIdForPlan } from '../lib/paddle/plans.ts';
import { deriveEntitlement, hasPlan, isStaleEvent } from '../lib/billing/entitlement.ts';
import { extractSubscriptionUpdate, parsePaddleEvent } from '../lib/paddle/webhook.ts';

const SECRET = 'test-webhook-secret';
const ENV = { creatorProPriceId: 'pri_pro', studioPriceId: 'pri_studio' };
const NOW = 1_800_000_000;

test('valid signature passes', () => {
  const body = JSON.stringify({ event_id: 'evt_1' });
  const header = signPaddlePayload(body, SECRET, NOW);
  assert.equal(verifyPaddleSignature(body, header, SECRET, NOW), true);
});

test('invalid signature / wrong secret / tampered body fails', () => {
  const body = JSON.stringify({ event_id: 'evt_1' });
  const header = signPaddlePayload(body, SECRET, NOW);
  assert.equal(verifyPaddleSignature(body, header, 'wrong', NOW), false);
  assert.equal(verifyPaddleSignature(body + ' ', header, SECRET, NOW), false);
  assert.equal(verifyPaddleSignature(body, 'ts=1;p1=deadbeef', SECRET, NOW), false);
  assert.equal(verifyPaddleSignature(body, null, SECRET, NOW), false);
  assert.equal(verifyPaddleSignature(body, header, null, NOW), false);
});

test('replay window rejects old timestamps', () => {
  const body = '{}';
  const header = signPaddlePayload(body, SECRET, NOW - 3600);
  assert.equal(verifyPaddleSignature(body, header, SECRET, NOW), false);
  assert.equal(verifyPaddleSignature(body, header, SECRET, NOW, 7200), true);
});

test('plan/price mapping incl unknown price', () => {
  assert.equal(priceIdForPlan('creator_pro', ENV), 'pri_pro');
  assert.equal(priceIdForPlan('studio', {}), null);
  assert.equal(planForPriceId('pri_studio', ENV), 'studio');
  assert.equal(planForPriceId('pri_unknown', ENV), null);
  assert.equal(planForPriceId(null, ENV), null);
});

test('entitlement: active, canceled-not-expired, expired, past_due grace', () => {
  const now = new Date('2027-01-15T00:00:00Z');
  const active = deriveEntitlement([{ plan: 'creator_pro', status: 'active', current_period_end: '2027-02-01T00:00:00Z' }], now);
  assert.equal(active.active, true);
  assert.equal(hasPlan(active, 'creator_pro'), true);
  assert.equal(hasPlan(active, 'studio'), false);

  const canceledFuture = deriveEntitlement([{ plan: 'studio', status: 'canceled', cancel_at_period_end: true, current_period_end: '2027-02-01T00:00:00Z' }], now);
  assert.equal(canceledFuture.active, true);
  assert.equal(hasPlan(canceledFuture, 'studio'), true);

  const canceledExpired = deriveEntitlement([{ plan: 'studio', status: 'canceled', cancel_at_period_end: true, current_period_end: '2027-01-01T00:00:00Z' }], now);
  assert.equal(canceledExpired.active, false);

  const pastDueGrace = deriveEntitlement([{ plan: 'creator_pro', status: 'past_due', current_period_end: '2027-01-10T00:00:00Z' }], now);
  assert.equal(pastDueGrace.active, true);
  const pastDueExpired = deriveEntitlement([{ plan: 'creator_pro', status: 'past_due', current_period_end: '2027-01-01T00:00:00Z' }], now);
  assert.equal(pastDueExpired.active, false);

  const paused = deriveEntitlement([{ plan: 'studio', status: 'paused', current_period_end: '2027-02-01T00:00:00Z' }], now);
  assert.equal(paused.active, false);
  assert.equal(deriveEntitlement([], now).active, false);
});

test('stale event ordering guard', () => {
  assert.equal(isStaleEvent('2027-01-02T00:00:00Z', '2027-01-01T00:00:00Z'), false);
  assert.equal(isStaleEvent('2027-01-01T00:00:00Z', '2027-01-02T00:00:00Z'), true);
  assert.equal(isStaleEvent('2027-01-01T00:00:00Z', null), false);
});

const USER_ID = '123e4567-e89b-12d3-a456-426614174000';
function subEvent(overrides: Record<string, unknown> = {}) {
  return parsePaddleEvent(JSON.stringify({
    event_id: 'evt_1',
    event_type: 'subscription.created',
    occurred_at: '2027-01-01T00:00:00Z',
    data: {
      id: 'sub_1', status: 'active', customer_id: 'ctm_1',
      custom_data: { user_id: USER_ID, plan: 'creator_pro' },
      items: [{ price: { id: 'pri_pro' } }],
      current_billing_period: { starts_at: '2027-01-01T00:00:00Z', ends_at: '2027-02-01T00:00:00Z' },
      scheduled_change: null,
      ...overrides,
    },
  }))!;
}

test('webhook extraction: subscription event maps user/plan/period', () => {
  const result = extractSubscriptionUpdate(subEvent(), ENV);
  assert.ok('update' in result);
  if ('update' in result) {
    assert.equal(result.update.userId, USER_ID);
    assert.equal(result.update.plan, 'creator_pro');
    assert.equal(result.update.currentPeriodEnd, '2027-02-01T00:00:00Z');
  }
});

test('webhook extraction: unknown price and bad user are ignored', () => {
  const unknown = extractSubscriptionUpdate(subEvent({ items: [{ price: { id: 'pri_nope' } }] }), ENV);
  assert.deepEqual(unknown, { ignore: 'unknown_price_id' });
  const badUser = extractSubscriptionUpdate(subEvent({ custom_data: { user_id: 'not-a-uuid' } }), ENV);
  assert.deepEqual(badUser, { ignore: 'missing_or_invalid_custom_data_user_id' });
});

test('webhook extraction: canceled keeps access flag; malformed event null', () => {
  const event = subEvent({ status: 'canceled', scheduled_change: { action: 'cancel' } });
  event.event_type = 'subscription.canceled';
  const result = extractSubscriptionUpdate(event, ENV);
  assert.ok('update' in result);
  if ('update' in result) assert.equal(result.update.cancelAtPeriodEnd, true);
  assert.equal(parsePaddleEvent('not json'), null);
  assert.equal(parsePaddleEvent('{"event_id":1}'), null);
});
