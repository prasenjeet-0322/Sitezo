import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveSitePage } from '../lib/pageResolver.js';
import { businessTypes } from '../lib/businessTypes.js';

describe('pageResolver Regression Test Suite', () => {
  it('should resolve exact page matches for every template', () => {
    for (const template of businessTypes) {
      for (const page of template.defaultPages) {
        const result = resolveSitePage(template.defaultPages, page.id);
        assert.ok(result.page, `Expected page '${page.id}' to be resolved for template '${template.id}'`);
        assert.equal(result.page.id, page.id);
        assert.equal(result.isVirtual, false);
        assert.ok(result.page.sections.length > 0, `Page '${page.id}' should have at least 1 section`);
      }
    }
  });

  it('should dynamically construct virtual commerce pages (wishlist, cart, product-detail) when missing', () => {
    // Both photography templates do NOT define wishlist, cart, or product-detail in defaultPages
    const photographyTemplates = businessTypes.filter(t => 
      t.id === 'little-moments-baby-photography' || t.id === 'moments-photography-studio'
    );

    assert.ok(photographyTemplates.length >= 2, 'Expected photography templates to be present');

    const commercePageIds = ['wishlist', 'cart', 'product-detail'];

    for (const template of photographyTemplates) {
      for (const pageId of commercePageIds) {
        const result = resolveSitePage(template.defaultPages, pageId);
        assert.ok(result.page, `Virtual page '${pageId}' should resolve for '${template.id}'`);
        assert.equal(result.page.id, pageId);
        assert.equal(result.isVirtual, true);
        assert.equal(result.pageIndex, -1);

        // Verify sections: must have the commerce section, plus Navbar and Footer inherited from site
        const sectionTypes = result.page.sections.map(s => s.type.toLowerCase());
        assert.ok(
          sectionTypes.includes(pageId === 'product-detail' ? 'productdetail' : pageId),
          `Virtual page '${pageId}' must include core section`
        );
        assert.ok(sectionTypes.includes('navbar'), `Virtual page '${pageId}' should inherit Navbar`);
        assert.ok(sectionTypes.includes('footer'), `Virtual page '${pageId}' should inherit Footer`);
      }
    }
  });

  it('should resolve semantic aliases when requested page is missing', () => {
    // Find a template without 'collections' page
    const simpleStore = businessTypes.find(t => t.id === 'simple-catalog-store');
    assert.ok(simpleStore, 'simple-catalog-store should exist');

    // 'collections' is not explicitly in simpleStore defaultPages, but should alias to 'shop'
    const result = resolveSitePage(simpleStore.defaultPages, 'collections');
    assert.ok(result.page, 'collections should alias to shop or products page');
    assert.equal(result.page.id, 'shop');
  });

  it('should safely return null page for unknown page IDs', () => {
    const template = businessTypes[0];
    const result = resolveSitePage(template.defaultPages, 'non-existent-random-page-id-xyz');
    assert.equal(result.page, null);
    assert.equal(result.pageIndex, -1);
    assert.equal(result.isVirtual, false);
  });

  it('should gracefully handle empty or invalid pages input', () => {
    assert.equal(resolveSitePage([], 'home').page, null);
    assert.equal(resolveSitePage(null, 'home').page, null);
    assert.equal(resolveSitePage(undefined, 'home').page, null);
  });
});
