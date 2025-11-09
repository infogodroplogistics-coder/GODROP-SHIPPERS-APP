import React, { useState } from 'react';
import { getGroundedResponse } from '../services/geminiService';
import { GroundingChunk } from '../types';
import { marked } from 'marked';

const GeminiSearch: React.FC = () => {
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [sources, setSources] = useState<GroundingChunk[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [useMaps, setUseMaps] = useState(false);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        setError('');
        setResponse('');
        setSources([]);

        try {
            const result = await getGroundedResponse(query, useMaps);
            setResponse(result.text);
            setSources(result.sources || []);
        } catch (e: any) {
            setError(e.message || 'An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    const renderSources = () => {
        if (sources.length === 0) return null;
        
        return (
            <div className="mt-4">
                <h4 className="font-semibold text-gray-700">Sources:</h4>
                <ul className="list-disc list-inside text-sm space-y-1 mt-2">
                    {sources.map((chunk, index) => {
                        if (chunk.web) {
                            return <li key={`web-${index}`}><a href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">{chunk.web.title}</a></li>
                        }
                        if (chunk.maps) {
                             return <li key={`map-${index}`}><a href={chunk.maps.uri} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">{chunk.maps.title}</a></li>
                        }
                        return null;
                    })}
                </ul>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Logistics AI Assistant</h2>
            <div className="p-8 bg-white rounded-lg shadow-lg">
                <form onSubmit={handleSearch}>
                    <label htmlFor="searchQuery" className="block text-sm font-medium text-gray-700">Ask a question</label>
                    <textarea
                        id="searchQuery"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="mt-1 w-full px-3 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="e.g., What are the latest regulations for transporting hazardous materials? or Where are the nearest truck stops with overnight parking?"
                        rows={3}
                    />
                    <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center">
                            <input
                                id="use-maps"
                                type="checkbox"
                                checked={useMaps}
                                onChange={(e) => setUseMaps(e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 bg-gray-50 text-green-600 focus:ring-green-500"
                            />
                            <label htmlFor="use-maps" className="ml-2 block text-sm text-gray-700">
                                Use Google Maps for location-based queries
                            </label>
                        </div>
                        <button type="submit" disabled={loading} className="px-6 py-2 font-bold text-white bg-green-600 rounded-md hover:bg-green-700 disabled:bg-gray-500 transition">
                            {loading ? 'Thinking...' : 'Ask'}
                        </button>
                    </div>
                </form>
                {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
                
                {(loading || response) && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        {loading && <p className="text-green-600 animate-pulse">Searching for the best answer...</p>}
                        {response && (
                             <div className="prose max-w-none prose-p:text-gray-700 prose-li:text-gray-700" dangerouslySetInnerHTML={{ __html: marked(response) }}></div>
                        )}
                        {renderSources()}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GeminiSearch;