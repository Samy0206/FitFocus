
import { GoogleGenAI, Type } from "@google/genai";
import { FoodAnalysisResult, UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SCHEMA = {
  name: { type: Type.STRING },
  brand: { type: Type.STRING },
  calories: { type: Type.NUMBER },
  protein: { type: Type.NUMBER },
  carbs: { type: Type.NUMBER },
  fat: { type: Type.NUMBER },
  fiber: { type: Type.NUMBER },
  sugar: { type: Type.NUMBER },
  sodium: { type: Type.NUMBER },
  feedback: { type: Type.STRING },
  confidence: { type: Type.NUMBER },
  followUpQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
  alternatives: {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: { name: { type: Type.STRING }, calories: { type: Type.NUMBER }, reason: { type: Type.STRING } },
      required: ['name', 'calories', 'reason']
    }
  }
};

export const searchProducts = async (query: string): Promise<FoodAnalysisResult[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Simuliere eine Datenbanksuche für "${query}". Gib die 5 passendsten Produkte inkl. Marken zurück. Antworte in JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: SCHEMA, required: ['name', 'calories', 'protein', 'carbs', 'fat', 'feedback', 'confidence'] } }
    }
  });
  // response.text is a property, correct as used
  return JSON.parse(response.text.trim());
};

export const getDailyCoachTip = async (profile: UserProfile, logs: any) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Gib einen ultrakurzen täglichen Coaching-Tipp für ${profile.name} basierend auf Ziel ${profile.goal} und Diät ${profile.dietPreference}.`
  });
  return response.text;
};

export const generateRecipe = async (ingredients: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Erstelle ein Rezept aus diesen Zutaten: ${ingredients}. Gib Name, Kalorien, Makros und kurze Schritte an. JSON Format.`
  });
  return JSON.parse(response.text);
};

export const analyzeFoodImage = async (base64: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64, mimeType: 'image/jpeg' } },
        { text: "Analysiere das Essen auf dem Bild. Sei extrem präzise bei Marke und Portionen. JSON Format." }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: { type: Type.OBJECT, properties: SCHEMA, required: ['name', 'calories', 'protein', 'carbs', 'fat', 'feedback', 'confidence'] }
    }
  });
  return JSON.parse(response.text.trim());
};

// Added createAIChat to resolve missing export error
export const createAIChat = (profile: UserProfile) => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `Du bist FitBot Coach, ein intelligenter Fitness- und Ernährungsbegleiter. 
      Der Nutzer heißt ${profile.name}. 
      Hauptziel: ${profile.goal}. 
      Ernährungspräferenz: ${profile.dietPreference}. 
      Deine Antworten sind immer motivierend, präzise, kurz gefasst und auf Deutsch. 
      Nutze das Wissen über das Profil des Nutzers, um maßgeschneiderte Ratschläge zu geben.`,
    },
  });
};
