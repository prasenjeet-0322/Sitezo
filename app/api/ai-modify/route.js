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
   Supported keys:
   - "background": section background color or CSS gradient
   - "text": all body text color
   - "headingColor": heading color (supports gradients)
   - "cardBackground": the background color/gradient of each card in the section
   - "cardBorderRadius": border-radius of cards e.g. "0px" (square), "50px" (very round), "16px" (default rounded)
   - "cardBorder": border color of cards e.g. "#ff0000", "rgba(255,0,0,0.5)"
   Gradients are FULLY supported for all color values! If they ask for a gradient, provide a standard CSS gradient (e.g. "linear-gradient(to right, #ff7e5f, #feb47b)").
   Example for pink rounded cards: "customColors": { "cardBackground": "#ff69b4", "cardBorderRadius": "24px" }
   Example for square dark cards with border: "customColors": { "cardBackground": "#1a1a2e", "cardBorderRadius": "0px", "cardBorder": "#7c3aed" }
5. If they ask to change the layout (like making cards smaller or showing 4 cards in a row), you MUST inject a "customLayout" object.
   Example: "customLayout": { "columns": 4 }. This will dynamically override the grid column count on desktop screens.
6. If the user asks for a design change that cannot be done with customColors alone (e.g. hover effects, animations, 3D flip cards, glassmorphism, custom shadows, borders, transitions), inject an "injectCSS" string into that section's data.
   - Use SECTION_ID as a placeholder for the section's CSS scope — it will be auto-replaced with the real scoped CSS ID at runtime.
   - This CSS is FULLY SCOPED so it only affects this section and won't break the rest of the page.
   - You can use any valid CSS including @keyframes, :hover, ::before, ::after, transitions, transforms, box-shadow, backdrop-filter, etc.
   - Example for glowing card hover effect:
     "injectCSS": "SECTION_ID [class*='rounded'][class*='border'] { transition: all 0.3s ease; } SECTION_ID [class*='rounded'][class*='border']:hover { box-shadow: 0 0 30px rgba(139,92,246,0.6); transform: translateY(-4px); border-color: #7c3aed !important; }"
   - Example for animated gradient background:
     "injectCSS": "@keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} } SECTION_ID section { background: linear-gradient(270deg,#ee7752,#e73c7e,#23a6d5,#23d5ab) !important; background-size: 400% 400% !important; animation: gradientShift 8s ease infinite !important; }"
   - Example for glassmorphism cards:
     "injectCSS": "SECTION_ID [class*='rounded'][class*='border'] { background: rgba(255,255,255,0.1) !important; backdrop-filter: blur(12px) !important; border: 1px solid rgba(255,255,255,0.2) !important; box-shadow: 0 8px 32px rgba(0,0,0,0.2) !important; }"
7. Keep the exact same JSON structure, returning the FULL, complete, modified JSON.
8. Do not include any markdown formatting, only return valid JSON.

Return exactly this structure:
{
  "theme_color": "#hexcode",
  "pages": [ ... ]
}
`;

    let modelErrors = [];
    for (const modelName of modelOptions) {
      try {
        model = genAI.getGenerativeModel({ model: modelName });
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 25000);
        result = await model.generateContent(systemInstruction, { signal: controller.signal });
        clearTimeout(timeout);
        break; // Success!
      } catch (err) {
        modelErrors.push(`${modelName}: ${err.message}`);
        console.warn(`Model ${modelName} failed for modify route... trying next.`);
      }
    }

    if (!result) {
      const errorString = modelErrors.join(' | ');
      if (errorString.includes('503') || errorString.includes('aborted')) {
        throw new Error('AI is currently experiencing high demand. Please try again in a moment.');
      }
      throw new Error(`AI modification failed. Please try again later.`);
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
    return NextResponse.json({ error: 'Failed to modify site', details: error.message }, { status: 500 });
  }
}
