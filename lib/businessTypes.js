export const businessTypes = [
  {
    id: 'photography',
    name: 'Photography Studio',
    icon: 'Camera',
    description: 'Perfect for showcasing portfolios and booking shoots.',
    themeColor: '#0f172a', // Obsidian
    recommendedPages: ['home', 'gallery', 'about', 'contact'],
    defaults: {
      hero: { variant: 'A', data: { business_name: 'Studio Lens', tagline: 'Capturing life\'s beautiful moments, one frame at a time.' } },
      about: { variant: 'B', data: { about_text: 'We are a boutique photography studio specializing in weddings, portraits, and editorial shoots. With over a decade of experience, our mission is to tell your unique story through cinematic and timeless imagery.' } },
      services: { variant: 'A', data: { services: [{ name: 'Wedding Photography', description: 'Full day coverage with second shooter', price: '$2,500' }, { name: 'Portrait Session', description: '2 hour outdoor or studio session', price: '$350' }] } },
      gallery: { variant: 'C', data: { images: ['https://images.unsplash.com/photo-1511899781951-140f7b031db2?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80'] } },
      testimonials: { variant: 'A', data: { testimonials: [{ name: 'Sarah & John', quote: 'The photos exceeded all our expectations! They perfectly captured the joy of our wedding day.' }] } },
      contact: { variant: 'A', data: { contact_phone: '+1 (555) 123-4567', contact_email: 'hello@studiolens.com' } },
      cta: { variant: 'A', data: { text: 'Ready to book your session?', button_text: 'Get in Touch', link: '/contact' } }
    }
  },
  {
    id: 'salon',
    name: 'Salon / Parlour',
    icon: 'Scissors',
    description: 'Showcase your services and let clients book appointments.',
    themeColor: '#e11d48', // Rose
    recommendedPages: ['home', 'services', 'gallery', 'contact'],
    defaults: {
      hero: { variant: 'B', data: { business_name: 'Glow Salon', tagline: 'Elevate your style with our premium beauty services.' } },
      about: { variant: 'A', data: { about_text: 'Glow Salon was founded on the belief that everyone deserves to look and feel their absolute best. Our team of expert stylists and estheticians are passionate about providing personalized care in a relaxing environment.' } },
      services: { variant: 'B', data: { services: [{ name: 'Women\'s Haircut', description: 'Wash, cut, and signature blowout', price: '$65' }, { name: 'Balayage Color', description: 'Hand-painted highlights and toner', price: '$185' }, { name: 'Bridal Makeup', description: 'Full face with premium lashes', price: '$120' }] } },
      gallery: { variant: 'A', data: { images: ['https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80'] } },
      testimonials: { variant: 'B', data: { testimonials: [{ name: 'Emily R.', quote: 'I always leave feeling like a million bucks. The stylists really listen to what you want!' }] } },
      contact: { variant: 'B', data: { contact_phone: '+1 (555) 987-6543', contact_email: 'bookings@glowsalon.com' } },
      cta: { variant: 'B', data: { text: 'Time for a fresh look?', button_text: 'Book Now', link: '/contact' } }
    }
  },
  {
    id: 'restaurant',
    name: 'Restaurant / Cafe',
    icon: 'Utensils',
    description: 'Display your menu, location, and ambiance.',
    themeColor: '#d97706', // Amber
    recommendedPages: ['home', 'services', 'about', 'contact'],
    defaults: {
      hero: { variant: 'C', data: { business_name: 'The Rustic Fork', tagline: 'Farm-to-table dining in a cozy, intimate setting.' } },
      about: { variant: 'C', data: { about_text: 'Founded in 2018, The Rustic Fork celebrates local farmers and seasonal ingredients. Our chefs craft dishes that are both comforting and innovative, bringing the best of the region straight to your plate.' } },
      services: { variant: 'C', data: { services: [{ name: 'Truffle Mushroom Risotto', description: 'Arborio rice, wild mushrooms, parmesan', price: '$24' }, { name: 'Wood-Fired Ribeye', description: '12oz steak with roasted vegetables', price: '$42' }, { name: 'Artisan Charcuterie', description: 'Local meats, cheeses, and house preserves', price: '$18' }] } },
      gallery: { variant: 'B', data: { images: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80'] } },
      testimonials: { variant: 'C', data: { testimonials: [{ name: 'Michael T.', quote: 'Easily the best dining experience in town. The atmosphere is incredible and the food is out of this world.' }] } },
      contact: { variant: 'C', data: { contact_phone: '+1 (555) 234-5678', contact_email: 'reservations@rusticfork.com' } },
      cta: { variant: 'C', data: { text: 'Join us for dinner.', button_text: 'Reserve a Table', link: '/contact' } }
    }
  },
  {
    id: 'consultant',
    name: 'Consultant / Freelancer',
    icon: 'Briefcase',
    description: 'Highlight your expertise and client testimonials.',
    themeColor: '#2563eb', // Ocean Blue
    recommendedPages: ['home', 'services', 'testimonials', 'contact'],
    defaults: {
      hero: { variant: 'A', data: { business_name: 'Alex Morgan Consulting', tagline: 'Strategic solutions for growing businesses.' } },
      about: { variant: 'A', data: { about_text: 'I am a strategic consultant with a focus on digital transformation and operational efficiency. I help businesses scale sustainably by identifying bottlenecks and implementing tech-forward solutions.' } },
      services: { variant: 'A', data: { services: [{ name: 'Strategy Session', description: '1-hour intensive business audit', price: '$200' }, { name: 'Process Optimization', description: 'Complete workflow overhaul', price: 'Custom' }] } },
      gallery: { variant: 'A', data: { images: ['https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80'] } },
      testimonials: { variant: 'A', data: { testimonials: [{ name: 'TechFlow Inc.', quote: 'Alex completely transformed how our team operates. We\'ve increased efficiency by 40% in just three months.' }] } },
      contact: { variant: 'A', data: { contact_phone: '+1 (555) 345-6789', contact_email: 'alex@amconsulting.com' } },
      cta: { variant: 'A', data: { text: 'Ready to scale your business?', button_text: 'Book a Consultation', link: '/contact' } }
    }
  },
  {
    id: 'other',
    name: 'Other Business',
    icon: 'Store',
    description: 'Start with a clean slate and build your custom site.',
    themeColor: '#3b82f6', // Blue
    recommendedPages: ['home', 'about', 'services', 'contact'],
    defaults: {
      hero: { variant: 'A', data: { business_name: 'My Awesome Business', tagline: 'We provide top-notch services and products.' } },
      about: { variant: 'A', data: { about_text: 'Tell your customers about who you are, what you do, and why you do it.' } },
      services: { variant: 'A', data: { services: [{ name: 'Service 1', description: 'Describe your first service', price: '$100' }] } },
      gallery: { variant: 'A', data: { images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'] } },
      testimonials: { variant: 'A', data: { testimonials: [{ name: 'Happy Client', quote: 'This is a fantastic company!' }] } },
      contact: { variant: 'A', data: { contact_phone: '123-456-7890', contact_email: 'hello@example.com' } },
      cta: { variant: 'A', data: { text: 'Ready to work together?', button_text: 'Contact Us', link: '/contact' } }
    }
  }
];

export const getPlaceholderData = (businessTypeId, sectionType) => {
  const typeConfig = businessTypes.find(b => b.id === businessTypeId) || businessTypes.find(b => b.id === 'other');
  
  if (typeConfig.defaults[sectionType]) {
    return {
      variant: typeConfig.defaults[sectionType].variant,
      data: { ...typeConfig.defaults[sectionType].data, _isPlaceholder: true }
    };
  }

  // Fallback for sections not explicitly defined in the business type (like 'products')
  if (sectionType === 'products') {
    return {
      variant: 'A',
      data: {
        products: [
          { name: 'Signature Item', price: '$49.99', description: 'Our most popular product.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80' },
          { name: 'Premium Item', price: '$89.99', description: 'High quality materials.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Basic Item', price: '$29.99', description: 'Affordable and reliable.', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80' }
        ],
        _isPlaceholder: true
      }
    };
  }
  
  return {
    variant: 'A',
    data: { _isPlaceholder: true }
  };
};
