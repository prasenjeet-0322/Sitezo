import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { currentData, prompt, targetSection, currentPageId } = await req.json();

    if (!currentData || !prompt) {
      return NextResponse.json({ error: 'currentData and prompt are required' }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const modelOptions = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-flash-8b',
      'gemini-1.5-pro',
      'gemini-flash-latest'
    ];

    const generateWithFallback = async (instruction) => {
      let lastErr = null;
      for (const modelName of modelOptions) {
        try {
          const model = genAI.getGenerativeModel({ 
            model: modelName,
            generationConfig: { responseMimeType: "application/json" }
          });
          const result = await model.generateContent(instruction);
          const text = result.response.text();
          return JSON.parse(text);
        } catch (err) {
          lastErr = err;
          console.warn(`Model ${modelName} failed:`, err.message);
        }
      }
      throw lastErr || new Error("Failed to generate content from all available AI models.");
    };

    // 1. TARGETED SECTION MODIFICATION (Fastest: ~1 second, minimal tokens)
    if (targetSection && Array.isArray(currentData.pages)) {
      const targetSecLower = targetSection.toLowerCase();
      let foundPageIndex = -1;
      let foundSectionIndex = -1;

      // Prefer the active currentPageId if provided
      if (currentPageId) {
        const pageIdx = currentData.pages.findIndex(p => p.id === currentPageId);
        if (pageIdx !== -1) {
          const secIdx = currentData.pages[pageIdx].sections.findIndex(s => s.type.toLowerCase() === targetSecLower);
          if (secIdx !== -1) {
            foundPageIndex = pageIdx;
            foundSectionIndex = secIdx;
          }
        }
      }

      // Fallback search across all pages
      if (foundPageIndex === -1) {
        for (let p = 0; p < currentData.pages.length; p++) {
          const secIdx = currentData.pages[p].sections.findIndex(s => s.type.toLowerCase() === targetSecLower);
          if (secIdx !== -1) {
            foundPageIndex = p;
            foundSectionIndex = secIdx;
            break;
          }
        }
      }

      if (foundPageIndex !== -1 && foundSectionIndex !== -1) {
        const targetSec = currentData.pages[foundPageIndex].sections[foundSectionIndex];

        const targetedPrompt = `
You are an expert web designer. Your task is to modify ONLY the '${targetSec.type}' section data according to the user instruction.

Current Section Data:
${JSON.stringify(targetSec.data || {}, null, 2)}

Current Section Variant: "${targetSec.variant || 'A'}"
Global Theme Color: "${currentData.theme_color || '#8B5CF6'}"

User Request: "${prompt}"

INSTRUCTIONS:
1. Apply the user's requested modifications to the section data.
2. If the user asks to add/edit fields (e.g. sizes, metals, descriptions, colors, layout), update the data fields accordingly.
3. If they ask for colors or styling, add "customColors": { "background": "...", "text": "...", "headingColor": "..." } or "injectCSS".
4. If they ask for options/dropdowns/columns, add or update keys like "sizes_list", "metals_list", "specifications", "custom_columns", etc.
5. Return ONLY a JSON object with keys "variant" and "data".

Return exact JSON structure:
{
  "variant": "${targetSec.variant || 'A'}",
  "data": { ... }
}
`;

        const modifiedSection = await generateWithFallback(targetedPrompt);
        
        const updatedPages = JSON.parse(JSON.stringify(currentData.pages));
        updatedPages[foundPageIndex].sections[foundSectionIndex] = {
          type: targetSec.type,
          variant: modifiedSection.variant || targetSec.variant || 'A',
          data: modifiedSection.data || targetSec.data || {}
        };

        return NextResponse.json({
          theme_color: currentData.theme_color,
          pages: updatedPages
        });
      }
    }

    // 2. TARGETED CURRENT PAGE MODIFICATION (Fast & focused)
    if (currentPageId && Array.isArray(currentData.pages)) {
      const pageIdx = currentData.pages.findIndex(p => p.id === currentPageId);
      if (pageIdx !== -1) {
        const targetPage = currentData.pages[pageIdx];
        const pagePrompt = `
You are an expert web designer. Modify the following webpage sections based on the user instruction.

Page ID: "${targetPage.id}"
Page Title: "${targetPage.title}"
Current Sections:
${JSON.stringify(targetPage.sections, null, 2)}

Theme Color: "${currentData.theme_color || '#8B5CF6'}"
User Request: "${prompt}"

INSTRUCTIONS:
1. Apply the user's requested changes to the page's sections.
2. Preserve existing data unless asked to change it.
3. Return ONLY a JSON object with the modified page.

Return exact JSON structure:
{
  "page": {
    "id": "${targetPage.id}",
    "title": "${targetPage.title}",
    "sections": [ ... ]
  }
}
`;

        const modifiedPageResult = await generateWithFallback(pagePrompt);
        if (modifiedPageResult.page && Array.isArray(modifiedPageResult.page.sections)) {
          const updatedPages = JSON.parse(JSON.stringify(currentData.pages));
          updatedPages[pageIdx] = modifiedPageResult.page;
          return NextResponse.json({
            theme_color: currentData.theme_color,
            pages: updatedPages
          });
        }
      }
    }

    // 3. GLOBAL SITE MODIFICATION
    const systemInstruction = `
You are an expert web developer and designer. Modify the site JSON structure based on user instructions.
Current Site:
${JSON.stringify(currentData, null, 2)}

User Request: "${prompt}"

Return exact JSON structure:
{
  "theme_color": "#hexcode",
  "pages": [ ... ]
}
`;

    const parsedData = await generateWithFallback(systemInstruction);

    if (!parsedData.pages || !Array.isArray(parsedData.pages)) {
      throw new Error("Invalid structure returned by AI: missing pages array");
    }

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("ai-modify error:", error);
    return NextResponse.json({ error: 'Failed to modify site', details: error.message }, { status: 500 });
  }
}
