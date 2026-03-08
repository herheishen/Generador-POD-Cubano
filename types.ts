export interface ColorInfo {
  name: string;
  hex: string;
  reference: string; // Cultural reference e.g. "Tabaco Habano"
}

export interface ProductionSpecs {
  resolution: string;
  fileFormats: string[];
  printingTechniques: string[];
  specialConsiderations: string;
}

export interface DesignVariant {
  variantName: string;
  designType: 'Minimalist' | 'Statement' | 'Pattern' | 'Crossover' | 'Standard' | 'Premium';
  collectionCategory: 'Core Collection' | 'Expanded Collection';
  placement: string;
  dimensions: string;
  visualConcept: string;
  typography: {
    text: string;
    style: string;
    effects: string;
  };
  colorPalette: ColorInfo[];
  commercialStrategy: {
    targetMarket: string;
    pricingTier: string;
    keySellingPoints: string[];
    salesChannels: string[];
  };
  wowFactor: string;
  productionSpecs: ProductionSpecs;
  niche: {
    persona: string;
    painPoints: string;
    emotionalTriggers: string;
  };
  imagePrompt: string; // Midjourney V6
}

export interface MarketSegment {
  designName: string;
  audience: string;
}

export interface GlobalStrategy {
  collectionName: string;
  subtitle: string;
  marketSegmentation: MarketSegment[];
  pricingArchitecture: {
    structure: string;
    justification: string;
    margin: string;
  };
  productionRoadmap: {
    phase1: string;
    phase2: string;
    phase3: string;
  };
  brandVoice: {
    tagline: string;
    tone: string;
    values: string;
  };
  productExtensions: string[];
  visualGuidelines: string;
}

// Keeping these for legacy support if needed, but the main focus is the new structure
export interface VideoScript {
  conceptName: string;
  script: any[];
  cta: string;
}
export interface SocialPost {
  platform: string;
  mainContent: string;
  hashtags: string[];
}
export interface ProductInfo {
  seoTitle: string;
  description: string;
}

export interface GeneratedContent {
  designs: DesignVariant[]; // Array of 6 designs
  globalStrategy: GlobalStrategy;
  // Optional extras kept for app stability
  videoScripts?: VideoScript[];
  socialMedia?: SocialPost[];
  productDescription?: ProductInfo;
}