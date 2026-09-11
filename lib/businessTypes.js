export const templateCategories = [
  {
    id: 'universal-catalog',
    name: 'Universal Catalog Websites',
    shortName: 'Universal Catalog',
    icon: '🛍️',
    tagline: 'Multi-Niche Storefronts for Any Products',
    description: 'A pure, high-conversion universal product-first storefront with circular category navigation, instant filters, and high-density product grids for Jewelry, Toys, Books, Fashion & more.',
    badge: 'Universal',
    themeColor: '#8B5CF6',
    pillBg: 'bg-purple-50 text-purple-700 border-purple-200',
    thumbnail: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
    sampleTags: ['Universal', 'Toys', 'Books', 'Jewellery', 'Fashion']
  },
  {
    id: 'photography',
    name: 'Photography Shoot Websites',
    shortName: 'Photography Shoot',
    icon: '📸',
    tagline: 'Baby Shoots, Newborn, Maternity & Studios',
    description: 'Heartwarming milestone packages, polaroid galleries, booking forms & parent testimonials.',
    badge: 'Ready Designs',
    themeColor: '#E06A7C',
    pillBg: 'bg-rose-50 text-rose-600 border-rose-200',
    thumbnail: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80',
    sampleTags: ['Baby Shoot', 'Milestones', 'Polaroids', 'Studio']
  },
  {
    id: 'jewellery',
    name: 'Jewellery Websites',
    shortName: 'Jewellery & Luxury',
    icon: '💎',
    tagline: 'Bridal Heritage, Fine Gold & Modern Diamonds',
    description: 'High-converting luxury editorial layouts, polki jewellery lookbooks & elegant typography.',
    badge: 'Ready Designs',
    themeColor: '#B58455',
    pillBg: 'bg-amber-50 text-amber-700 border-amber-200',
    thumbnail: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    sampleTags: ['Bridal', 'Diamonds', 'Serif Editorial', 'Lookbook']
  }
];

export const businessTypes = [
  {
    id: 'elegant-serif-jewelry',
    name: 'Elegant Jewelry Store',
    category: 'jewellery',
    categoryName: 'Jewellery & Luxury',
    description: 'A sophisticated, high-end design for luxury brands with soft beige accents and serif typography.',
    tags: ['Retail', 'Luxury', 'Jewelry', 'Fashion'],
    theme_color: '#B58455',
    thumbnail: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    defaultSections: [
      { 
        type: 'Navbar', 
        variant: 'A', 
        data: { 
          business_name: 'YOUR BUSINESS NAME', 
          tagline: 'FINE JEWELLERY & LUXURY', 
          announcement: 'FREE SHIPPING ON ALL ORDERS OVER $100', 
          links: [
            { name: "HOME", href: "?pageId=home" }, 
            { name: "SHOP", href: "?pageId=shop" }, 
            { name: "COLLECTIONS", href: "?pageId=collections" }, 
            { name: "ABOUT US", href: "?pageId=about" }, 
            { name: "CONTACT", href: "?pageId=contact" }
          ] 
        } 
      },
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
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY', 
              announcement: 'FREE SHIPPING ON ALL ORDERS OVER $100', 
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ] 
            } 
          },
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
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Products', variant: 'I', data: { tagline: 'NEW ARRIVALS', heading: 'Shop Our Entire Collection' } },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'collections',
        name: 'Collections',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Gallery', variant: 'D', data: { heading: 'ALL COLLECTIONS' } },
          { type: 'Cta', variant: 'D', data: { heading: 'LUXURY PACKAGING PERFECT FOR GIFTING', button_text: 'SHOP NOW' } },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'about',
        name: 'About Us',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'About', variant: 'F', data: { heading: 'The Art of Timeless Luxury', tagline: 'OUR CRAFT & PASSION' } },
          { type: 'Services', variant: 'I', data: { heading: 'Exceptional Craftsmanship Standards' } },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'contact',
        name: 'Contact',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Contact', variant: 'D', data: { business_name: 'YOUR BUSINESS NAME' } },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'cart',
        name: 'Shopping Cart',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Cart', variant: 'A', data: {} },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'wishlist',
        name: 'My Wishlist',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Wishlist', variant: 'A', data: {} },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      },
      {
        id: 'product-detail',
        name: 'Product Details',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & LUXURY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "SHOP", href: "?pageId=shop" }, 
                { name: "COLLECTIONS", href: "?pageId=collections" }, 
                { name: "ABOUT US", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'ProductDetail', variant: 'A', data: {} },
          { type: 'Footer', variant: 'I', data: {} }
        ]
      }
    ]
  },
  {
    id: 'royal-heritage-jewelry',
    name: 'Royal Heritage Bridal Jewellery',
    category: 'jewellery',
    categoryName: 'Jewellery & Luxury',
    description: 'An opulent Indian bridal & fine jewellery template featuring turquoise accents, celebrity closets, lookbooks, and handcrafted heritage storytelling.',
    tags: ['Luxury', 'Jewelry', 'Bridal', 'Indian Heritage', 'Fashion'],
    theme_color: '#20B2AA',
    thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    defaultSections: [
      { 
        type: 'Navbar', 
        variant: 'B', 
        data: { 
          business_name: 'YOUR BUSINESS NAME', 
          tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY', 
          announcement: 'COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING ON ORDERS ABOVE ₹5,000',
          links: [
            { name: "BRIDAL", href: "?pageId=home" },
            { name: "COLLECTIONS", href: "?pageId=collections" },
            { name: "CELEBRITY CLOSET", href: "#celebrity" },
            { name: "SHOP ALL", href: "?pageId=shop" },
            { name: "OUR STORY", href: "?pageId=about" },
            { name: "AS SEEN IN", href: "#press" },
            { name: "CONTACT", href: "?pageId=contact" }
          ]
        } 
      },
      { 
        type: 'Hero', 
        variant: 'K', 
        data: { 
          heading: 'Royal Jewelry Collection', 
          tagline: 'HERITAGE & HANDCRAFTED LUXURY',
          description: 'Discover the majestic grandeur of handcrafted Polki, Kundan & 92.5 Sterling Silver jewellery designed for the modern royal bride.' 
        } 
      },
      { 
        type: 'Products', 
        variant: 'J', 
        data: { 
          heading: 'Stories of Eternal Romance', 
          tagline: 'HANDCRAFTED IN 92.5 STERLING SILVER',
          whatsapp_number: 'XXXXXXXXXX'
        } 
      },
      { 
        type: 'Gallery', 
        variant: 'E', 
        data: { 
          heading: 'The Bridal Lookbook',
          subheading: 'Real brides & bespoke styling inspirations captured across unforgettable celebrations.' 
        } 
      },
      { 
        type: 'Testimonials', 
        variant: 'E', 
        data: { 
          heading: 'Celebrity Spotted',
          subheading: 'Adorned by Bollywood icons on red carpets & royal nuptials worldwide.' 
        } 
      },
      { 
        type: 'Services', 
        variant: 'J', 
        data: { 
          heading: 'Shop by Category' 
        } 
      },
      { 
        type: 'About', 
        variant: 'F', 
        data: { 
          heading: 'Redefining Luxury', 
          tagline: 'CRAFTSMANSHIP & HERITAGE' 
        } 
      },
      { 
        type: 'Cta', 
        variant: 'E', 
        data: {} 
      },
      { 
        type: 'Products', 
        variant: 'K', 
        data: { 
          heading: 'Fresh Off The Workbench',
          tagline: 'NEW ARRIVALS & LIMITED DROPS',
          whatsapp_number: 'XXXXXXXXXX'
        } 
      },
      { 
        type: 'Footer', 
        variant: 'J', 
        data: { 
          businessName: 'YOUR BUSINESS NAME', 
          tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
          phone: '+91 XXXXXXXXXX',
          email: 'contact@yourbusiness.com',
          address: '123 Luxury Avenue, Design District, City, State - 000000'
        } 
      }
    ],
    defaultPages: [
      {
        id: 'home',
        name: 'Home',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY', 
              announcement: 'COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING ON ORDERS ABOVE ₹5,000',
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "?pageId=about" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { 
            type: 'Hero', 
            variant: 'K', 
            data: { 
              heading: 'Royal Jewelry Collection', 
              tagline: 'HERITAGE & HANDCRAFTED LUXURY',
              description: 'Discover the majestic grandeur of handcrafted Polki, Kundan & 92.5 Sterling Silver jewellery designed for the modern royal bride.' 
            } 
          },
          { 
            type: 'Products', 
            variant: 'J', 
            data: { 
              heading: 'Stories of Eternal Romance', 
              tagline: 'HANDCRAFTED IN 92.5 STERLING SILVER',
              whatsapp_number: 'XXXXXXXXXX'
            } 
          },
          { 
            type: 'Gallery', 
            variant: 'E', 
            data: { 
              heading: 'The Bridal Lookbook',
              subheading: 'Real brides & bespoke styling inspirations captured across unforgettable celebrations.' 
            } 
          },
          { 
            type: 'Testimonials', 
            variant: 'E', 
            data: { 
              heading: 'Celebrity Spotted',
              subheading: 'Adorned by Bollywood icons on red carpets & royal nuptials worldwide.' 
            } 
          },
          { 
            type: 'Services', 
            variant: 'J', 
            data: { 
              heading: 'Shop by Category' 
            } 
          },
          { 
            type: 'About', 
            variant: 'F', 
            data: { 
              heading: 'Redefining Luxury', 
              tagline: 'CRAFTSMANSHIP & HERITAGE' 
            } 
          },
          { 
            type: 'Cta', 
            variant: 'E', 
            data: {} 
          },
          { 
            type: 'Products', 
            variant: 'K', 
            data: { 
              heading: 'Fresh Off The Workbench',
              tagline: 'NEW ARRIVALS & LIMITED DROPS',
              whatsapp_number: 'XXXXXXXXXX'
            } 
          },
          { 
            type: 'Footer', 
            variant: 'J', 
            data: { 
              businessName: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              phone: '+91 XXXXXXXXXX',
              email: 'contact@yourbusiness.com',
              address: '123 Luxury Avenue, Design District, City, State - 000000'
            } 
          }
        ]
      },
      {
        id: 'shop',
        name: 'Shop',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY', 
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "?pageId=about" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { 
            type: 'Products', 
            variant: 'J', 
            data: { 
              heading: 'All Bridal & Fine Jewellery', 
              tagline: 'ROYAL HEIRLOOM COLLECTION',
              whatsapp_number: 'XXXXXXXXXX'
            } 
          },
          { 
            type: 'Products', 
            variant: 'K', 
            data: { 
              heading: 'New Arrivals',
              tagline: 'FRESH WORKBENCH CREATIONS',
              whatsapp_number: 'XXXXXXXXXX'
            } 
          },
          { 
            type: 'Footer', 
            variant: 'J', 
            data: {
              businessName: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              phone: '+91 XXXXXXXXXX',
              email: 'contact@yourbusiness.com',
              address: '123 Luxury Avenue, Design District, City, State - 000000'
            } 
          }
        ]
      },
      {
        id: 'collections',
        name: 'Collections',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "?pageId=about" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { 
            type: 'Services', 
            variant: 'J', 
            data: { 
              heading: 'Bespoke Bridal Collections' 
            } 
          },
          { 
            type: 'Gallery', 
            variant: 'E', 
            data: { 
              heading: 'The Royal Wedding Odyssey' 
            } 
          },
          { 
            type: 'Cta', 
            variant: 'E', 
            data: {} 
          },
          { 
            type: 'Footer', 
            variant: 'J', 
            data: {
              businessName: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              phone: '+91 XXXXXXXXXX',
              email: 'contact@yourbusiness.com',
              address: '123 Luxury Avenue, Design District, City, State - 000000'
            } 
          }
        ]
      },
      {
        id: 'about',
        name: 'Our Story',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "?pageId=about" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { 
            type: 'About', 
            variant: 'F', 
            data: { 
              heading: 'Redefining Luxury & Heritage Artistry', 
              tagline: 'THE ROYAL ATELIER' 
            } 
          },
          { 
            type: 'Testimonials', 
            variant: 'E', 
            data: { 
              heading: 'Celebrities & Royal Brides',
              subheading: 'Worn by icons across award red carpets and palace nuptials.' 
            } 
          },
          { 
            type: 'Cta', 
            variant: 'E', 
            data: {} 
          },
          { 
            type: 'Footer', 
            variant: 'J', 
            data: {} 
          }
        ]
      },
      {
        id: 'contact',
        name: 'Contact & Appointments',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "?pageId=about" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { 
            type: 'Contact', 
            variant: 'D', 
            data: { 
              business_name: 'YOUR BUSINESS NAME',
              address: '123 Luxury Avenue, Design District, City, State - 000000',
              phone: '+91 XXXXXXXXXX',
              email: 'contact@yourbusiness.com'
            } 
          },
          { 
            type: 'Footer', 
            variant: 'J', 
            data: {} 
          }
        ]
      },
      {
        id: 'cart',
        name: 'Shopping Bag',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "#story" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Cart', variant: 'A', data: {} },
          { type: 'Footer', variant: 'J', data: {} }
        ]
      },
      {
        id: 'wishlist',
        name: 'My Wishlist',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "#story" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Wishlist', variant: 'A', data: {} },
          { type: 'Footer', variant: 'J', data: {} }
        ]
      },
      {
        id: 'product-detail',
        name: 'Product Details',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'B', 
            data: { 
              business_name: 'YOUR BUSINESS NAME', 
              tagline: 'FINE JEWELLERY & HANDCRAFTED LUXURY',
              links: [
                { name: "BRIDAL", href: "?pageId=home" },
                { name: "COLLECTIONS", href: "?pageId=collections" },
                { name: "CELEBRITY CLOSET", href: "#celebrity" },
                { name: "SHOP ALL", href: "?pageId=shop" },
                { name: "OUR STORY", href: "?pageId=about" },
                { name: "AS SEEN IN", href: "#press" },
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'ProductDetail', variant: 'A', data: {} },
          { type: 'Footer', variant: 'J', data: {} }
        ]
      }
    ]
  },
  {
    id: 'direct-catalog-store',
    name: 'Universal Product Catalog Store',
    category: 'universal-catalog',
    categoryName: 'Universal Catalog',
    description: 'A pure, high-conversion universal product storefront with circular category navigation, instant filters, and high-density product grids for any niche (Jewelry, Toys, Books, Fashion, Electronics & more).',
    tags: ['Universal Catalog', 'E-Commerce', 'Jewelry, Toys, Books', 'Direct Store'],
    theme_color: '#8B5CF6',
    thumbnail: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
    defaultSections: [
      {
        type: 'Navbar',
        variant: 'C',
        data: {
          business_name: 'YOUR BUSINESS NAME'
        }
      },
      {
        type: 'Products',
        variant: 'L',
        data: {
          whatsapp_number: 'XXXXXXXXXX'
        }
      },
      {
        type: 'Footer',
        variant: 'K',
        data: {
          businessName: 'YOUR BUSINESS NAME',
          tagline: 'PREMIUM QUALITY PRODUCTS & FAST DELIVERY',
          phone: '+91 XXXXXXXXXX',
          email: 'orders@yourbusiness.com',
          address: '123 Store Street, City, State - 000000'
        }
      }
    ],
    defaultPages: [
      {
        id: 'home',
        name: 'Home',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'Products',
            variant: 'L',
            data: {
              whatsapp_number: 'XXXXXXXXXX'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {
              businessName: 'YOUR BUSINESS NAME',
              tagline: 'PREMIUM QUALITY PRODUCTS & FAST DELIVERY',
              phone: '+91 XXXXXXXXXX',
              email: 'orders@yourbusiness.com',
              address: '123 Store Street, City, State - 000000'
            }
          }
        ]
      },
      {
        id: 'shop',
        name: 'Shop All',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'Products',
            variant: 'L',
            data: {
              whatsapp_number: 'XXXXXXXXXX'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'collections',
        name: 'Collections',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'Products',
            variant: 'L',
            data: {
              whatsapp_number: 'XXXXXXXXXX'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'about',
        name: 'Our Story',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'About',
            variant: 'F',
            data: {
              heading: 'Healing Crystals & Handcrafted Artistry',
              tagline: 'PURE ENERGY & EARTH HEIRLOOMS'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'contact',
        name: 'Contact Us',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'Contact',
            variant: 'D',
            data: {
              business_name: 'YOUR BUSINESS NAME',
              address: '123 Gemstone Street, City, State - 000000',
              phone: '+91 XXXXXXXXXX',
              email: 'orders@yourbusiness.com'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'cart',
        name: 'Shopping Bag',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'Cart',
            variant: 'A',
            data: {}
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'wishlist',
        name: 'My Wishlist',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'Wishlist',
            variant: 'A',
            data: {}
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'product-detail',
        name: 'Product Details',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'ProductDetail',
            variant: 'A',
            data: {}
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      }
    ]
  },
  {
    id: 'simple-catalog-store',
    name: 'Simple Catalog Store',
    category: 'universal-catalog',
    categoryName: 'Universal Catalog',
    description: 'A clean, minimal product storefront with pill-style category filters and a search bar. Perfect for any niche — Jewelry, Toys, Books, Fashion, Electronics & more. Simple, fast, and easy to customize.',
    tags: ['Universal Catalog', 'Simple', 'Minimal', 'Clean Design', 'All Niches'],
    theme_color: '#6366F1',
    thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    defaultSections: [
      {
        type: 'Navbar',
        variant: 'C',
        data: {
          business_name: 'YOUR BUSINESS NAME'
        }
      },
      {
        type: 'Products',
        variant: 'M',
        data: {
          heading: 'Our Products',
          tagline: 'FIND YOUR PERFECT ITEM',
          whatsapp_number: 'XXXXXXXXXX'
        }
      },
      {
        type: 'Footer',
        variant: 'K',
        data: {
          businessName: 'YOUR BUSINESS NAME',
          tagline: 'QUALITY PRODUCTS & FAST DELIVERY',
          phone: '+91 XXXXXXXXXX',
          email: 'orders@yourbusiness.com',
          address: '123 Store Street, City, State - 000000'
        }
      }
    ],
    defaultPages: [
      {
        id: 'home',
        name: 'Home',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: {
              business_name: 'YOUR BUSINESS NAME'
            }
          },
          {
            type: 'Products',
            variant: 'M',
            data: {
              heading: 'Our Products',
              tagline: 'FIND YOUR PERFECT ITEM',
              whatsapp_number: 'XXXXXXXXXX'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {
              businessName: 'YOUR BUSINESS NAME',
              tagline: 'QUALITY PRODUCTS & FAST DELIVERY',
              phone: '+91 XXXXXXXXXX',
              email: 'orders@yourbusiness.com',
              address: '123 Store Street, City, State - 000000'
            }
          }
        ]
      },
      {
        id: 'shop',
        name: 'Shop All',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: { business_name: 'YOUR BUSINESS NAME' }
          },
          {
            type: 'Products',
            variant: 'M',
            data: {
              heading: 'All Products',
              whatsapp_number: 'XXXXXXXXXX'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'about',
        name: 'About Us',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: { business_name: 'YOUR BUSINESS NAME' }
          },
          {
            type: 'About',
            variant: 'F',
            data: {
              heading: 'Our Story',
              tagline: 'QUALITY YOU CAN TRUST'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'contact',
        name: 'Contact Us',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: { business_name: 'YOUR BUSINESS NAME' }
          },
          {
            type: 'Contact',
            variant: 'D',
            data: {
              business_name: 'YOUR BUSINESS NAME',
              address: '123 Store Street, City, State - 000000',
              phone: '+91 XXXXXXXXXX',
              email: 'orders@yourbusiness.com'
            }
          },
          {
            type: 'Footer',
            variant: 'K',
            data: {}
          }
        ]
      },
      {
        id: 'cart',
        name: 'Shopping Bag',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: { business_name: 'YOUR BUSINESS NAME' }
          },
          { type: 'Cart', variant: 'A', data: {} },
          { type: 'Footer', variant: 'K', data: {} }
        ]
      },
      {
        id: 'wishlist',
        name: 'My Wishlist',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: { business_name: 'YOUR BUSINESS NAME' }
          },
          { type: 'Wishlist', variant: 'A', data: {} },
          { type: 'Footer', variant: 'K', data: {} }
        ]
      },
      {
        id: 'product-detail',
        name: 'Product Details',
        sections: [
          {
            type: 'Navbar',
            variant: 'C',
            data: { business_name: 'YOUR BUSINESS NAME' }
          },
          { type: 'ProductDetail', variant: 'A', data: {} },
          { type: 'Footer', variant: 'K', data: {} }
        ]
      }
    ]
  },
  {
    id: 'little-moments-baby-photography',
    name: 'Little Moments - Baby Photography',
    category: 'photography',
    categoryName: 'Photography Shoot Websites',
    description: 'A heartwarming, pastel-styled photography studio template with milestone packages, polaroid memories, cute mascot doodles, and parent reviews.',
    tags: ['Photography', 'Baby & Kids', 'Portfolio', 'Studio', 'Family'],
    theme_color: '#E06A7C',
    thumbnail: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80',
    defaultSections: [
      { 
        type: 'Navbar', 
        variant: 'A', 
        data: { 
          business_name: 'Little Moments', 
          tagline: 'BABY PHOTOGRAPHY', 
          announcement: '✨ NOW BOOKING 2024 MILESTONE & NEWBORN SESSIONS ✨', 
          links: [
            { name: "HOME", href: "?pageId=home" }, 
            { name: "PACKAGES", href: "?pageId=packages" }, 
            { name: "GALLERY", href: "?pageId=gallery" }, 
            { name: "ABOUT", href: "?pageId=about" }, 
            { name: "CONTACT", href: "?pageId=contact" }
          ] 
        } 
      },
      { 
        type: 'Hero', 
        variant: 'L', 
        data: { 
          business_name: 'Little Moments',
          tagline: 'BABY PHOTOGRAPHY',
          heading: 'Tiny Feet',
          headingAccent: 'Big Stories',
          subHeading: 'Captured with Love',
          description: "Because they grow up so fast — let's make these moments last forever.",
          hero_image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=85',
          button_text: 'Book a Session'
        } 
      },
      { 
        type: 'Services', 
        variant: 'K', 
        data: { 
          heading: 'Our Photoshoot Packages',
          subtitle: 'Beautiful memories for every little milestone'
        } 
      },
      { 
        type: 'About', 
        variant: 'G', 
        data: { 
          heading: 'More Than Just Photos, We Capture',
          headingAccent: 'Feelings',
          description: 'At Little Moments, we specialize in creating heartfelt, artistic, and timeless photographs of your little ones. Our goal is to turn everyday moments into extraordinary memories.',
          buttonText: 'Know Our Story'
        } 
      },
      { 
        type: 'Gallery', 
        variant: 'F', 
        data: { 
          heading: 'Featured Gallery',
          subtitle: 'A glimpse into our world of little smiles',
          buttonText: 'View Full Gallery'
        } 
      },
      { 
        type: 'Testimonials', 
        variant: 'F', 
        data: { 
          heading: 'What Parents Say',
          subtitle: 'Real stories. Real smiles.'
        } 
      },
      { 
        type: 'Cta', 
        variant: 'F', 
        data: { 
          heading: "Let's Create Beautiful Memories Together!",
          subtitle: 'Book your baby photoshoot today and freeze these precious moments forever.',
          buttonText: 'Book a Session'
        } 
      },
      { 
        type: 'Footer', 
        variant: 'L', 
        data: {
          business_name: 'Little Moments',
          tagline: 'Tiny moments. Timeless memories.'
        } 
      }
    ],
    defaultPages: [
      {
        id: 'home',
        name: 'Home',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Little Moments', 
              tagline: 'BABY PHOTOGRAPHY', 
              announcement: '✨ NOW BOOKING 2024 MILESTONE & NEWBORN SESSIONS ✨', 
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "PACKAGES", href: "?pageId=packages" }, 
                { name: "GALLERY", href: "?pageId=gallery" }, 
                { name: "ABOUT", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ] 
            } 
          },
          { 
            type: 'Hero', 
            variant: 'L', 
            data: { 
              business_name: 'Little Moments',
              tagline: 'BABY PHOTOGRAPHY',
              heading: 'Tiny Feet',
              headingAccent: 'Big Stories',
              subHeading: 'Captured with Love',
              description: "Because they grow up so fast — let's make these moments last forever.",
              hero_image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=85',
              button_text: 'Book a Session'
            } 
          },
          { 
            type: 'Services', 
            variant: 'K', 
            data: { 
              heading: 'Our Photoshoot Packages',
              subtitle: 'Beautiful memories for every little milestone'
            } 
          },
          { 
            type: 'About', 
            variant: 'G', 
            data: { 
              heading: 'More Than Just Photos, We Capture',
              headingAccent: 'Feelings',
              description: 'At Little Moments, we specialize in creating heartfelt, artistic, and timeless photographs of your little ones. Our goal is to turn everyday moments into extraordinary memories.',
              buttonText: 'Know Our Story'
            } 
          },
          { 
            type: 'Gallery', 
            variant: 'F', 
            data: { 
              heading: 'Featured Gallery',
              subtitle: 'A glimpse into our world of little smiles',
              buttonText: 'View Full Gallery'
            } 
          },
          { 
            type: 'Testimonials', 
            variant: 'F', 
            data: { 
              heading: 'What Parents Say',
              subtitle: 'Real stories. Real smiles.'
            } 
          },
          { 
            type: 'Cta', 
            variant: 'F', 
            data: { 
              heading: "Let's Create Beautiful Memories Together!",
              subtitle: 'Book your baby photoshoot today and freeze these precious moments forever.',
              buttonText: 'Book a Session'
            } 
          },
          { 
            type: 'Footer', 
            variant: 'L', 
            data: {
              business_name: 'Little Moments',
              tagline: 'Tiny moments. Timeless memories.'
            } 
          }
        ]
      },
      {
        id: 'packages',
        name: 'Packages',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Little Moments', 
              tagline: 'BABY PHOTOGRAPHY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "PACKAGES", href: "?pageId=packages" }, 
                { name: "GALLERY", href: "?pageId=gallery" }, 
                { name: "ABOUT", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Services', variant: 'K', data: { heading: 'Our Photoshoot Packages', subtitle: 'Beautiful memories for every little milestone' } },
          { type: 'Cta', variant: 'F', data: { heading: "Let's Create Beautiful Memories Together!", subtitle: 'Book your baby photoshoot today and freeze these precious moments forever.', buttonText: 'Book a Session' } },
          { type: 'Footer', variant: 'L', data: {} }
        ]
      },
      {
        id: 'gallery',
        name: 'Gallery',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Little Moments', 
              tagline: 'BABY PHOTOGRAPHY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "PACKAGES", href: "?pageId=packages" }, 
                { name: "GALLERY", href: "?pageId=gallery" }, 
                { name: "ABOUT", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Gallery', variant: 'F', data: { heading: 'Featured Gallery', subtitle: 'A glimpse into our world of little smiles', buttonText: 'View Full Gallery' } },
          { type: 'Cta', variant: 'F', data: {} },
          { type: 'Footer', variant: 'L', data: {} }
        ]
      },
      {
        id: 'about',
        name: 'About Us',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Little Moments', 
              tagline: 'BABY PHOTOGRAPHY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "PACKAGES", href: "?pageId=packages" }, 
                { name: "GALLERY", href: "?pageId=gallery" }, 
                { name: "ABOUT", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'About', variant: 'G', data: {} },
          { type: 'Testimonials', variant: 'F', data: {} },
          { type: 'Footer', variant: 'L', data: {} }
        ]
      },
      {
        id: 'contact',
        name: 'Contact',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Little Moments', 
              tagline: 'BABY PHOTOGRAPHY',
              links: [
                { name: "HOME", href: "?pageId=home" }, 
                { name: "PACKAGES", href: "?pageId=packages" }, 
                { name: "GALLERY", href: "?pageId=gallery" }, 
                { name: "ABOUT", href: "?pageId=about" }, 
                { name: "CONTACT", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Contact', variant: 'D', data: { business_name: 'Little Moments' } },
          { type: 'Footer', variant: 'L', data: {} }
        ]
      }
    ]
  },
  {
    id: 'moments-photography-studio',
    name: 'Moments Photography Studio',
    category: 'photography',
    categoryName: 'Photography Shoot Websites',
    description: 'A warm terracotta luxury editorial photography studio template for maternity, newborns, weddings, pre-weddings, and family milestones.',
    tags: ['Photography', 'Maternity', 'Baby Shoot', 'Wedding', 'Pre Wedding', 'Family Shoot'],
    theme_color: '#A86F5B',
    thumbnail: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=800&q=80',
    defaultSections: [
      { 
        type: 'Navbar', 
        variant: 'A', 
        data: { 
          business_name: 'Moments', 
          tagline: 'PHOTOGRAPHY', 
          announcement: '✨ NOW BOOKING 2024–2025 SESSIONS • MATERNITY, NEWBORNS & WEDDINGS ✨', 
          links: [
            { name: "Home", href: "?pageId=home" }, 
            { name: "About", href: "?pageId=about" }, 
            { name: "Services", href: "?pageId=services" }, 
            { name: "Portfolio", href: "?pageId=portfolio" }, 
            { name: "Testimonials", href: "?pageId=testimonials" }, 
            { name: "Contact", href: "?pageId=contact" }
          ] 
        } 
      },
      { 
        type: 'Hero', 
        variant: 'M', 
        data: { 
          business_name: 'Moments Photography',
          tagline: "CAPTURING LIFE'S MOST BEAUTIFUL CHAPTERS",
          heading: 'Little Moments',
          headingAccent: 'Big Memories',
          description: 'Professional photography for maternity, newborns, babies, families, pre-weddings and more.',
          hero_image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=85',
          button_text: 'Book a Session',
          secondary_button_text: 'View Our Work',
          stats: [
            { value: '500+', label: 'Happy Clients' },
            { value: '5+', label: 'Years Experience' },
            { value: '1000+', label: 'Moments Captured' }
          ]
        } 
      },
      { 
        type: 'Services', 
        variant: 'L', 
        data: { 
          tagline: 'OUR SERVICES',
          heading: 'Every Story Deserves to be Captured',
          subtitle: 'From the first heartbeat to a lifetime of togetherness — we turn your special moments into timeless memories.'
        } 
      },
      { 
        type: 'About', 
        variant: 'H', 
        data: { 
          tagline: 'ABOUT US',
          heading: 'More Than Photos, It’s Your Story',
          description: 'We are a passionate team of photographers dedicated to capturing real emotions, genuine smiles and unforgettable moments. Our goal is to create timeless images that you and your loved ones will cherish forever.',
          buttonText: 'Know Our Story'
        } 
      },
      { 
        type: 'Gallery', 
        variant: 'G', 
        data: { 
          tagline: 'OUR WORK',
          heading: 'Moments We’ve Captured',
          subtitle: 'A glimpse into the beautiful stories we’ve had the honor to be a part of.',
          ctaText: 'View Full Portfolio'
        } 
      },
      { 
        type: 'Testimonials', 
        variant: 'G', 
        data: { 
          tagline: 'KIND WORDS',
          heading: 'From Our Happy Clients'
        } 
      },
      { 
        type: 'Cta', 
        variant: 'G', 
        data: { 
          heading: 'Let’s Capture Your Special Moments',
          subtitle: 'Book your session today and turn your moments into memories that last a lifetime.',
          buttonText: 'Book a Session'
        } 
      },
      { 
        type: 'Footer', 
        variant: 'M', 
        data: {
          business_name: 'Moments',
          tagline: 'PHOTOGRAPHY'
        } 
      }
    ],
    defaultPages: [
      {
        id: 'home',
        name: 'Home',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Moments', 
              tagline: 'PHOTOGRAPHY', 
              announcement: '✨ NOW BOOKING 2024–2025 SESSIONS • MATERNITY, NEWBORNS & WEDDINGS ✨', 
              links: [
                { name: "Home", href: "?pageId=home" }, 
                { name: "About", href: "?pageId=about" }, 
                { name: "Services", href: "?pageId=services" }, 
                { name: "Portfolio", href: "?pageId=portfolio" }, 
                { name: "Testimonials", href: "?pageId=testimonials" }, 
                { name: "Contact", href: "?pageId=contact" }
              ] 
            } 
          },
          { 
            type: 'Hero', 
            variant: 'M', 
            data: { 
              business_name: 'Moments Photography',
              tagline: "CAPTURING LIFE'S MOST BEAUTIFUL CHAPTERS",
              heading: 'Little Moments',
              headingAccent: 'Big Memories',
              description: 'Professional photography for maternity, newborns, babies, families, pre-weddings and more.',
              hero_image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=85',
              button_text: 'Book a Session',
              secondary_button_text: 'View Our Work'
            } 
          },
          { 
            type: 'Services', 
            variant: 'L', 
            data: { 
              tagline: 'OUR SERVICES',
              heading: 'Every Story Deserves to be Captured',
              subtitle: 'From the first heartbeat to a lifetime of togetherness — we turn your special moments into timeless memories.'
            } 
          },
          { 
            type: 'About', 
            variant: 'H', 
            data: { 
              tagline: 'ABOUT US',
              heading: 'More Than Photos, It’s Your Story',
              description: 'We are a passionate team of photographers dedicated to capturing real emotions, genuine smiles and unforgettable moments. Our goal is to create timeless images that you and your loved ones will cherish forever.',
              buttonText: 'Know Our Story'
            } 
          },
          { 
            type: 'Gallery', 
            variant: 'G', 
            data: { 
              tagline: 'OUR WORK',
              heading: 'Moments We’ve Captured',
              subtitle: 'A glimpse into the beautiful stories we’ve had the honor to be a part of.',
              ctaText: 'View Full Portfolio'
            } 
          },
          { 
            type: 'Testimonials', 
            variant: 'G', 
            data: { 
              tagline: 'KIND WORDS',
              heading: 'From Our Happy Clients'
            } 
          },
          { 
            type: 'Cta', 
            variant: 'G', 
            data: { 
              heading: 'Let’s Capture Your Special Moments',
              subtitle: 'Book your session today and turn your moments into memories that last a lifetime.',
              buttonText: 'Book a Session'
            } 
          },
          { 
            type: 'Footer', 
            variant: 'M', 
            data: {
              business_name: 'Moments',
              tagline: 'PHOTOGRAPHY'
            } 
          }
        ]
      },
      {
        id: 'services',
        name: 'Services',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Moments', 
              tagline: 'PHOTOGRAPHY',
              links: [
                { name: "Home", href: "?pageId=home" }, 
                { name: "About", href: "?pageId=about" }, 
                { name: "Services", href: "?pageId=services" }, 
                { name: "Portfolio", href: "?pageId=portfolio" }, 
                { name: "Testimonials", href: "?pageId=testimonials" }, 
                { name: "Contact", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Services', variant: 'L', data: { tagline: 'OUR SERVICES', heading: 'Every Story Deserves to be Captured', subtitle: 'From the first heartbeat to a lifetime of togetherness — we turn your special moments into timeless memories.' } },
          { type: 'Cta', variant: 'G', data: {} },
          { type: 'Footer', variant: 'M', data: {} }
        ]
      },
      {
        id: 'portfolio',
        name: 'Portfolio',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Moments', 
              tagline: 'PHOTOGRAPHY',
              links: [
                { name: "Home", href: "?pageId=home" }, 
                { name: "About", href: "?pageId=about" }, 
                { name: "Services", href: "?pageId=services" }, 
                { name: "Portfolio", href: "?pageId=portfolio" }, 
                { name: "Testimonials", href: "?pageId=testimonials" }, 
                { name: "Contact", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Gallery', variant: 'G', data: { tagline: 'OUR WORK', heading: 'Moments We’ve Captured', subtitle: 'A glimpse into the beautiful stories we’ve had the honor to be a part of.' } },
          { type: 'Testimonials', variant: 'G', data: {} },
          { type: 'Cta', variant: 'G', data: {} },
          { type: 'Footer', variant: 'M', data: {} }
        ]
      },
      {
        id: 'about',
        name: 'About',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Moments', 
              tagline: 'PHOTOGRAPHY',
              links: [
                { name: "Home", href: "?pageId=home" }, 
                { name: "About", href: "?pageId=about" }, 
                { name: "Services", href: "?pageId=services" }, 
                { name: "Portfolio", href: "?pageId=portfolio" }, 
                { name: "Testimonials", href: "?pageId=testimonials" }, 
                { name: "Contact", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'About', variant: 'H', data: {} },
          { type: 'Testimonials', variant: 'G', data: {} },
          { type: 'Footer', variant: 'M', data: {} }
        ]
      },
      {
        id: 'testimonials',
        name: 'Testimonials',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Moments', 
              tagline: 'PHOTOGRAPHY',
              links: [
                { name: "Home", href: "?pageId=home" }, 
                { name: "About", href: "?pageId=about" }, 
                { name: "Services", href: "?pageId=services" }, 
                { name: "Portfolio", href: "?pageId=portfolio" }, 
                { name: "Testimonials", href: "?pageId=testimonials" }, 
                { name: "Contact", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Testimonials', variant: 'G', data: {} },
          { type: 'Cta', variant: 'G', data: {} },
          { type: 'Footer', variant: 'M', data: {} }
        ]
      },
      {
        id: 'contact',
        name: 'Contact',
        sections: [
          { 
            type: 'Navbar', 
            variant: 'A', 
            data: { 
              business_name: 'Moments', 
              tagline: 'PHOTOGRAPHY',
              links: [
                { name: "Home", href: "?pageId=home" }, 
                { name: "About", href: "?pageId=about" }, 
                { name: "Services", href: "?pageId=services" }, 
                { name: "Portfolio", href: "?pageId=portfolio" }, 
                { name: "Testimonials", href: "?pageId=testimonials" }, 
                { name: "Contact", href: "?pageId=contact" }
              ]
            } 
          },
          { type: 'Contact', variant: 'D', data: { business_name: 'Moments Photography' } },
          { type: 'Footer', variant: 'M', data: {} }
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
