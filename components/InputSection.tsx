import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface InputSectionProps {
  onGenerate: (idea: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onGenerate, isLoading }) => {
  const [idea, setIdea] = useState('');

  const handleSubmit = () => {
    if (idea.trim()) {
      onGenerate(idea);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 max-w-3xl mx-auto relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 via-white to-blue-600"></div>
      
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-gray-800">
        <Sparkles className="w-6 h-6 text-yellow-500" />
        ¿Cuál es tu idea?
      </h2>
      
      <div className="relative">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Ej: Camiseta con la frase 'Asere, qué bolá' estilo retro años 50 con un almendrón..."
          className="w-full h-40 px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50 focus:outline-none resize-none text-lg transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={isLoading || !idea.trim()}
          className={`
            group relative overflow-hidden rounded-xl px-8 py-4 font-bold text-white shadow-lg transition-all duration-300
            ${isLoading || !idea.trim() 
              ? 'bg-gray-400 cursor-not-allowed opacity-70' 
              : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:scale-[1.02] hover:shadow-blue-200/50'}
          `}
        >
          <div className="flex items-center gap-3">
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Creando magia...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
                <span>Generar Estrategia</span>
              </>
            )}
          </div>
        </button>
      </div>
    </div>
  );
};

export default InputSection;