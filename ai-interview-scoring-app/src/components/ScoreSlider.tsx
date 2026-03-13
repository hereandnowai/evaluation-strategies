import React from 'react';
import { getScoreLabel, getScoreColor } from '../utils/scoreCalculator';
import { Info } from 'lucide-react';

interface ScoreSliderProps {
  value: number;
  onChange: (val: number) => void;
  label?: string;
}

export const ScoreSlider: React.FC<ScoreSliderProps> = ({ value, onChange, label }) => {
  const scores = [1, 2, 3, 4, 5];
  
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{label}</span>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full" 
            style={{ 
              backgroundColor: value > 0 ? getScoreColor(value) + '20' : 'transparent',
              color: value > 0 ? getScoreColor(value) : 'var(--color-surface-400)'
            }}>
            {getScoreLabel(value)}
          </span>
        </div>
      )}
      
      <div className="flex bg-surface-100 dark:bg-surface-800 p-1 rounded-xl">
        {scores.map((score) => {
          const isSelected = value === score;
          const scoreColor = getScoreColor(score);
          
          return (
            <button
              key={score}
              type="button"
              onClick={() => onChange(score)}
              className={`
                flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 score-btn
                ${isSelected 
                  ? 'shadow-sm text-white' 
                  : 'text-surface-500 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'}
              `}
              style={isSelected ? { backgroundColor: scoreColor } : {}}
              title={getScoreLabel(score)}
            >
              {score}
            </button>
          );
        })}
      </div>
    </div>
  );
};
