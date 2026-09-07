import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { description, businessType, pages } = await req.json();

    if (!description) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const prompt = `
You are an expert web design assistant and professional copywriter. Your job is to:
1. Select the best website section variants and color theme.
2. Recommend which pages to include based on the user's needs.
3. Write highly tailored, custom content (business name, taglines, services, testimonials, products) that perfectly matches the user's business description.

Business Description: "${description}"

Based on the description, recommend EXACTLY which pages to create and which sections should go on each page.
You MUST only use the following section types: 'hero', 'about', 'services', 'gallery', 'testimonials', 'contact', 'products'.

    Available variants for 'hero':
    - Variant A: Modern split layout with image
    - Variant B: Centered bold statement
    - Variant C: Minimalist clean typography
    - Variant D: Neobrutalist bold colors
    - Variant E: Playful, retro, solid borders
    - Variant F: Dark, Neon, Gaming Hub
    - Variant G: Luxury, High-end E-commerce, Split Layout with Trust Strip (Use for jewelry, luxury goods, premium brands)
    - Variant H: Glassmorphism SaaS/Startup, Split Layout with floating stats/reviews (Use for SaaS, Agencies, B2B, Tech Startups)
    - Variant I: Concentric Orbit, Centered with floating tech icons (Use for integrations, tech partners, platforms, modern apps)
    - Variant J: Indian Royal Heritage & Polki Grandeur (Warm gold / emerald luxury)
    - Variant K: Modern Jewelry Spotlight Hero with interactive video/image banner
    - Variant L: Warm Pastel Baby & Kids Photography (Cloud & sun doodles, "Tiny Feet, Big Stories", milestone badges, polaroid frame, heart badges. Use for baby photography, infant studio, kids, parenting, daycare).
    - Variant M: Warm Terracotta Editorial Lifetime Photography (High-end serif headlines, "Capturing Life's Most Beautiful Chapters", delicate hand-drawn heart ♡, dual CTAs "Book a Session" + "View Our Work", 3-metric stats strip [500+ Happy Clients, 5+ Years, 1000+ Moments], baby with bear hat + floating "These Moments Matter ♡" card. Use for warm terracotta luxury editorial photography studios, maternity, weddings, newborns, family lifetime stories).

    Available variants for 'about':
    - Variant A: Split image & story
    - Variant B: Grid with stats & mission
    - Variant C: Minimalist quote & description
    - Variant D: Team focus with cards
    - Variant E: Neobrutalist asymmetric blocks
    - Variant F: Heritage Craftsmanship Story
    - Variant G: Baby Photography Polaroids & Cute Giraffe Mascot (Tilted polaroid photo stack with handwritten notes "Cute • Candid • Constantly Growing", baby-safe prop highlights, and cartoon giraffe mascot. Use for baby photography, family studios, daycare, kids brands).
    - Variant H: Photographer Portrait with Pinned Passion Sticker & 4 Feature Pillars (Photographer shooting with camera, pinned "Passion Behind Every Click ♡" sticker, serif "More Than Photos, It’s Your Story", 4 rounded circular icon badges: Professional Equipment, Personalized Experience, Creative Approach, A Team That Cares. Use for high-end photography studios, creative portfolios).

    Available variants for 'services':
    - Variant A: Modern grid with icons
    - Variant B: Detailed cards with dark accents
    - Variant C: Minimalist list style
    - Variant D: Neobrutalist bold grid
    - Variant E: Playful rounded cards
    - Variant F: Luxury 50/50 Promo Banners (Use for premium, jewelry, sales highlights)
    - Variant G: Layered Step Cards (Use for Process, How It Works, Steps with vibrant gradients)
    - Variant H: Soft Wave Cards (Use for modern tech/startup services with interactive hover)
    - Variant I: High-End Service Pillars
    - Variant J: Heritage Craftsmanship Pillars
    - Variant K: Baby Milestone Photoshoot Packages (4 Pastel Milestone Cards: Newborn Shoot 0-3M, Baby Shoot 4-12M, Birthday Shoot 1st/2nd/3rd, Theme Shoots + 4 top baby safety badges. Use for baby photography studios).
    - Variant L: 5-Arch Lifetime Storytelling Services (5 tall rounded arch cards: Baby Photoshoot, Maternity, Pre Wedding, Wedding, Family Shoot with circular category icons and arrow buttons, warm sand backdrop. Use for full-service photography studios).

    Available variants for 'gallery':
    - Variant A: Standard grid
    - Variant B: Masonry style
    - Variant C: Filterable portfolio
    - Variant D: Luxury Category Visual Cards
    - Variant E: Interactive Slider Gallery
    - Variant F: Baby & Milestone Smile Gallery (Category filter tabs: Newborn, Babies, Birthdays, Theme Shoots + 10 photo grid with zoom and love tags. Use for baby photography, kids modeling, studios).
    - Variant G: 6-Column Moments We’ve Captured Portfolio (Top-right "View Full Portfolio →" action, 6 curved arch-top photos: Newborn, Maternity, Sunset Couple, Royal Wedding, Smiling Toddler, Golden-hour Family. Use for luxury editorial photo galleries).

    Available variants for 'products':
    - Variant A: Classic e-commerce grid
    - Variant B: Large image masonry
    - Variant C: Carousel style focus
    - Variant D: Neobrutalist bold borders
    - Variant E: Playful solid shadows
    - Variant F: Premium Luxury Grid (Wishlist hearts, specific square cart button, use for high-end retail/jewelry)
    - Variant G: App-Style E-Commerce Cards (Extremely rounded, mobile-first pill buttons)
    - Variant H: Streetwear Two-Tone Split Cards (Bold dark/light split, massive price, use for fashion/shoes)
    - Variant I: Luxury Serif Favorites Picks (Jewelry / Luxury store)
    - Variant J: Indian Royal Heritage Romance Grid (Polki & 92.5 Silver)
    - Variant K: Fresh Off The Workbench New Arrivals Grid
    - Variant L: Direct Storefront & Product Catalog (Circular category stories bar, filters, high-density grid. Perfect when user wants NO hero and NO about sections, just pure products with categories!)

    Available variants for 'testimonials':
    - Variant A: Simple cards with quotes
    - Variant B: Dark bold quote blocks
    - Variant C: Minimalist centered quotes
    - Variant D: App-Style Profile Stat Cards (Includes rating, earned, rate stats. Use for freelancers, team members, experts)
    - Variant E: Celebrity Spotted in Turquoise Banner (Use for fashion/jewelry/luxury)
    - Variant F: Heartfelt Parent & Family Reviews (3-Card pastel layout, large pink quotation marks, 5 golden stars, parent avatars, navigation arrows. Use for baby photography, family studios, child care).
    - Variant G: Warm Editorial Client Review + Dual Overlapping Polaroids (Left: 5 golden stars, client avatar, quote, arrow slider controls; Right: 2 tilted overlapping polaroid photos with pinned script note "Real Families • Real Stories • Real Happiness ♡". Use for editorial studio testimonials).

    Available variants for 'cta':
    - Variant A: Standard centered CTA banner
    - Variant B: Dark high-contrast CTA
    - Variant C: Minimalist card
    - Variant D: Luxury Gifting Gold Banner
    - Variant E: High-Impact Glassmorphism Banner
    - Variant F: Pastel Elephant Mascot Wavy Banner (Wavy gradient backdrop, cartoon baby elephant vector with floating heart, "Let's Create Beautiful Memories Together!", coral CTA button).
    - Variant G: Warm Espresso Lifetime CTA Banner (Dark mocha-espresso #2D2320 banner with baby hand holding background, high-contrast white pill "Book a Session →" CTA).

    Available variants for 'footer':
    - Variant A: Standard 3-column dark layout
    - Variant D: Luxury Minimal Editorial layout
    - Variant E: Modern Dark Bento layout
    - Variant F: Editorial Minimalist (Symmetrical, black and white, great for blogs/luxury)
    - Variant G: Corporate Trust (Heavy 5-column grid with a massive background watermark text, perfect for SaaS/FinTech/Enterprise)
    - Variant H: Creative Agency (Highly rounded top corners, built-in top CTA bar, perfect for portfolios and agencies)
    - Variant I: Luxury Serif Jewelry Footer
    - Variant J: Royal Teal Concierge & VIP Newsletter Footer
    - Variant K: Minimal Clean E-Commerce Catalog Footer
    - Variant L: Baby Photography Studio Footer (Camera badge logo "Little Moments", "Tiny moments. Timeless memories.", social icons, quick links, services, contact info, "Made with ❤️ for little hearts").
    - Variant M: Moments Photography Studio Footer (Centered Moments ♡ Photography logo, clean row of nav links, social media icons, "Made with ♥ for your special moments" signature).

    Available variants for 'productDetail':
    - Variant A: Masterpiece Product Showcase (Zoom gallery, metal finish & size selector, instant WhatsApp buy, trust pillars, craftsmanship specs accordion, related products)

    CRITICAL INDUSTRY GUIDELINE FOR EDITORIAL & LIFETIME STORY PHOTOGRAPHY:
    If the business is Moments Photography, Warm Terracotta Photography Studio, Maternity & Wedding, Lifetime Stories, Newborn & Family, or Editorial Shoot:
    - Set recommendedThemeColor to "#A86F5B" (Warm Terracotta Taupe) or "#8C5642".
    - Recommend Hero: "M", Services: "L", About: "H", Gallery: "G", Testimonials: "G", Cta: "G", Footer: "M".
    - Provide custom copy for maternity, baby photoshoot, pre-wedding, wedding, and family sessions.

    CRITICAL INDUSTRY GUIDELINE FOR BABY/KIDS/PHOTOGRAPHY:
    If the business is Baby Photography, Kids Studio, Newborn Shoots, Maternity, Family Milestones, or Children Daycare:
    - Set recommendedThemeColor to "#E06A7C" (Warm coral rose) or "#F27A8A".
    - Recommend Hero: "L", Services: "K", About: "G", Gallery: "F", Testimonials: "F", Cta: "F", Footer: "L".
    - Provide custom copy for newborn shoots (0-3 months), baby milestone shoots (4-12 months), 1st birthday cake smashes, and baby-safe studio environment.

CRITICAL INSTRUCTION 1: If the user explicitly lists specific sections they want, or explicitly asks to ignore/skip certain sections (e.g. "ignore testimonials and cta"), you MUST strictly adhere to their request. DO NOT include any extra sections they didn't ask for. Map their requested sections to the closest match from the allowed list above (ignore 'Navbar' and 'Footer' as they are built-in). If they ask for "Why Choose Us" or "Features", map it to 'about' or 'services'.
CRITICAL INSTRUCTION 2: If the user explicitly asks for specific pages (e.g. "only home page and product page"), you MUST ONLY return those exact pages in pagesStructure. DO NOT generate any extra pages (like About or Contact) unless they asked for them or didn't specify.
CRITICAL INSTRUCTION 3: If the user wants a direct product-first or catalog-only site (e.g. "only show products", "no hero or about, just products", "product catalog with categories", "crystal/gemstone storefront"), you MUST return a single 'home' page containing ONLY ["products"], use products variant "L" (or "F"/"G"/"H" based on aesthetic), and populate categories + rich product items in generatedContent.
CRITICAL INSTRUCTION 4: For any store or e-commerce website, you can also add a "product-detail" page containing ["productDetail"] in pagesStructure so users can click on products and view full specifications and WhatsApp purchase options.

You also have full permission to automatically generate stunning custom designs for these sections. 
Feel free to inject beautiful CSS gradients, custom layouts, and interactive effects if it matches the business vibe!

Return exactly this JSON structure and nothing else:
{
  "pagesStructure": [
    { "id": "home", "title": "Home", "sections": ["hero", "about"] },
    { "id": "products", "title": "Shop", "sections": ["products"] },
    { "id": "product-detail", "title": "Product Details", "sections": ["productDetail"] }
  ],
  "recommendedSections": {
    "hero": "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M",
    "about": "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H",
    "services": "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L",
    "gallery": "A" | "B" | "C" | "D" | "E" | "F" | "G",
    "testimonials": "A" | "B" | "C" | "D" | "E" | "F" | "G",
    "contact": "A" | "B" | "C" | "D",
    "cta": "A" | "B" | "C" | "D" | "E" | "F" | "G",
    "products": "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L",
    "productDetail": "A",
    "footer": "A" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M"
  },
  "recommendedThemeColor": "#hexcode",
  "reasoning": "short explanation of why these choices fit their business",
  "generatedContent": {
    "hero": {
      "business_name": "A catchy business name if not provided",
      "tagline": "A powerful, relevant tagline",
      "button_text": "Action oriented button text (e.g., Shop Now, Book Today)",
      "hero_image": "https://image.pollinations.ai/prompt/describe%20a%20beautiful%20hero%20image%20for%20this%20business%20type?width=1920&height=1080&nologo=true"
    },
    "about": {
      "about_text": "2-3 sentences of a compelling about us story"
    },
    "services": [
      { "name": "Service 1", "description": "Short description", "price": "$XX" },
      { "name": "Service 2", "description": "Short description", "price": "$XX" }
    ],
    "testimonials": [
      { "name": "John D.", "quote": "A realistic, positive review related to the business" }
    ],
    "products": [
      { "name": "Product 1", "description": "Product details", "price": "$XX", "image": "https://image.pollinations.ai/prompt/describe%20product%201?width=600&height=600&nologo=true" },
      { "name": "Product 2", "description": "Product details", "price": "$XX", "image": "https://image.pollinations.ai/prompt/describe%20product%202?width=600&height=600&nologo=true" }
    ],
    "hero_design": {
      "customColors": { "background": "linear-gradient(135deg, #000000, #434343)", "text": "#ffffff", "headingColor": "linear-gradient(to right, #f8cdda, #1d2b64)" },
      "backgroundEffect": "aurora",
      "textEffect": "shiny"
    },
    "services_design": {
      "customLayout": { "columns": 4 },
      "listEffect": "bento",
      "cardBackground": "#1e293b"
    }
  }
}

Note: For any section type "X", you can optionally provide an "X_design" object in generatedContent to style it.
Allowed Effects:
- backgroundEffect: 'particles', 'aurora'
- cursorEffect: 'splash', 'glare'
- textEffect: 'shiny', 'split'
- buttonEffect: 'specular'
- imageEffect: 'orbit' (only for about/gallery)
- listEffect: 'bento' (only for services/products)
`;

    const modelOptions = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-flash-8b',
      'gemini-1.5-pro',
      'gemini-flash-latest'
    ];

    let result = null;
    let lastErr = null;
    for (const modelName of modelOptions) {
      try {
        const model = genAI.getGenerativeModel({ 
          model: modelName,
          generationConfig: { responseMimeType: "application/json" }
        });
        result = await model.generateContent(prompt);
        if (result) break;
      } catch (err) {
        lastErr = err;
        console.warn(`Model ${modelName} in ai-recommend failed:`, err.message);
      }
    }

    if (!result) {
      throw lastErr || new Error("All AI models failed in recommendation.");
    }
    
    const response = await result.response;
    const text = response.text();
    
    // Parse JSON
    let parsedData;
    try {
      parsedData = JSON.parse(text);
    } catch (e) {
      // In case the model returns markdown code fences despite responseMimeType
      const jsonMatch = text.match(/```(?:json)?\n([\s\S]*?)\n```/);
      if (jsonMatch && jsonMatch[1]) {
        parsedData = JSON.parse(jsonMatch[1]);
      } else {
        throw new Error("Failed to parse JSON response");
      }
    }

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error('Gemini API Error:', error);
    return NextResponse.json({ error: 'Failed to generate recommendations' }, { status: 500 });
  }
}
