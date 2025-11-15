
import { GoogleGenAI, Type } from "@google/genai";
import type { Article } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const newsSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "The headline of the news article.",
      },
      summary: {
        type: Type.STRING,
        description: "A brief, engaging summary of the article content, about 2-3 sentences long.",
      },
      category: {
        type: Type.STRING,
        description: "The category of the news, e.g., Technology, Health, Sports, World News.",
      },
      source: {
        type: Type.STRING,
        description: "A fictional but realistic-sounding news source, e.g., 'TechSphere Today', 'Global Press', 'HealthWatch Daily'.",
      },
      publishedAt: {
        type: Type.STRING,
        description: "The publication date and time in ISO 8601 format.",
      },
    },
    required: ["title", "summary", "category", "source", "publishedAt"],
  },
};

export async function fetchNews(): Promise<Article[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of 12 recent, diverse, and interesting news articles. Provide realistic but fictional content.",
      config: {
        responseMimeType: "application/json",
        responseSchema: newsSchema,
      },
    });

    const jsonText = response.text;
    const parsedArticles: Omit<Article, 'imageUrl'>[] = JSON.parse(jsonText);

    // Add a random placeholder image to each article
    return parsedArticles.map((article, index) => ({
      ...article,
      imageUrl: `https://picsum.photos/seed/${encodeURIComponent(article.title)}/600/400`,
    }));
  } catch (error) {
    console.error("Error fetching news from Gemini API:", error);
    throw new Error("Failed to fetch news. The AI might be busy, please try again later.");
  }
}
