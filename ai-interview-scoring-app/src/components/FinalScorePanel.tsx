import React from 'react';
import { 
  getRecommendation, 
  calculateAllCategoryAverages, 
  calculateWeightedScore,
  type CategoryScores 
} from '../utils/scoreCalculator';
import { Target, TrendingUp } from 'lucide-react';

interface FinalScorePanelProps {
  scores: CategoryScores;
}

export const FinalScorePanel: React.FC<FinalScorePanelProps> = ({ scores }) => {
  const averages = calculateAllCategoryAverages(scores);
  const finalScore = calculateWeightedScore(scores);
  const recommendation = getRecommendation(finalScore);

  // Check if we have enough data to show a meaningful chart
  const hasScores = averages.some(a => a.scoredCount > 0);

  return (
    <div className="glass-card rounded-2xl p-6 shadow-sm h-full flex flex-col border border-surface-200 dark:border-surface-700 animate-in fade-in slide-in-from-right-8 duration-700 delay-300 fill-mode-both">
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Target className="w-5 h-5 text-primary-500" />
        Evaluation Results
      </h2>
      
      {!hasScores ? (
        <div className="flex-1 flex flex-col items-center justify-center text-surface-400 dark:text-surface-500 py-12">
          <TrendingUp className="w-12 h-12 mb-3 opacity-50" />
          <p className="text-sm">Score categories to see results</p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-center mb-8">
            <div className="relative">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-surface-100 dark:text-surface-800"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke={recommendation?.color || '#6366f1'}
                  strokeWidth="8"
                  strokeDasharray={`${(finalScore / 5) * 440} 440`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-surface-900 dark:text-white">
                  {finalScore.toFixed(1)}
                </span>
                <span className="text-xs font-semibold text-surface-500 uppercase tracking-widest mt-1">
                  Out of 5
                </span>
              </div>
            </div>
          </div>

          {recommendation && (
            <div 
              className="mb-8 p-4 rounded-xl flex items-center justify-center gap-3 shadow-sm transition-all duration-300"
              style={{ 
                backgroundColor: `var(--theme-mode) === 'dark' ? ${recommendation.darkBgColor} : ${recommendation.bgColor}`, 
                borderColor: `var(--theme-mode) === 'dark' ? ${recommendation.darkBorderColor} : ${recommendation.borderColor}`,
                borderWidth: '1px'
              }}
            >
              <span className="text-2xl">{recommendation.emoji}</span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider block opacity-70" style={{ color: recommendation.color }}>
                  Recommendation
                </span>
                <h3 className="text-xl font-black mt-0.5" style={{ color: recommendation.color }}>
                  {recommendation.label}
                </h3>
              </div>
            </div>
          )}

          <div className="flex-1 w-full mt-4 bg-white/50 dark:bg-surface-900/50 rounded-xl border border-surface-100 dark:border-surface-800 p-4">
            <h4 className="text-sm font-semibold text-surface-800 dark:text-surface-200 border-b border-surface-200 dark:border-surface-700 pb-2 mb-4">
              Category Breakdown
            </h4>
            
            <div className="space-y-4">
              {averages.map(a => (
                <div key={a.categoryId} className="group">
                  <div className="flex justify-between items-center text-sm mb-1">
                    <span className="text-surface-600 dark:text-surface-400 group-hover:text-surface-900 dark:group-hover:text-white transition-colors flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${a.average > 0 ? 'bg-primary-500' : 'bg-surface-300 dark:bg-surface-700'}`}></div>
                      {a.categoryName} <span className="opacity-50 text-[10px]">({a.weight * 100}%)</span>
                    </span>
                    <span className={`font-semibold ${a.average > 0 ? 'text-surface-900 dark:text-white' : 'text-surface-400'}`}>
                      {a.average > 0 ? a.average.toFixed(1) : '—'}
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-2 w-full bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${(a.average / 5) * 100}%`,
                        backgroundColor: recommendation?.color || 'var(--color-primary-500)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
