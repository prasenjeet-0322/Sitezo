export const templateCategories = [
  {
    id: 'photography',
    name: 'Photography Shoot Websites',
    shortName: 'Photography & Studios',
    icon: '📸',
    tagline: 'Baby Shoots, Newborn, Maternity & Studios',
    description: 'Heartwarming milestone packages, polaroid galleries, booking forms & parent testimonials.',
    badge: '1 Template',
    themeColor: '#E06A7C',
    accentGradient: 'from-[#FF758C] to-[#FF7EB3]',
    bgGradient: 'from-pink-500/15 via-rose-500/10 to-amber-500/10',
    borderColor: 'border-pink-200/80',
    thumbnail: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80',
    sampleTags: ['Baby Shoot', 'Milestones', 'Polaroids', 'Studio']
  },
  {
    id: 'jewellery',
    name: 'Jewellery & Luxury Websites',
    shortName: 'Jewellery & Luxury',
    icon: '💎',
    tagline: 'Bridal Heritage, Fine Gold & Modern Diamonds',
    description: 'High-converting luxury editorial layouts, polki jewellery lookbooks & elegant typography.',
    badge: '2 Templates',
    themeColor: '#B58455',
    accentGradient: 'from-[#D4AF37] to-[#B58455]',
    bgGradient: 'from-amber-500/15 via-yellow-500/10 to-stone-500/10',
    borderColor: 'border-amber-200/80',
    thumbnail: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    sampleTags: ['Bridal', 'Diamonds', 'Serif Editorial', 'Lookbook']
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Storefronts',
    shortName: 'E-Commerce & Catalogs',
    icon: '🛍️',
    tagline: 'Direct Instagram Stores, Catalogs & WhatsApp Carts',
    description: 'High-density product feeds, circular category stories, instant WhatsApp orders & shopping carts.',
    badge: '1 Template',
    themeColor: '#8B5CF6',
    accentGradient: 'from-[#8B5CF6] to-[#6366F1]',
    bgGradient: 'from-indigo-500/15 via-purple-500/10 to-sky-500/10',
    borderColor: 'border-indigo-200/80',
    thumbnail: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
    sampleTags: ['Direct Store', 'WhatsApp Buy', 'Category Stories', 'Fast Cart']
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
    name: 'Direct Product Catalog Store',
    category: 'ecommerce',
    categoryName: 'E-Commerce & Storefronts',
    description: 'A pure, high-conversion product-first storefront with circular category navigation, instant filters, and high-density product grids without hero or about distractions.',
    tags: ['E-Commerce', 'Catalog', 'Jewelry', 'Crystals', 'Direct Store'],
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
          tagline: 'HANDCRAFTED CRYSTALS & FINE GEMSTONES',
          phone: '+91 XXXXXXXXXX',
          email: 'orders@yourbusiness.com',
          address: '123 Gemstone Street, City, State - 000000'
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
              tagline: 'HANDCRAFTED CRYSTALS & FINE GEMSTONES',
              phone: '+91 XXXXXXXXXX',
              email: 'orders@yourbusiness.com',
              address: '123 Gemstone Street, City, State - 000000'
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
