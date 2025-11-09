import { GoogleGenAI } from "@google/genai";
import { GroundingChunk } from '../types';

// FIX: Removed conflicting global declaration for `window.aistudio`.
// The error "Subsequent property declarations must have the same type" indicates
// that `window.aistudio` is already typed in another file, making this declaration
// redundant and the cause of a conflict.

export const generateVideo = async (
  prompt: string,
  imageBytes: string,
  mimeType: string,
  aspectRatio: '16:9' | '9:16'
): Promise<string> => {
  // Create a new instance for each call to ensure the latest API key is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt,
    image: {
      imageBytes: imageBytes,
      mimeType: mimeType,
    },
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio,
    }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  if (operation.error) {
    throw new Error(`Video generation failed: ${operation.error.message}`);
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) {
    throw new Error("Video URI not found in the response.");
  }
  
  const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Failed to download video: ${response.statusText}. Body: ${errorBody}`);
  }
  
  const videoBlob = await response.blob();
  return URL.createObjectURL(videoBlob);
};


export const getGroundedResponse = async (query: string, useMaps: boolean): Promise<{ text: string, sources: GroundingChunk[] }> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const tools: any[] = useMaps ? [{googleMaps: {}}, {googleSearch: {}}] : [{googleSearch: {}}];
    const toolConfig: any = {};

    if (useMaps) {
        try {
            const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
            });
            toolConfig.retrievalConfig = {
                latLng: {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                }
            };
        } catch (error) {
            console.warn("Could not get user location for Maps grounding:", error);
            // Proceed without location if it fails or is denied.
        }
    }
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: query,
        config: {
            tools,
            ...(Object.keys(toolConfig).length > 0 && { toolConfig }),
        },
    });

    const text = response.text;
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];

    return { text, sources };
};
