import React from 'react';
import { Heart } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <div className="text-center mb-10 pt-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Heart className="w-10 h-10 text-red-600 fill-red-600 animate-pulse" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Generador POD <span className="text-blue-700">Cubano</span>
        </h1>
        <Heart className="w-10 h-10 text-blue-600 fill-blue-600 animate-pulse delay-75" />
      </div>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
        Crea diseños y estrategias de marketing irresistibles para tu tienda con identidad cubana.
        <span className="block text-sm text-gray-500 mt-2 font-normal">Powered by Gemini AI</span>
      </p>
    </div>
  );
};

export default Header;