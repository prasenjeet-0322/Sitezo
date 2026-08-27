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
You MUST only use the following section types: 'hero', 'about', 'services', 'gallery', 'testimonials', 'contact', 'products', 'cta'.
CRITICAL INSTRUCTION 1: If the user explicitly lists specific sections they want, or explicitly asks to ignore/skip certain sections (e.g. "ignore testimonials and cta"), you MUST strictly adhere to their request. DO NOT include any extra sections they didn't ask for. Map their requested sections to the closest match from the allowed list above (ignore 'Navbar' and 'Footer' as they are built-in). If they ask for "Why Choose Us" or "Features", map it to 'about' or 'services'.
CRITICAL INSTRUCTION 2: If the user explicitly asks for specific pages (e.g. "only home page and product page"), you MUST ONLY return those exact pages in pagesStructure. DO NOT generate any extra pages (like About or Contact) unless they asked for them or didn't specify.

You also have full permission to automatically generate stunning custom designs for these sections. 
Feel free to inject beautiful CSS gradients, custom layouts, and interactive effects if it matches the business vibe!

Available Variants for Sections:
- hero: 
  A (Minimal with side accent, CTA buttons)
  B (Dark modern with grid background)
  C (Full background image with overlay)
  D (Luxury Split Screen. High-end, asymmetrical layout with large typography)
  E (Modern Bento Box. Trendy grid layout with floating cards)
- about:
  A (Simple text with side image block)
  B (Image grid with text overlay)
  C (Centered elegant text with bottom images)
  D (Creative Collage. Overlapping images with bold typography overlay)
  E (Timeline/Story style. Minimalist layout with large breakout image)
- services:
  A (Cards with icons and borders)
  B (Dark cards with accent lines)
  C (Simple list/bento boxes)
  D (Floating Glassmorphism Cards. Uses subtle blur and hover scale)
  E (Minimalist Interactive List. Apple-esque accordion/list style)
- gallery:
  A (Masonry/grid images with hover)
  B (Horizontal scrolling snap container)
  C (Standard responsive columns)
- testimonials:
  A (Simple cards with quotes)
  B (Dark bold quote blocks)
  C (Minimalist centered quotes)
- contact:
  A (Standard split layout form & details)
  B (Dark mode modern form)
  C (Centered elegant form block)
- products:
  A (Standard grid with add to cart)
  B (Dark minimalist collection grid)
  C (Elegant product display)
  D (Carousel style with prominent add to cart)
  E (High-End Asymmetrical Grid. Editorial fashion-magazine style)
- cta:
  A (Simple banner CTA)
  B (Dark bold CTA)
  C (Elegant boxed CTA)
- footer:
  A (Standard 3-column dark layout)
  D (Luxury Minimal Editorial layout)
  E (Modern Dark Bento layout)

Return exactly this JSON structure and nothing else:
{
  "pagesStructure": [
    { "id": "home", "title": "Home", "sections": ["hero", "about", "cta"] },
    { "id": "products", "title": "Shop", "sections": ["products"] }
  ],
  "recommendedSections": {
    "hero": "A" | "B" | "C" | "D" | "E",
    "about": "A" | "B" | "C" | "D" | "E",
    "services": "A" | "B" | "C" | "D" | "E",
    "gallery": "A" | "B" | "C",
    "testimonials": "A" | "B" | "C",
    "contact": "A" | "B" | "C",
    "products": "A" | "B" | "C" | "D" | "E",
    "cta": "A" | "B" | "C",
    "footer": "A" | "D" | "E"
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
