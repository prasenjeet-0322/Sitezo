import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { description, businessType, pages } = await req.json();

    if (!description) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const prompt = `
You are an expert web design assistant. Your job is to select the best website section variants, color theme, generate introductory text, and recommend pages based on a business owner's plain-language description.

Business Description: "${description}"
Selected Business Type: ${businessType}

Based on the description, recommend exactly one variant for each of the following section types from the available options below. Do NOT invent new variants.

Available Variants:
- hero: 
  A (Minimal with side accent, CTA buttons)
  B (Dark modern with grid background)
  C (Full background image with overlay)
- about:
  A (Simple text with side image block)
  B (Image grid with text overlay)
  C (Centered elegant text with bottom images)
- services:
  A (Cards with icons and borders)
  B (Dark cards with accent lines)
  C (Simple list/bento boxes)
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
- cta:
  A (Simple banner CTA)
  B (Dark bold CTA)
  C (Elegant boxed CTA)

Return exactly this JSON structure and nothing else:
{
  "recommendedPages": {
    "about": true,
    "services": true,
    "gallery": false,
    "testimonials": true,
    "contact": true
  },
  "recommendedSections": {
    "hero": "A" | "B" | "C",
    "about": "A" | "B" | "C",
    "services": "A" | "B" | "C",
    "gallery": "A" | "B" | "C",
    "testimonials": "A" | "B" | "C",
    "contact": "A" | "B" | "C",
    "products": "A" | "B" | "C",
    "cta": "A" | "B" | "C"
  },
  "recommendedThemeColor": "#hexcode",
  "suggestedTagline": "short tagline text based on their description",
  "suggestedAboutText": "1-2 sentence about text based on their description",
  "reasoning": "short explanation of why these choices fit their business"
}
`;

    const result = await model.generateContent(prompt);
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
