import React, { useState } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import ResultsDisplay from './components/ResultsDisplay';
import { generateMarketingContent } from './services/gemini';
import { GeneratedContent } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (idea: string) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await generateMarketingContent(idea);
      setResults(data);
    } catch (err: any) {
      console.error(err);
      let message = "Hubo un error generando el contenido.";
      
      if (err.message.includes('API Key')) {
        message = "Falta la API Key. Por favor configura process.env.API_KEY.";
      } else if (err.message) {
        message = `Error: ${err.message}`;
      }
      
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        
        <InputSection 
          onGenerate={handleGenerate} 
          isLoading={loading} 
        />

        {error && (
          <div className="max-w-3xl mx-auto mb-8 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-bold">Oops, algo salió mal</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {results && (
          <div className="animate-fade-in-up">
            <ResultsDisplay data={results} />
          </div>
        )}

        {!results && !loading && !error && (
          <div className="text-center text-gray-400 mt-12">
            <p className="italic">Esperando tu próxima gran idea...</p>
          </div>
        )}
      </div>

      <footer className="mt-20 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Generador POD Cubano. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default App;