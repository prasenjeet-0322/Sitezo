import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { plans } from '../lib/plans.js';

describe('Plans & Billing Integrity Test Suite', () => {
  it('should export valid subscription plans array', () => {
    assert.ok(Array.isArray(plans), 'Plans must be an array');
    assert.ok(plans.length >= 2, 'Should have at least 2 billing tiers');
  });

  it('each plan must have id, name, price, and features', () => {
    for (const plan of plans) {
      assert.ok(plan.id && typeof plan.id === 'string', 'Plan must have id');
      assert.ok(plan.name && typeof plan.name === 'string', 'Plan must have name');
      assert.ok(typeof plan.price === 'number' && plan.price >= 0, 'Plan price must be non-negative number');
      assert.ok(Array.isArray(plan.features) && plan.features.length > 0, 'Plan must have features array');
    }
  });
});
