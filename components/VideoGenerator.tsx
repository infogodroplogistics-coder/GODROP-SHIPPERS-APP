import React, { useState, useEffect, useCallback } from 'react';
import { generateVideo } from '../services/geminiService';

const VideoGenerator: React.FC = () => {
  const [apiKeySelected, setApiKeySelected] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [imageType, setImageType] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('');

  const loadingMessages = [
    "Warming up the digital cameras...",
    "Choreographing pixels into motion...",
    "Rendering your cinematic masterpiece...",
    "This can take a few minutes, please wait...",
    "Adding the final touches...",
  ];

  const checkApiKey = useCallback(async () => {
    try {
      if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
        setApiKeySelected(true);
      } else {
        setApiKeySelected(false);
      }
    } catch (e) {
      console.error("Error checking API key:", e);
      setApiKeySelected(false);
    }
  }, []);

  useEffect(() => {
    checkApiKey();
  }, [checkApiKey]);

  useEffect(() => {
    // FIX: Changed NodeJS.Timeout to number, as setInterval in a browser environment returns a number.
    let interval: number;
    if (loading) {
      setLoadingMessage(loadingMessages[0]);
      let i = 1;
      interval = setInterval(() => {
        setLoadingMessage(loadingMessages[i % loadingMessages.length]);
        i++;
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image) {
      setError('Please upload an image first.');
      return;
    }
    setLoading(true);
    setError(null);
    setVideoUrl(null);

    try {
      const url = await generateVideo(prompt, image, imageType!, aspectRatio);
      setVideoUrl(url);
    } catch (e: any) {
      console.error(e);
      let errorMessage = e.message || 'An unknown error occurred.';
       if (errorMessage.includes("Requested entity was not found.")) {
        errorMessage = "API Key not found or invalid. Please select your key again.";
        setApiKeySelected(false);
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  
  const handleSelectKey = async () => {
    try {
      if (window.aistudio) {
        await window.aistudio.openSelectKey();
        setApiKeySelected(true); // Assume success to avoid race condition
      }
    } catch (e) {
      console.error("Failed to open API key selection:", e);
    }
  };

  if (!apiKeySelected) {
    return (
       <div className="max-w-2xl mx-auto text-center p-8 bg-white rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-900">API Key Required</h3>
        <p className="text-gray-600 mb-4">The Veo video generation model requires you to select an API key. Your key is used only for this session.</p>
        <p className="text-xs text-gray-500 mb-6">For more information, see the <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-green-500 underline">billing documentation</a>.</p>
        <button onClick={handleSelectKey} className="w-full px-4 py-3 font-bold text-white bg-green-600 rounded-md hover:bg-green-700">Select API Key</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Video from Image</h2>
      <div className="p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">1. Upload a starting image</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-600 file:text-white hover:file:bg-green-700"/>
          {image && <img src={`data:${imageType};base64,${image}`} alt="Preview" className="mt-4 rounded-lg max-h-48" />}
        </div>
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">2. Describe what should happen</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="mt-1 w-full px-3 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="e.g., The car drives away into a sunset"
            rows={3}
          />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">3. Choose aspect ratio</label>
            <div className="mt-2 flex rounded-md shadow-sm">
                <button type="button" onClick={() => setAspectRatio('16:9')} className={`flex-1 px-4 py-2 text-sm rounded-l-md transition ${aspectRatio === '16:9' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Landscape (16:9)</button>
                <button type="button" onClick={() => setAspectRatio('9:16')} className={`flex-1 px-4 py-2 text-sm rounded-r-md transition ${aspectRatio === '9:16' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Portrait (9:16)</button>
            </div>
        </div>
        <button onClick={handleGenerate} disabled={loading || !image} className="w-full px-4 py-3 font-bold text-white bg-green-600 rounded-md hover:bg-green-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition">
          {loading ? 'Generating...' : 'Generate Video'}
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        {loading && <p className="text-green-500 text-center animate-pulse mt-4">{loadingMessage}</p>}
        {videoUrl && (
          <div className="mt-6">
            <h3 className="text-lg font-bold mb-2 text-gray-900">Your Video is Ready!</h3>
            <video controls src={videoUrl} className="w-full rounded-lg" />
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoGenerator;