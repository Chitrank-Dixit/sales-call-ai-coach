
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisPrompt = `
You are an expert sales coaching analyst. Your task is to analyze the provided audio of a sales call.
The salesperson is Speaker B, and the prospect is Speaker A.

Please perform the following analysis and provide the output in a structured JSON format:

1.  **Diarized Transcript**: Create a full transcript of the conversation. Each entry should include the speaker ("Speaker A" or "Speaker B"), the text, and a timestamp in seconds.
2.  **Sentiment Timeline**: Analyze the engagement level of the prospect (Speaker A) throughout the call. Provide data points with a time (in seconds) and an engagement score from 0 (low engagement) to 10 (high engagement). Generate at least 10 data points distributed across the call's duration.
3.  **Coaching Card**: Based on the salesperson's (Speaker B) performance, create a coaching card.
    - Identify exactly 3 specific things the salesperson did well.
    - Identify exactly 3 specific missed opportunities or areas for improvement.

The final output must be a single JSON object matching the provided schema. Do not include any text outside of the JSON object.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    transcript: {
      type: Type.ARRAY,
      description: "Diarized transcript of the sales call.",
      items: {
        type: Type.OBJECT,
        properties: {
          speaker: { type: Type.STRING, description: "Identified speaker (e.g., 'Speaker A')." },
          text: { type: Type.STRING, description: "The transcribed text." },
          timestamp: { type: Type.NUMBER, description: "The start time of the speech in seconds." },
        },
        required: ["speaker", "text", "timestamp"],
      },
    },
    sentimentTimeline: {
      type: Type.ARRAY,
      description: "Timeline of prospect engagement levels.",
      items: {
        type: Type.OBJECT,
        properties: {
          time: { type: Type.NUMBER, description: "Time in seconds." },
          engagement: { type: Type.NUMBER, description: "Engagement score (0-10)." },
        },
        required: ["time", "engagement"],
      },
    },
    coachingCard: {
      type: Type.OBJECT,
      description: "AI-generated coaching feedback.",
      properties: {
        didWell: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Three things the salesperson did well."
        },
        missedOpportunities: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Three missed opportunities for the salesperson."
        },
      },
      required: ["didWell", "missedOpportunities"],
    },
  },
  required: ["transcript", "sentimentTimeline", "coachingCard"],
};

export async function getSalesCoachingAnalysis(base64Audio: string, mimeType: string): Promise<AnalysisResult> {
  try {
    const audioPart = {
      inlineData: {
        data: base64Audio,
        mimeType,
      },
    };

    const textPart = {
      text: analysisPrompt,
    };
    
    // Note: While the current stable SDK might not officially document audio file inputs for general models,
    // we are coding against the expected capabilities of a powerful multimodal model like Gemini.
    // This approach assumes the model can process audio alongside text prompts for complex analysis.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: { parts: [audioPart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });
    
    const jsonText = response.text.trim();
    const result: AnalysisResult = JSON.parse(jsonText);
    return result;

  } catch (error) {
    console.error("Error analyzing sales call:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get analysis from Gemini API: ${error.message}`);
    }
    throw new Error("An unknown error occurred during Gemini API call.");
  }
}
