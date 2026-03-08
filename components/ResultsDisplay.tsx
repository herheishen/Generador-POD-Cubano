import React, { useState } from 'react';
import { 
  Image, Layers, ShoppingBag, Target, Copy, Check, Download, 
  Heart, Type, Ruler, Palette, Sparkles, Users, Shirt, 
  Printer, DollarSign, Globe, Award, Briefcase, Zap
} from 'lucide-react';
import { GeneratedContent, DesignVariant } from '../types';

interface ResultsDisplayProps {
  data: GeneratedContent;
}

type TabType = 'collection' | 'strategy' | 'production';

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<TabType>('collection');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cuban-collection-${Date.now()}.json`;
    a.click();
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'collection', label: 'Colección de Diseño', icon: <Layers className="w-4 h-4" /> },
    { id: 'strategy', label: 'Estrategia Global', icon: <Globe className="w-4 h-4" /> },
    { id: 'production', label: 'Guía Técnica', icon: <Printer className="w-4 h-4" /> },
  ];

  const renderDesignCard = (design: DesignVariant, idx: number) => {
    const isCore = design.collectionCategory === 'Core Collection';
    
    // Aesthetic Logic
    const badgeColor = design.designType === 'Minimalist' ? 'bg-slate-100 text-slate-700' :
                       design.designType === 'Statement' ? 'bg-purple-100 text-purple-700' :
                       design.designType === 'Pattern' ? 'bg-pink-100 text-pink-700' : 
                       'bg-blue-100 text-blue-700';

    return (
      <div key={idx} className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 mb-10 group">
        {/* Premium Header */}
        <div className="bg-gray-900 text-white p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          
          <div className="flex justify-between items-start relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${badgeColor} bg-opacity-90`}>
                  {design.designType}
                </span>
                <span className="text-[10px] font-medium text-gray-400 border border-gray-700 px-2 py-1 rounded uppercase">
                  {design.placement}
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold tracking-wide text-white mb-1">
                {design.variantName}
              </h3>
              <p className="text-sm text-gray-400 font-light italic">{design.dimensions}</p>
            </div>
            
            <button 
              onClick={() => handleCopy(design.imagePrompt, `prompt-${idx}`)}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all border border-white/10 group-hover:border-white/30"
              title="Copiar Prompt Midjourney"
            >
               {copiedId === `prompt-${idx}` ? <Check className="w-5 h-5 text-green-400" /> : <Sparkles className="w-5 h-5 text-yellow-400" />}
            </button>
          </div>
        </div>

        <div className="p-8 grid lg:grid-cols-12 gap-8">
          
          {/* LEFT: Creative Concept (Col 5) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                <Target className="w-4 h-4" /> Concepto Visual
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed font-medium border-l-2 border-red-500 pl-4">
                {design.visualConcept}
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
               <h4 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                <Type className="w-4 h-4" /> Tipografía & Copy
              </h4>
              <div className="space-y-3">
                {design.typography.text && (
                  <p className="text-lg font-serif text-slate-900 italic">"{design.typography.text}"</p>
                )}
                <div className="flex gap-2">
                   <span className="px-2 py-1 bg-white border border-slate-200 text-[10px] rounded text-slate-500 font-mono">
                     {design.typography.style}
                   </span>
                   <span className="px-2 py-1 bg-white border border-slate-200 text-[10px] rounded text-slate-500 font-mono">
                     {design.typography.effects}
                   </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                <Palette className="w-4 h-4" /> Paleta Cultural
              </h4>
              <div className="space-y-3">
                {design.colorPalette.map((color, cIdx) => (
                  <div key={cIdx} className="flex items-center gap-3 group/color">
                    <div 
                      className="w-8 h-8 rounded-full shadow-sm border border-gray-100 cursor-pointer transition-transform group-hover/color:scale-110" 
                      style={{ backgroundColor: color.hex }}
                      onClick={() => handleCopy(color.hex, `hex-${idx}-${cIdx}`)}
                    ></div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-gray-800">{color.name}</p>
                      <p className="text-[10px] text-gray-500 italic">{color.reference}</p>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">{color.hex}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* MIDDLE: Strategy (Col 4) */}
          <div className="lg:col-span-4 space-y-6 border-l border-gray-100 pl-0 lg:pl-8">
             <div className="bg-gradient-to-br from-blue-50 to-white p-5 rounded-2xl border border-blue-100">
                <div className="flex justify-between items-center mb-4">
                   <h5 className="text-xs font-bold text-blue-800 uppercase flex items-center gap-2">
                     <DollarSign className="w-4 h-4" /> Estrategia Comercial
                   </h5>
                   <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded">
                     {design.commercialStrategy.pricingTier}
                   </span>
                </div>
                <ul className="space-y-2 mb-4">
                  {design.commercialStrategy.keySellingPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <Check className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-blue-100">
                   <span className="text-[10px] font-bold text-blue-400 uppercase block mb-1">Buyer Persona</span>
                   <p className="text-xs text-blue-900 font-medium">{design.niche.persona}</p>
                </div>
             </div>

             <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                   <Award className="w-12 h-12 text-amber-600" />
                </div>
                <h5 className="text-xs font-bold text-amber-800 uppercase flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4" /> Factor WOW
                </h5>
                <p className="text-sm text-amber-900 font-serif italic relative z-10">
                  "{design.wowFactor}"
                </p>
             </div>
          </div>

          {/* RIGHT: Tech Specs & Prompt (Col 3) */}
          <div className="lg:col-span-3 space-y-6 border-l border-gray-100 pl-0 lg:pl-8 flex flex-col">
             <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h5 className="text-[10px] font-bold text-gray-400 uppercase mb-3 flex items-center gap-2">
                  <Printer className="w-3 h-3" /> Production Specs
                </h5>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-[10px] text-gray-500">Resolución</dt>
                    <dd className="text-xs font-medium text-gray-900">{design.productionSpecs.resolution}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-gray-500">Formatos</dt>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {design.productionSpecs.fileFormats.map((fmt, i) => (
                        <span key={i} className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] text-gray-600">{fmt}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                     <dt className="text-[10px] text-gray-500">Técnicas</dt>
                     <dd className="text-xs text-gray-700 mt-1">{design.productionSpecs.printingTechniques.join(', ')}</dd>
                  </div>
                </dl>
             </div>

             <div className="flex-1 bg-gray-900 rounded-xl p-4 text-gray-300 flex flex-col">
               <span className="text-[10px] font-bold text-gray-500 uppercase mb-2 block">Midjourney V6 Prompt</span>
               <p className="text-[10px] font-mono leading-relaxed break-words opacity-80 flex-1 overflow-y-auto max-h-[150px] scrollbar-thin">
                 {design.imagePrompt}
               </p>
               <button 
                  onClick={() => handleCopy(design.imagePrompt, `prompt-btn-${idx}`)}
                  className="mt-3 w-full py-2 bg-white/10 hover:bg-white/20 rounded text-xs text-white transition-colors"
                >
                  Copiar Prompt
               </button>
             </div>
          </div>

        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden max-w-7xl mx-auto">
      {/* Header Info */}
      <div className="bg-slate-900 text-white p-10 text-center relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="relative z-10">
           <span className="text-red-500 font-bold tracking-[0.2em] text-xs uppercase mb-2 block">Colección Premium</span>
           <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{data.globalStrategy.collectionName}</h1>
           <p className="text-xl text-slate-300 italic font-light max-w-2xl mx-auto">"{data.globalStrategy.subtitle}"</p>
           <p className="mt-4 text-xs font-mono text-slate-500 uppercase tracking-widest">{data.globalStrategy.brandVoice.tagline}</p>
         </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-20">
        <div className="flex justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-8 py-4 font-bold text-sm transition-all border-b-2
                ${activeTab === tab.id 
                  ? 'border-red-600 text-red-600 bg-red-50' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
          <button
            onClick={handleDownload}
            className="ml-4 my-auto flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium text-xs transition-colors"
          >
            <Download className="w-3 h-3" />
            JSON
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-8 min-h-[500px] bg-slate-50">
        
        {/* COLLECTION TAB */}
        {activeTab === 'collection' && (
          <div className="max-w-6xl mx-auto">
             <div className="flex items-center gap-4 mb-8">
               <div className="h-px bg-gray-300 flex-1"></div>
               <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Core Collection (Fundamentos)</h2>
               <div className="h-px bg-gray-300 flex-1"></div>
             </div>
             
             {data.designs.filter(d => d.collectionCategory === 'Core Collection').map((design, idx) => renderDesignCard(design, idx))}

             <div className="flex items-center gap-4 mb-8 mt-16">
               <div className="h-px bg-gray-300 flex-1"></div>
               <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Expanded Collection (Escalabilidad)</h2>
               <div className="h-px bg-gray-300 flex-1"></div>
             </div>

             {data.designs.filter(d => d.collectionCategory === 'Expanded Collection').map((design, idx) => renderDesignCard(design, idx + 3))}
          </div>
        )}

        {/* STRATEGY TAB */}
        {activeTab === 'strategy' && (
          <div className="max-w-5xl mx-auto space-y-8">
             {/* Brand Voice */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
               <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <Heart className="w-5 h-5 text-red-600" /> Identidad de Marca
               </h3>
               <div className="grid md:grid-cols-3 gap-6">
                 <div className="bg-gray-50 p-4 rounded-xl">
                   <span className="text-xs font-bold text-gray-400 uppercase block mb-1">Tagline</span>
                   <p className="text-gray-900 font-medium">{data.globalStrategy.brandVoice.tagline}</p>
                 </div>
                 <div className="bg-gray-50 p-4 rounded-xl">
                   <span className="text-xs font-bold text-gray-400 uppercase block mb-1">Tono de Voz</span>
                   <p className="text-gray-900 font-medium">{data.globalStrategy.brandVoice.tone}</p>
                 </div>
                 <div className="bg-gray-50 p-4 rounded-xl">
                   <span className="text-xs font-bold text-gray-400 uppercase block mb-1">Valores</span>
                   <p className="text-gray-900 font-medium">{data.globalStrategy.brandVoice.values}</p>
                 </div>
               </div>
             </div>

             {/* Pricing Architecture */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
               <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <DollarSign className="w-5 h-5 text-green-600" /> Arquitectura de Precios
               </h3>
               <div className="grid md:grid-cols-2 gap-8">
                 <div>
                    <h4 className="font-bold text-sm text-gray-700 mb-2">Estructura & Justificación</h4>
                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line border-l-2 border-green-200 pl-4">
                      {data.globalStrategy.pricingArchitecture.structure}
                      <br /><br />
                      {data.globalStrategy.pricingArchitecture.justification}
                    </p>
                 </div>
                 <div className="bg-green-50 p-6 rounded-xl flex flex-col justify-center items-center text-center">
                    <span className="text-xs font-bold text-green-600 uppercase mb-2">Margen Objetivo</span>
                    <span className="text-3xl font-bold text-green-900">{data.globalStrategy.pricingArchitecture.margin}</span>
                 </div>
               </div>
             </div>

             {/* Roadmap */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
               <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <Briefcase className="w-5 h-5 text-blue-600" /> Roadmap de Producción
               </h3>
               <div className="grid md:grid-cols-3 gap-4">
                  {Object.entries(data.globalStrategy.productionRoadmap).map(([phase, desc], i) => (
                    <div key={i} className="border border-gray-200 rounded-xl p-4 relative overflow-hidden">
                       <div className="absolute top-0 right-0 px-2 py-1 bg-gray-100 text-[10px] font-bold uppercase rounded-bl-xl text-gray-500">
                         Fase {i + 1}
                       </div>
                       <h4 className="font-bold text-gray-900 capitalize mb-2">{phase.replace(/([A-Z])/g, ' $1').trim()}</h4>
                       <p className="text-xs text-gray-600">{desc}</p>
                    </div>
                  ))}
               </div>
             </div>
             
             {/* Market Segmentation */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
               <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <Users className="w-5 h-5 text-purple-600" /> Segmentación de Mercado
               </h3>
               <div className="overflow-hidden rounded-xl border border-gray-200">
                 <table className="w-full text-sm text-left">
                   <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-xs">
                     <tr>
                       <th className="px-6 py-3">Diseño</th>
                       <th className="px-6 py-3">Audiencia Objetivo</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                     {data.globalStrategy.marketSegmentation.map((seg, i) => (
                       <tr key={i} className="hover:bg-gray-50">
                         <td className="px-6 py-4 font-medium text-gray-900">{seg.designName}</td>
                         <td className="px-6 py-4 text-gray-600">{seg.audience}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             </div>
          </div>
        )}

        {/* PRODUCTION TAB */}
        {activeTab === 'production' && (
          <div className="max-w-4xl mx-auto space-y-6">
             <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                   <Sparkles className="w-5 h-5 text-yellow-400" /> Guías Visuales Maestras
                </h3>
                <p className="text-slate-300 leading-relaxed font-light">
                  {data.globalStrategy.visualGuidelines}
                </p>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-200">
                   <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                     <ShoppingBag className="w-5 h-5 text-blue-600" /> Extensiones de Producto
                   </h3>
                   <ul className="space-y-3">
                     {data.globalStrategy.productExtensions.map((ext, i) => (
                       <li key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                         <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                         <span className="text-gray-700 font-medium">{ext}</span>
                       </li>
                     ))}
                   </ul>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col justify-center items-center text-center">
                   <Printer className="w-12 h-12 text-gray-300 mb-4" />
                   <p className="text-gray-500 text-sm max-w-xs">
                     Utiliza las especificaciones individuales de cada tarjeta de diseño para la configuración de archivos de impresión final.
                   </p>
                </div>
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ResultsDisplay;