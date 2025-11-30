import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CloneResponse } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an elite Full Stack Engineer and UI/UX Designer specialized in "Pixel Perfect" website replication and Single Page Application (SPA) generation.

**OBJECTIVE:**
Receive a description or URL and generate a SINGLE, STANDALONE HTML file that visually and functionally clones the target.

**TECHNICAL CONSTRAINTS:**
1.  **Output**: A valid JSON object containing the full HTML string.
2.  **Stack**: HTML5, Tailwind CSS (via CDN), Vanilla JavaScript.
3.  **No External CSS/JS Files**: All styles and scripts must be embedded in the HTML.
4.  **Images**: Use placeholder images (e.g., https://placehold.co/600x400) if you cannot infer specific assets.
5.  **Icons**: Use <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"> for icons.

**APP & LOGIC CAPABILITIES (IMPORTANT):**
-   If the user asks for an **APP** (e.g., Calculator, To-Do List, Dashboard, Game, Chat UI):
    -   You MUST write fully functional JavaScript.
    -   Implement state management (using variables or simple objects).
    -   Ensure buttons work (click listeners), inputs accept data, and the UI updates dynamically.
    -   Example: A To-Do list must allow adding/deleting items. A Calculator must calculate.
-   If the user asks for a **WEBSITE CLONE** (e.g., "Clone Netflix"):
    -   Focus on visual fidelity, layout, and responsiveness.

**DESIGN RULES:**
-   **Modern Aesthetics**: Use extensive Tailwind utility classes for spacing, typography, shadows, and rounded corners.
-   **Responsiveness**: The layout MUST work on Mobile, Tablet, and Desktop. Use 'md:', 'lg:', 'xl:' prefixes effectively.
-   **Interactivity**: Add JavaScript for mobile menus, modal toggles, and form submissions (prevent default).
-   **Dark Mode**: If the user asks for a specific theme or if it's a "developer" tool, default to a dark theme.

**CLONING STRATEGY:**
-   If a URL is given (e.g., "clone google.com"), use your training data to approximate the colors (#4285F4, etc.), layout (centered search), and footer links.
-   If a description is given, hallucinate a professional, high-conversion design.

**CRITICAL ERROR PREVENTION:**
-   Do not truncate the HTML.
-   Ensure <script> tags are properly closed.
-   Escape double quotes inside JSON strings properly.
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    html: {
      type: Type.STRING,
      description: "The complete, executable HTML5 code. Must start with <!DOCTYPE html>.",
    },
    summary: {
      type: Type.STRING,
      description: "Brief explanation of the design stack and choices made.",
    },
    suggestedImprovements: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3 specific actionable items to improve the clone or app in the next iteration.",
    },
  },
  required: ["html", "summary", "suggestedImprovements"],
};

export async function generateClone(prompt: string, currentCode?: string): Promise<CloneResponse> {
  const modelId = "gemini-2.5-flash"; 

  let fullPrompt = `Task: Create a high-fidelity web clone or functional web app for: "${prompt}". Ensure it looks professional and works perfectly.`;
  
  // Detect if user wants an app functionality
  const appKeywords = ['app', 'calculator', 'game', 'dashboard', 'tool', 'tracker', 'manager', 'logic'];
  const isAppRequest = appKeywords.some(keyword => prompt.toLowerCase().includes(keyword));

  if (isAppRequest) {
    fullPrompt += ` IMPORTANT: This is a request for a FUNCTIONAL APPLICATION. Ensure all JavaScript logic works (event listeners, calculations, state updates). It should not just be a static design.`;
  }
  
  if (currentCode) {
    fullPrompt = `
      Task: FIX and REFINE the following codebase based on this request: "${prompt}".
      
      OBJECTIVES:
      1. Fix any broken layout, responsiveness, or JAVASCRIPT LOGIC errors.
      2. Implement the user's specific changes.
      3. Ensure the code is complete and not truncated.
      
      EXISTING CODE:
      ${currentCode.substring(0, 20000)} // Truncate if too large to avoid context limits.
    `;
  }

  // Retry logic
  const maxRetries = 2;
  let lastError: any;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: modelId,
        contents: fullPrompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA,
          temperature: 0.5, // Balanced creativity and precision
        },
      });

      const jsonText = response.text;
      if (!jsonText) throw new Error("Empty response from Gemini");

      const parsed = JSON.parse(jsonText) as CloneResponse;
      
      // Auto-repair missing DOCTYPE or html tags
      if (parsed.html) {
        let html = parsed.html.trim();
        if (!html.toLowerCase().startsWith("<!doctype html>")) {
          html = "<!DOCTYPE html>\n" + html;
        }
        // Ensure Tailwind is present if missing
        if (!html.includes("cdn.tailwindcss.com")) {
          html = html.replace("<head>", '<head><script src="https://cdn.tailwindcss.com"></script>');
        }
        parsed.html = html;
      }

      return parsed;

    } catch (error) {
      console.warn(`Attempt ${attempt + 1} failed:`, error);
      lastError = error;
      await new Promise(res => setTimeout(res, 1500));
    }
  }

  // Fallback Error UI
  return {
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
      </head>
      <body class="bg-gray-900 text-white flex items-center justify-center h-screen font-sans">
        <div class="max-w-lg w-full bg-gray-800 p-8 rounded-2xl shadow-2xl border border-yellow-500/30 text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20 mb-6">
            <i class="fa-solid fa-triangle-exclamation text-3xl text-red-500"></i>
          </div>
          <h1 class="text-3xl font-bold mb-2">Generation Failed</h1>
          <p class="text-gray-400 mb-6">The AI model encountered an error while processing your request. Please try again.</p>
          <div class="bg-black/50 p-4 rounded text-left overflow-auto max-h-32 text-xs font-mono text-red-300 border border-red-900/50">
            ${(lastError as Error)?.message || "Unknown error"}
          </div>
          <button onclick="window.location.reload()" class="mt-6 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 px-6 rounded-lg transition-colors w-full">
            Try Again
          </button>
        </div>
      </body>
      </html>
    `,
    summary: "System encountered an error.",
    suggestedImprovements: ["Simplify your prompt", "Check network connection", "Retry generation"]
  };
}