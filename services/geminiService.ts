
import { GoogleGenAI, Type } from "@google/genai";
import { Song } from "../types";

// Always use the named parameter for apiKey and use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePlaylistWithAI = async (prompt: string): Promise<{ name: string; description: string; songs: Partial<Song>[] }> => {
  // Use ai.models.generateContent with model name and contents for text generation
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a music playlist based on this mood or request: "${prompt}". Return as a JSON object with name, description, and a list of 5 fictional songs (title, artist, genre).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          songs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                artist: { type: Type.STRING },
                genre: { type: Type.STRING }
              },
              required: ["title", "artist", "genre"]
            }
          }
        },
        required: ["name", "description", "songs"]
      }
    }
  });

  try {
    // Access the text property directly (not a method) and trim before parsing
    const jsonStr = response.text?.trim() || "{}";
    const data = JSON.parse(jsonStr);
    
    // Enrich with placeholder data for demo purposes
    data.songs = data.songs.map((s: any, index: number) => ({
      ...s,
      id: `ai-${Date.now()}-${index}`,
      coverUrl: `https://picsum.photos/seed/${s.title}/400/400`,
      duration: 180 + Math.floor(Math.random() * 60),
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
    }));
    return data;
  } catch (error) {
    console.error("Failed to parse AI response", error);
    throw error;
  }
};
