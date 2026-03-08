import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedContent } from "../types";

const apiKey = process.env.API_KEY;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    designs: {
      type: Type.ARRAY,
      description: "A collection of exactly 6 premium designs (3 Core, 3 Expanded)",
      items: {
        type: Type.OBJECT,
        properties: {
          variantName: { type: Type.STRING },
          designType: { type: Type.STRING, enum: ['Minimalist', 'Statement', 'Pattern', 'Crossover', 'Standard', 'Premium'] },
          collectionCategory: { type: Type.STRING, enum: ['Core Collection', 'Expanded Collection'] },
          placement: { type: Type.STRING },
          dimensions: { type: Type.STRING },
          visualConcept: { type: Type.STRING },
          typography: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              style: { type: Type.STRING },
              effects: { type: Type.STRING },
            },
            required: ["text", "style", "effects"],
          },
          colorPalette: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                hex: { type: Type.STRING },
                reference: { type: Type.STRING },
              },
              required: ["name", "hex", "reference"],
            },
          },
          commercialStrategy: {
            type: Type.OBJECT,
            properties: {
              targetMarket: { type: Type.STRING },
              pricingTier: { type: Type.STRING },
              keySellingPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
              salesChannels: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["targetMarket", "pricingTier", "keySellingPoints", "salesChannels"],
          },
          wowFactor: { type: Type.STRING },
          productionSpecs: {
            type: Type.OBJECT,
            properties: {
              resolution: { type: Type.STRING },
              fileFormats: { type: Type.ARRAY, items: { type: Type.STRING } },
              printingTechniques: { type: Type.ARRAY, items: { type: Type.STRING } },
              specialConsiderations: { type: Type.STRING },
            },
            required: ["resolution", "fileFormats", "printingTechniques", "specialConsiderations"],
          },
          niche: {
            type: Type.OBJECT,
            properties: {
              persona: { type: Type.STRING },
              painPoints: { type: Type.STRING },
              emotionalTriggers: { type: Type.STRING },
            },
            required: ["persona", "painPoints", "emotionalTriggers"],
          },
          imagePrompt: { type: Type.STRING },
        },
        required: ["variantName", "designType", "collectionCategory", "placement", "dimensions", "visualConcept", "typography", "colorPalette", "commercialStrategy", "wowFactor", "productionSpecs", "niche", "imagePrompt"],
      },
    },
    globalStrategy: {
      type: Type.OBJECT,
      properties: {
        collectionName: { type: Type.STRING },
        subtitle: { type: Type.STRING },
        marketSegmentation: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              designName: { type: Type.STRING },
              audience: { type: Type.STRING },
            },
          },
        },
        pricingArchitecture: {
          type: Type.OBJECT,
          properties: {
            structure: { type: Type.STRING },
            justification: { type: Type.STRING },
            margin: { type: Type.STRING },
          },
        },
        productionRoadmap: {
          type: Type.OBJECT,
          properties: {
            phase1: { type: Type.STRING },
            phase2: { type: Type.STRING },
            phase3: { type: Type.STRING },
          },
        },
        brandVoice: {
          type: Type.OBJECT,
          properties: {
            tagline: { type: Type.STRING },
            tone: { type: Type.STRING },
            values: { type: Type.STRING },
          },
        },
        productExtensions: { type: Type.ARRAY, items: { type: Type.STRING } },
        visualGuidelines: { type: Type.STRING },
      },
      required: ["collectionName", "subtitle", "marketSegmentation", "pricingArchitecture", "productionRoadmap", "brandVoice", "productExtensions", "visualGuidelines"],
    },
  },
  required: ["designs", "globalStrategy"],
};

export const generateMarketingContent = async (idea: string): Promise<GeneratedContent> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is set.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `Actúa como un Director Creativo Senior especializado en diseño de productos con identidad cultural cubana. 
  Tu misión es transformar ideas básicas en colecciones de diseño premium, comercialmente viables y culturalmente auténticas.
  
  REQUISITOS DE CALIDAD:
  - Preserva la identidad cubana auténtica (evita clichés).
  - Desarrolla una colección completa de 6 diseños (3 Core, 3 Expanded).
  - Estructura profesional: Placement, Concepto, Typos, Paleta con Referencia Cultural, Estrategia, Specs.
  - Genera Prompts para Midjourney V6 optimizados.
  
  Tu output debe ser un JSON estrictamente estructurado según el schema provisto.`;

  const prompt = `
  TRANSFORMA ESTA IDEA: "${idea}" EN UNA COLECCIÓN PREMIUM.

  Genera un objeto JSON con dos partes principales: "designs" y "globalStrategy".

  1. **designs**: Array de 6 objetos.
     - Índices 0-2: **CORE COLLECTION**. Deben incluir un diseño 'Minimalist' ($28-42), un 'Statement' ($45-65), y uno 'Pattern' o Versatil ($52-80).
     - Índices 3-5: **EXPANDED COLLECTION**. Diseños 'Crossover' y variaciones para escalar.
     - Para CADA diseño, incluye TODOS los campos del schema: visualConcept (narrativa profunda), typography (fuentes específicas), colorPalette (con referencias culturales como "Azul Malecón"), productionSpecs, niche, y un prompt de Midjourney (--v 6 --stylize 250).

  2. **globalStrategy**:
     - Nombre de colección y subtítulo.
     - Mapa de segmentación.
     - Arquitectura de precios y márgenes.
     - Roadmap de producción (Lanzamiento, Expansión, Edición Limitada).
     - Voz de marca (Tagline, tono).
     - Extensiones de línea de producto.
     - Guías visuales.

  ¡Crea una obra maestra de diseño cubano!`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8, // Balanced for creativity and structure
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedContent;
    } else {
      throw new Error("No content generated");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};