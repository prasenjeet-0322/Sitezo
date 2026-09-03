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

    - Variant E: Playful, retro, solid borders.
    - Variant F: Dark, Neon, Gaming Hub.
    - Variant G: Luxury, High-end E-commerce, Split Layout with Trust Strip (Use for jewelry, luxury goods, premium brands).
    - Variant H: Glassmorphism SaaS/Startup, Split Layout with floating stats/reviews (Use for SaaS, Agencies, B2B, Tech Startups).
    - Variant I: Concentric Orbit, Centered with floating tech icons (Use for integrations, tech partners, platforms, modern apps).

    Available variants for 'services':
    - Variant A: Modern grid with icons
    - Variant B: Detailed cards with dark accents
    - Variant C: Minimalist list style
    - Variant D: Neobrutalist bold grid
    - Variant E: Playful rounded cards
    - Variant F: Luxury 50/50 Promo Banners (Use for premium, jewelry, sales highlights)
    - Variant G: Layered Step Cards (Use for Process, How It Works, Steps with vibrant gradients)
    - Variant H: Soft Wave Cards (Use for modern tech/startup services with interactive hover)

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

    Available variants for 'footer':
    - Variant A: Standard 3-column dark layout
    - Variant D: Luxury Minimal Editorial layout
    - Variant E: Modern Dark Bento layout
    - Variant F: Editorial Minimalist (Symmetrical, black and white, great for blogs/luxury)
    - Variant G: Corporate Trust (Heavy 5-column grid with a massive background watermark text, perfect for SaaS/FinTech/Enterprise)
    - Variant H: Creative Agency (Highly rounded top corners, built-in top CTA bar, perfect for portfolios and agencies)
    - Variant J: Royal Teal Concierge & VIP Newsletter Footer
    - Variant K: Minimal Clean E-Commerce Catalog Footer

    Available variants for 'productDetail':
    - Variant A: Masterpiece Product Showcase (Zoom gallery, metal finish & size selector, instant WhatsApp buy, trust pillars, craftsmanship specs accordion, related products)

    Available variants for other sections (about, gallery, contact, cta): A, B, C, D, E, F.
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
    "hero": "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K",
    "about": "A" | "B" | "C" | "D" | "E" | "F",
    "services": "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J",
    "gallery": "A" | "B" | "C" | "D" | "E",
    "testimonials": "A" | "B" | "C" | "D" | "E",
    "contact": "A" | "B" | "C" | "D",
    "products": "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L",
    "productDetail": "A",
    "footer": "A" | "D" | "E" | "F" | "G" | "H" | "J" | "K"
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

    let result;
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-3.6-flash' });
      result = await model.generateContent(prompt);
    } catch (e1) {
      console.warn("gemini-3.6-flash failed, trying 3.7-flash...", e1.message);
      try {
        const fallbackModel = genAI.getGenerativeModel({ model: 'gemini-3.7-flash' });
        result = await fallbackModel.generateContent(prompt);
      } catch (e2) {
        console.warn("3.7-flash failed, trying gemini-flash-latest...", e2.message);
        const oldestModel = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
        result = await oldestModel.generateContent(prompt);
      }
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
