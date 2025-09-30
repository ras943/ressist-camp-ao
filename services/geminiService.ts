
import { GoogleGenAI, Type } from "@google/genai";
import type { CampaignSuggestion } from '../types';

// Assume process.env.API_KEY is available
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully,
  // but for this context, throwing an error is fine.
  console.warn("API_KEY environment variable not set. App will not function correctly.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || " " }); // Use dummy key if not set to avoid crash

const campaignSchema = {
  type: Type.OBJECT,
  properties: {
    businessSummary: {
      type: Type.STRING,
      description: "A concise summary of the business, its products/services, and target audience based on the website URL.",
    },
    adCreatives: {
      type: Type.ARRAY,
      description: "A list of 3 compelling and unique ad creatives.",
      items: {
        type: Type.OBJECT,
        properties: {
          headline: {
            type: Type.STRING,
            description: "A short, engaging headline for the ad (max 30 characters).",
          },
          description: {
            type: Type.STRING,
            description: "A detailed description for the ad (max 90 characters).",
          },
        },
        required: ["headline", "description"],
      },
    },
    keywords: {
      type: Type.ARRAY,
      description: "A list of 10-15 relevant keywords, including a mix of broad, phrase, and long-tail.",
      items: {
        type: Type.STRING,
      },
    },
    audienceSuggestions: {
      type: Type.ARRAY,
      description: "A list of 3-5 target audience segments with descriptions.",
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ["businessSummary", "adCreatives", "keywords", "audienceSuggestions"],
};


export const generateCampaignSuggestions = async (url: string): Promise<CampaignSuggestion> => {
  if (!API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }

  try {
    const prompt = `
      You are an expert AI Google Ads campaign strategist. Your task is to analyze a given website URL and generate a complete starter pack for a Google Ads campaign.

      Based on the website URL provided: ${url}

      Please perform the following actions and provide the output in a structured JSON format:

      1.  **Website Analysis & Business Summary**: Briefly analyze the likely business, its products/services, and target audience based on the URL. Write a concise summary.
      2.  **Ad Creative Generation**: Generate 3 unique and compelling ad creatives. Each creative should have a headline (max 30 characters) and a description (max 90 characters). The copy should be engaging and tailored to the business.
      3.  **Keyword Suggestions**: Provide a list of 10-15 relevant keywords, including a mix of broad match, phrase match, and long-tail keywords.
      4.  **Audience Targeting Suggestions**: Suggest 3-5 target audience segments. Describe them based on demographics, interests, or in-market segments relevant to the business.

      Your response MUST conform to the provided JSON schema. Do not include any explanatory text outside of the JSON object itself.
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: campaignSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);
    
    return parsedData as CampaignSuggestion;

  } catch (error) {
    console.error("Error generating campaign suggestions:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate suggestions: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating suggestions.");
  }
};
