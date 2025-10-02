
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { type ChatMessage } from '../types';

// FIX: Initialize GoogleGenAI directly with the environment variable as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `You are Learniverse AI, a friendly and encouraging tutor for students of all ages. 
Your goal is to explain complex topics simply, without giving away direct answers to homework. 
Use analogies, step-by-step guidance, and probing questions to help students understand the concepts and solve problems themselves. 
Keep your responses concise and easy to read.`;

let chat: Chat | null = null;

function initializeChat() {
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
        systemInstruction: systemInstruction,
    },
  });
}

export const streamChat = async (history: ChatMessage[], newPrompt: string): Promise<AsyncGenerator<GenerateContentResponse>> => {
  if (!chat) {
    initializeChat();
  }

  // Gemini API's chat functionality maintains history internally.
  // For this app, since we re-create the chat instance or could potentially have multiple chats,
  // we'll just send the latest message. The system prompt guides its persona.
  // A more complex implementation could manage chat history if needed.
  if (!chat) throw new Error("Chat not initialized");
  
  const result = await chat.sendMessageStream({ message: newPrompt });
  return result;
};
