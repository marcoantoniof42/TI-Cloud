
import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const describeSoftware = async (fileName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on the file name "${fileName}", provide a short 2-sentence description of what this software/tool is for an IT professional. Be concise.`,
    });
    return response.text || "Sem descrição disponível.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Falha ao gerar descrição.";
  }
};

export const suggestCategory = async (fileName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Categorize the file "${fileName}" into one of these: OS, Drivers, Apps, Scripts, Tools. Return ONLY the category name.`,
    });
    return response.text?.trim() || "Apps";
  } catch (error) {
    return "Tools";
  }
};
