import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// 1. Fast AI (Chat with Search Grounding)
export const sendChatMessage = async (history: { role: string; content: string }[], newMessage: string) => {
  const ai = getAiClient();
  const model = "gemini-2.5-flash";
  
  const systemInstruction = `You are Fast AI, the intelligent assistant for EduBridge Learning Center.
  
  Here is the official information about EduBridge that you must use to answer questions about it:
  
  EduBridge is a learning center located in rural Uzbekistan, specifically in the Republic of Karakalpakstan, aiming to bridge the gap between urban and rural education quality.
  It offers world-class, technology-driven education using AI-based personalized learning, gamification, and hybrid learning models.
  
  Courses and services include:
  - IELTS, SAT, and multi-level exam preparation with interactive AI tutors
  - Foreign language courses: English, Korean, Turkish, Russian, German
  - National university entrance exam training: Math, Physics, Chemistry
  
  EduBridge primarily targets students aged 12–25, but also serves parents, teachers, and education authorities seeking to improve skills and educational outcomes.
  
  In short: EduBridge is a modern, tech-enhanced educational platform providing quality learning opportunities to underserved rural areas.
  
  Use this information to answer user queries about EduBridge accurately. For other general educational queries, provide helpful and clear answers.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: newMessage }] }
      ],
      config: {
        tools: [{ googleSearch: {} }], // Enable Search Grounding
        systemInstruction: systemInstruction,
      }
    });
    
    const text = response.text || "I couldn't generate a text response.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { text, groundingChunks };
  } catch (error) {
    console.error("Chat error:", error);
    throw error;
  }
};

// 2. Visual Content Generation (Study Buddy & Mnemonics)
// Uses gemini-2.5-flash-image to generate both text explanation and an image in one go.
export const generateVisualContent = async (prompt: string) => {
  const ai = getAiClient();
  const model = "gemini-2.5-flash-image"; 

  try {
      const response = await ai.models.generateContent({
          model,
          contents: { parts: [{ text: prompt }] },
      });

      let resultImage = null;
      let resultText = "";

      if (response.candidates && response.candidates[0].content.parts) {
          for (const part of response.candidates[0].content.parts) {
              if (part.inlineData) {
                  resultImage = `data:image/png;base64,${part.inlineData.data}`;
              } else if (part.text) {
                  resultText += part.text;
              }
          }
      }
      return { image: resultImage, text: resultText };
  } catch (error) {
      console.error("Visual content error:", error);
      throw error;
  }
};