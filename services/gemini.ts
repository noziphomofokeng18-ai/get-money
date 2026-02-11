
import { GoogleGenAI, Type } from "@google/genai";
import { RoadmapResponse } from "../types";

export const generateIncomeRoadmap = async (goal: string, background: string): Promise<RoadmapResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Background: ${background}\nGoal: ${goal}\nCreate a 5-step income-focused roadmap using AI technologies. Focus on actionable steps for a private community of 'Action Takers'.`,
    config: {
      systemInstruction: "You are the head mentor of the Private Action-Takers Community. Your tone is high-energy, authoritative, and results-oriented. You specialize in teaching people how to monetize AI through agencies, content creation, and software development.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "A short, punchy summary of the roadmap strategy."
          },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                action: { type: Type.STRING, description: "One specific immediate action to take." }
              },
              required: ["title", "description", "action"]
            }
          }
        },
        required: ["summary", "steps"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return data as RoadmapResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not generate roadmap. Please try again.");
  }
};
