const VIRTUAL_COMMERCE_SECTIONS = {
  wishlist: { title: 'My Wishlist', section: { type: 'Wishlist', variant: 'A', data: {} } },
  cart: { title: 'Shopping Bag', section: { type: 'Cart', variant: 'A', data: {} } },
  'product-detail': { title: 'Product Details', section: { type: 'ProductDetail', variant: 'A', data: {} } },
  contact: { title: 'Contact Us', section: { type: 'Contact', variant: 'D', data: {} } },
};

const PAGE_ALIASES = {
  collections: ['shop', 'gallery', 'portfolio', 'packages', 'services'],
  shop: ['collections', 'packages', 'services'],
  packages: ['services', 'shop'],
  portfolio: ['gallery', 'collections'],
  services: ['packages', 'collections'],
};

function findSharedSection(pages, typeName) {
  const lowerTarget = typeName.toLowerCase();
  for (const page of pages) {
    const match = page.sections?.find(s => (s.type || '').toLowerCase() === lowerTarget);
    if (match) {
      return {
        ...match,
        data: match.data ? { ...match.data } : {},
      };
    }
  }
  return null;
}

/**
 * Resolves a page by ID from a site's pages array, falling back to semantic
 * aliases or dynamically constructed commerce/utility pages (wishlist, cart, product-detail)
 * using the site's own Navbar and Footer sections.
 */
export function resolveSitePage(pages = [], requestedPageId = 'home') {
  if (!Array.isArray(pages) || pages.length === 0) {
    return { page: null, pageIndex: -1, isVirtual: false };
  }

  const normalizedId = String(requestedPageId || 'home').trim() || 'home';

  const exactIndex = pages.findIndex(p => p.id === normalizedId);
  if (exactIndex !== -1) {
    return { page: pages[exactIndex], pageIndex: exactIndex, isVirtual: false };
  }

  const aliases = PAGE_ALIASES[normalizedId];
  if (aliases) {
    for (const alias of aliases) {
      const aliasIndex = pages.findIndex(p => p.id === alias);
      if (aliasIndex !== -1) {
        return { page: pages[aliasIndex], pageIndex: aliasIndex, isVirtual: false };
      }
    }
  }

  if (normalizedId === 'shop') {
    const productPageIndex = pages.findIndex(p =>
      p.sections?.some(s => (s.type || '').toLowerCase() === 'products')
    );
    if (productPageIndex !== -1) {
      return { page: pages[productPageIndex], pageIndex: productPageIndex, isVirtual: false };
    }
  }

  const virtualConfig = VIRTUAL_COMMERCE_SECTIONS[normalizedId];
  if (virtualConfig) {
    const navbarSection = findSharedSection(pages, 'Navbar');
    const footerSection = findSharedSection(pages, 'Footer');
    const sections = [
      ...(navbarSection ? [navbarSection] : []),
      { ...virtualConfig.section, data: { ...virtualConfig.section.data } },
      ...(footerSection ? [footerSection] : []),
    ];

    return {
      page: {
        id: normalizedId,
        title: virtualConfig.title,
        sections,
      },
      pageIndex: -1,
      isVirtual: true,
    };
  }

  if (normalizedId === 'about') {
    const aboutIdx = pages.findIndex(p =>
      p.sections?.some(s => (s.type || '').toLowerCase() === 'about')
    );
    if (aboutIdx !== -1) {
      return { page: pages[aboutIdx], pageIndex: aboutIdx, isVirtual: false };
    }
  }

  return { page: null, pageIndex: -1, isVirtual: false };
}

