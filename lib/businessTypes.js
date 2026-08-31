export const businessTypes = [
  {
    id: 'elegant-serif-jewelry',
    name: 'Elegant Jewelry Store',
    description: 'A sophisticated, high-end design for luxury brands with soft beige accents and serif typography.',
    tags: ['Retail', 'Luxury', 'Jewelry', 'Fashion'],
    theme_color: '#B58455',
    thumbnail: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    defaultSections: [
      { type: 'Navbar', variant: 'A', data: { business_name: 'L U M I N A', tagline: 'J E W E L R Y', announcement: 'FREE SHIPPING ON ALL ORDERS OVER $100', links: [{ name: "HOME", href: "?pageId=home" }, { name: "SHOP", href: "?pageId=shop" }, { name: "COLLECTIONS", href: "?pageId=collections" }, { name: "ABOUT US", href: "#" }, { name: "CONTACT", href: "#" }] } },
      { type: 'Hero', variant: 'J', data: { heading: 'Discover Elegance That Lasts', headingAccent: 'Forever', tagline: 'Timeless Beauty, Crafted For You' } },
      { type: 'Services', variant: 'I', data: { heading: 'Why Choose Us' } },
      { type: 'Gallery', variant: 'D', data: { heading: 'SHOP BY CATEGORY' } },
      { type: 'Products', variant: 'I', data: { tagline: 'OUR FAVORITE PICKS', heading: 'Timeless Pieces, Unforgettable You' } },
      { type: 'Cta', variant: 'D', data: { heading: 'LUXURY PACKAGING PERFECT FOR GIFTING', button_text: 'SHOP NOW' } },
      { type: 'Footer', variant: 'I', data: {} }
    ],
    defaultPages: [
      {
        id: 'home',
        name: 'Home',
        sections: [
          { type: 'Navbar', variant: 'A', data: { business_name: 'L U M I N A', tagline: 'J E W E L R Y', announcement: 'FREE SHIPPING ON ALL ORDERS OVER $100', links: [{ name: "HOME", href: "?pageId=home" }, { name: "SHOP", href: "?pageId=shop" }, { name: "COLLECTIONS", href: "?pageId=collections" }, { name: "ABOUT US", href: "#" }, { name: "CONTACT", href: "#" }] } },
          { type: 'Hero', variant: 'J', data: { heading: 'Discover Elegance That Lasts', headingAccent: 'Forever', tagline: 'Timeless Beauty, Crafted For You' } },
          { type: 'Services', variant: 'I', data: { heading: 'Why Choose Us' } },
          { type: 'Gallery', variant: 'D', data: { heading: 'SHOP BY CATEGORY' } },
          { type: 'Products', variant: 'I', data: { tagline: 'OUR FAVORITE PICKS', heading: 'Timeless Pieces, Unforgettable You' } },
          { type: 'Cta', variant: 'D', data: { heading: 'LUXURY PACKAGING PERFECT FOR GIFTING', button_text: 'SHOP NOW' } },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'shop',
        name: 'Shop',
        sections: [
          { type: 'Navbar', variant: 'A', data: { business_name: 'L U M I N A', tagline: 'J E W E L R Y', announcement: 'FREE SHIPPING ON ALL ORDERS OVER $100', links: [{ name: "HOME", href: "?pageId=home" }, { name: "SHOP", href: "?pageId=shop" }, { name: "COLLECTIONS", href: "?pageId=collections" }, { name: "ABOUT US", href: "#" }, { name: "CONTACT", href: "#" }] } },
          { type: 'Products', variant: 'I', data: { tagline: 'NEW ARRIVALS', heading: 'Shop Our Collection' } },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'collections',
        name: 'Collections',
        sections: [
          { type: 'Navbar', variant: 'A', data: { business_name: 'L U M I N A', tagline: 'J E W E L R Y', announcement: 'FREE SHIPPING ON ALL ORDERS OVER $100' } },
          { type: 'Gallery', variant: 'D', data: { heading: 'ALL COLLECTIONS' } },
          { type: 'Cta', variant: 'D', data: { heading: 'LUXURY PACKAGING PERFECT FOR GIFTING', button_text: 'SHOP NOW' } },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      }
    ]
  }
];

export const getPlaceholderData = (businessTypeId, sectionType) => {
  const typeConfig = businessTypes.find(b => b.id === businessTypeId);
  
  if (typeConfig && typeConfig.defaultSections) {
    const section = typeConfig.defaultSections.find(s => s.type === sectionType);
    if (section) {
      return {
        variant: section.variant,
        data: { ...section.data, _isPlaceholder: true }
      };
    }
  }

  // Pure dynamic fallback for AI / Empty state
  return {
    variant: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
    data: { _isPlaceholder: true }
  };
};
