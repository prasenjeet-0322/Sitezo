import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { currentData, prompt, targetSection } = await req.json();

    if (!currentData || !prompt) {
      return NextResponse.json({ error: 'currentData and prompt are required' }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Fallback cascade to ensure a working model is used
    let model;
    let result;
    const modelOptions = ['gemini-3.6-flash', 'gemini-3.7-flash', 'gemini-flash-latest'];
    
    const systemInstruction = `
You are an expert web developer and designer assistant. Your job is to modify a JSON website structure based on user instructions.
The user might ask you to change the theme color, modify text, add new pages, remove pages, or change the visual variant of a section.
${targetSection ? `\nIMPORTANT TARGETING: The user has explicitly selected the '${targetSection}' section. Please focus your modifications strictly on that section, unless the prompt specifically asks for global changes.` : ''}

Current Site JSON:
${JSON.stringify(currentData, null, 2)}

User Request: "${prompt}"

Available Section Variants for any new or modified sections:
- hero: A, B, C
- about: A, B, C
- services: A, B, C
- gallery: A, B, C
- testimonials: A, B, C
- contact: A, B, C
- products: A, B, C
- cta: A, B, C

INSTRUCTIONS:
1. Apply the user's requested changes to the JSON structure.
2. If they ask to add a new page, add it to the "pages" array with a unique "id" (e.g. "pricing") and an array of "sections". Generate appropriate section data for it.
3. If they ask to remove a page, remove it from the "pages" array.
4. If they ask to change the color of a specific section, its text, headings, or cards, you MUST inject a "customColors" object into that section's data. 
   Supported keys: "background", "text", "headingColor", "cardBackground".
   Gradients are FULLY supported for all of these! If they ask for a gradient, provide a standard CSS gradient (e.g. "linear-gradient(to right, #ff7e5f, #feb47b)").
   Example: "customColors": { "background": "linear-gradient(45deg, #000, #333)", "text": "#ffffff", "headingColor": "linear-gradient(to right, #ff0, #f0f)", "cardBackground": "#334155" }. This is the ONLY way to change a section's color.
5. If they ask to change the layout (like making cards smaller or showing 4 cards in a row), you MUST inject a "customLayout" object.
   Example: "customLayout": { "columns": 4 }. This will dynamically override the grid column count on desktop screens.
6. Keep the exact same JSON structure, returning the FULL, complete, modified JSON.
7. Do not include any markdown formatting, only return valid JSON.

Return exactly this structure:
{
  "theme_color": "#hexcode",
  "pages": [ ... ]
}
`;

    for (const modelName of modelOptions) {
      try {
        model = genAI.getGenerativeModel({ model: modelName });
        result = await model.generateContent(systemInstruction);
        break; // Success!
      } catch (err) {
        console.warn(`Model ${modelName} failed for modify route... trying next.`);
      }
    }

    if (!result) {
      throw new Error("All AI models failed to generate content.");
    }

    const response = await result.response;
    const text = response.text();
    
    let parsedData;
    try {
      parsedData = JSON.parse(text);
    } catch (e) {
      const jsonMatch = text.match(/```(?:json)?\n([\s\S]*?)\n```/);
      if (jsonMatch && jsonMatch[1]) {
        parsedData = JSON.parse(jsonMatch[1]);
      } else {
        throw new Error("Failed to parse AI JSON response");
      }
    }

    // Ensure structure is somewhat valid
    if (!parsedData.pages || !Array.isArray(parsedData.pages)) {
       throw new Error("Invalid structure returned by AI");
    }

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error('Gemini API Modify Error:', error);
    return NextResponse.json({ error: 'Failed to modify site' }, { status: 500 });
  }
}
