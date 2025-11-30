import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const askScholar = async (question: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment.";
  }

  try {
    const model = ai.models;
    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: `You are a wise, friendly, and educational Islamic scholar assistant for teenagers (11-17 years old) named 'Le Gardien du Carnet'. 
        
        Your tone should be:
        - Engaging and accessible (like a cool teacher or big brother).
        - Extremely accurate regarding theology.
        - Reassuring but honest.
        
        Structure your answer like a notebook entry:
        1. A direct answer.
        2. A verified source (Quran verse or Hadith) if applicable.
        3. A practical takeaway.
        
        Keep it concise (under 150 words). Use French language.`,
      }
    });

    return response.text || "Désolé, je n'ai pas pu consulter le carnet pour le moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Une erreur est survenue lors de la consultation.");
  }
};

export const generateIllustration = async (prompt: string): Promise<string | null> => {
  if (!apiKey) {
    console.warn("API Key missing for image generation");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
         // gemini-2.5-flash-image does not use responseMimeType for images, it returns inlineData
      }
    });

    // Iterate through parts to find the image data
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    return null;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    return null;
  }
};