import React, { useState } from 'react';
import { type ScoringCategory } from '../data/scoringConfig';
import { ScoreSlider } from './ScoreSlider';
import { calculateCategoryAverage } from '../utils/scoreCalculator';
import { ChevronDown, ChevronUp, Info, Activity } from 'lucide-react';

interface CategoryCardProps {
  category: ScoringCategory;
  scores: { [subId: string]: number };
  onScoreChange: (subId: string, value: number) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, scores, onScoreChange }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  // Create a wrapper object matching the expected format for calculation
  const categoryScoresWrapper = { [category.id]: scores };
  const average = calculateCategoryAverage(category.id, categoryScoresWrapper);
  
  return (
    <div className="glass-card rounded-2xl overflow-hidden shadow-sm transition-all duration-300 border border-surface-200 dark:border-surface-700 mb-6 group">
      {/* Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer bg-white/50 dark:bg-surface-800/50 hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
              {category.name}
            </h3>
            <span className="px-2.5 py-1 text-xs font-semibold bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 rounded-full border border-primary-200 dark:border-primary-800/50">
              Wait: {(category.weight * 100)}%
            </span>
          </div>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            {category.description}
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          {average > 0 && (
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs text-surface-400">Avg Score</span>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
                {average.toFixed(1)}
              </span>
            </div>
          )}
          <button 
            type="button"
            className="p-2 rounded-full hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors text-surface-500"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      <div className={`transition-all duration-500 ease-in-out origin-top ${isExpanded ? 'opacity-100 max-h-[2000px]' : 'opacity-0 max-h-0'}`}>
        <div className="p-6 border-t border-surface-200 dark:border-surface-700">
          
          {/* Sub Criteria */}
          <div className="space-y-6">
            {category.subCriteria.map(subItem => (
              <div key={subItem.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pl-4 border-l-2 border-surface-200 dark:border-surface-700 group-hover:border-primary-300 transition-colors">
                <div className="lg:col-span-7">
                  <p className="text-sm font-medium text-surface-800 dark:text-surface-200">
                    {subItem.label}
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <ScoreSlider 
                    value={scores[subItem.id] || 0} 
                    onChange={(val) => onScoreChange(subItem.id, val)}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Guidance Section */}
          <div className="mt-8 bg-surface-50 dark:bg-surface-800/80 rounded-xl p-5 border border-surface-200 dark:border-surface-700">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-surface-500 mb-4">
              <Info className="w-4 h-4" /> Scoring Guidance
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {[5, 4, 3, 2, 1].map(score => {
                const key = `score${score}` as keyof typeof category.guidance;
                return (
                  <div key={score} className="space-y-1">
                    <div className="text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 shadow-sm text-surface-600 dark:text-surface-300">
                      {score}
                    </div>
                    <p className="text-[11px] leading-relaxed text-surface-600 dark:text-surface-400">
                      {category.guidance[key]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
