
import React from 'react';
import type { CampaignSuggestion } from '../types';
import { SectionCard } from './SectionCard';

// Simple SVG Icons defined within the component for brevity
const SummaryIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
);
const CreativeIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>
);
const KeywordIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" /></svg>
);
const AudienceIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
);


interface ResultsDisplayProps {
  results: CampaignSuggestion;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-10 animate-fade-in">
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      `}</style>
      <div className="lg:col-span-2">
        <SectionCard title="Business Summary" icon={<SummaryIcon />}>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{results.businessSummary}</p>
        </SectionCard>
      </div>

      <SectionCard title="Ad Creatives" icon={<CreativeIcon />}>
        <div className="space-y-6">
          {results.adCreatives.map((creative, index) => (
            <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-100 dark:bg-gray-900/50">
              <h4 className="font-semibold text-purple-600 dark:text-purple-300">{creative.headline}</h4>
              <p className="text-sm mt-1">{creative.description}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Keyword Suggestions" icon={<KeywordIcon />}>
        <div className="flex flex-wrap gap-2">
          {results.keywords.map((keyword, index) => (
            <span key={index} className="bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200 text-sm font-medium px-3 py-1 rounded-full">
              {keyword}
            </span>
          ))}
        </div>
      </SectionCard>

      <div className="lg:col-span-2">
         <SectionCard title="Audience Targeting Suggestions" icon={<AudienceIcon />}>
            <ul className="space-y-3 list-disc list-inside">
                {results.audienceSuggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                ))}
            </ul>
        </SectionCard>
      </div>
    </div>
  );
};
