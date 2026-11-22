import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { businessTypes } from '../lib/businessTypes.js';

describe('Business Templates Integrity Test Suite', () => {
  it('should have at least 6 configured business templates', () => {
    assert.ok(Array.isArray(businessTypes));
    assert.ok(businessTypes.length >= 6, `Expected at least 6 templates, found ${businessTypes.length}`);
  });

  it('every template must have a valid id, name, theme color, and defaultPages', () => {
    const seenIds = new Set();

    for (const t of businessTypes) {
      assert.ok(t.id && typeof t.id === 'string', 'Template must have a string id');
      assert.ok(!seenIds.has(t.id), `Duplicate template id found: ${t.id}`);
      seenIds.add(t.id);

      assert.ok(t.name && typeof t.name === 'string', `Template ${t.id} must have a name`);
      assert.ok(t.theme_color && t.theme_color.startsWith('#'), `Template ${t.id} must have a hex theme_color`);
      assert.ok(Array.isArray(t.defaultPages) && t.defaultPages.length > 0, `Template ${t.id} must have non-empty defaultPages`);

      // Ensure every template has a home page
      const homePage = t.defaultPages.find(p => p.id === 'home');
      assert.ok(homePage, `Template ${t.id} must have a 'home' page`);
      assert.ok(homePage.sections.length > 0, `Template ${t.id} home page must have sections`);
    }
  });

  it('every section within defaultPages must have a valid type and variant', () => {
    for (const t of businessTypes) {
      for (const page of t.defaultPages) {
        for (const section of page.sections) {
          assert.ok(section.type && typeof section.type === 'string', `Section in ${t.id}/${page.id} missing type`);
          assert.ok(section.variant && typeof section.variant === 'string', `Section ${section.type} in ${t.id}/${page.id} missing variant`);
        }
      }
    }
  });
});
