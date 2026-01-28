
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askGemini(query: string, context: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful shopping assistant for OmniCatalog Pro. 
      You help users choose between Phones, Laptops, Cosmetics, and Furniture.
      Current context: ${context}
      
      Question: ${query}`,
      config: {
        systemInstruction: "Be concise, professional, and persuasive. Use markdown. If the user asks for a price, refer to the catalog provided in the context.",
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI assistant is currently unavailable. Please browse our catalog manually.";
  }
}
