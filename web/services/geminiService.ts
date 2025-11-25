import { GoogleGenAI, Type } from "@google/genai";
import { GEMINI_SYSTEM_INSTRUCTION } from "../constants";
import { ImpactResponse, RecycleItem } from "../types";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_api_key_here') {
      console.warn("VITE_GEMINI_API_KEY not set. Gemini features will be limited.");
      return null;
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
};

export const getChatResponse = async (history: { role: string; parts: { text: string }[] }[], message: string) => {
  try {
    const aiClient = getAI();
    if (!aiClient) {
      throw new Error("AI service not configured. Please set API_KEY environment variable.");
    }
    
    const chat = aiClient.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw new Error("I'm having trouble connecting to the recycling database. Please try again.");
  }
};

export const calculateRecycleImpact = async (items: RecycleItem[]): Promise<ImpactResponse> => {
  try {
    const aiClient = getAI();
    if (!aiClient) {
      throw new Error("AI service not configured");
    }
    
    const prompt = `Calculate the environmental impact of recycling these items: ${JSON.stringify(items)}.
    Return a JSON object with estimated savings.`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            co2SavedKg: { type: Type.NUMBER, description: "Kilograms of CO2 emissions prevented" },
            preciousMetalsGrams: { type: Type.NUMBER, description: "Grams of gold/silver/copper recovered" },
            toxicWastePreventedKg: { type: Type.NUMBER, description: "Kilograms of lead/mercury prevented from landfills" },
            description: { type: Type.STRING, description: "A short, encouraging summary of the impact." }
          },
          required: ["co2SavedKg", "preciousMetalsGrams", "toxicWastePreventedKg", "description"]
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as ImpactResponse;
    }
    throw new Error("No data returned");

  } catch (error) {
    console.error("Impact Calculation Error:", error);
    // Fallback data if AI fails
    return {
      co2SavedKg: 15,
      preciousMetalsGrams: 2,
      toxicWastePreventedKg: 0.5,
      description: "Great job! Recycling these items makes a real difference."
    };
  }
};

export const evaluateVehicleDonation = async (details: string) => {
  try {
    const aiClient = getAI();
    if (!aiClient) {
      return "Your vehicle donation can change lives by providing transportation to those in need or funding vital community programs.";
    }
    
    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `A user wants to donate this vehicle: ${details}. 
      Briefly explain the potential social impact of this donation (e.g., helping a low-income family get to work, or proceeds funding a food bank). 
      Keep it under 50 words and be inspiring.`,
    });
    return response.text;
  } catch (error) {
    return "Your vehicle donation can change lives by providing transportation to those in need or funding vital community programs.";
  }
};
