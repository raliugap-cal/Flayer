
import { GoogleGenAI } from "@google/genai";

export const generateVisionImage = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data received from API");
  } catch (error) {
    console.error("Image generation failed:", error);
    throw error;
  }
};

export const chatWithLabAI = async (message: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: "Eres 'Samyr-AI', el agente experto de IA Lab de Samyr Globalnet. Tu tono es profesional, innovador y directo, con el ADN de Silicon Valley. Ayudas a los clientes a entender cómo la IA y el software a medida pueden escalar sus negocios. Sé conciso y tecnológico.",
      },
    });

    return response.text || "Lo siento, mi conexión con el núcleo de datos se ha interrumpido momentáneamente.";
  } catch (error) {
    console.error("AI Chat failed:", error);
    return "Error de protocolo: No se pudo establecer contacto con el agente de IA.";
  }
};
