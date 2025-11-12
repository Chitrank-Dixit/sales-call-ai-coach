
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import Dashboard from './components/Dashboard';
import Loader from './components/Loader';
import { getSalesCoachingAnalysis } from './services/geminiService';
import { AnalysisResult } from './types';

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove the data URL prefix: "data:*/*;base64,"
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });


const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const base64Audio = await fileToBase64(file);
      const result = await getSalesCoachingAnalysis(base64Audio, file.type);
      setAnalysisResult(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Analysis Failed: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-base-100 font-sans">
      <Header />
      <main>
        {isLoading && <Loader />}
        {error && (
          <div className="container mx-auto mt-8 p-4 bg-red-800 border border-red-600 text-white rounded-lg text-center">
            <p>{error}</p>
            <button onClick={handleReset} className="mt-2 underline">Try again</button>
          </div>
        )}
        
        {!analysisResult && !isLoading && (
          <FileUpload onFileUpload={handleFileUpload} isLoading={isLoading} />
        )}

        {analysisResult && !isLoading && (
          <Dashboard result={analysisResult} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;
