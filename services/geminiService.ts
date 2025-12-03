import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

export const sendMessageToAssistant = async (
  history: { role: string; parts: { text: string }[] }[],
  newMessage: string
): Promise<string> => {
  try {
    // Initialization must use apiKey from process.env.API_KEY directly
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Use chat.sendMessage for conversational context
    // Using 'gemini-2.5-flash' as requested for general text/chat tasks
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
        },
        // Convert history to the format expected by the SDK if needed, 
        // though the input type matches the expected Content[] structure closely.
        history: history.map(h => ({
            role: h.role,
            parts: h.parts
        })),
    });

    const result = await chat.sendMessage({
        message: newMessage
    });

    // Directly access .text property
    return result.text || "Desculpe, não consegui processar sua resposta.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Desculpe, estou tendo dificuldades para conectar ao servidor do estúdio no momento. Por favor, tente novamente em alguns instantes.";
  }
};