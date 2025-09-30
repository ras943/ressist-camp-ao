
export interface AdCreative {
  headline: string;
  description: string;
}

export interface CampaignSuggestion {
  businessSummary: string;
  adCreatives: AdCreative[];
  keywords: string[];
  audienceSuggestions: string[];
}

export type ApiState = 'idle' | 'loading' | 'success' | 'error';
