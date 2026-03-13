import React from 'react';
import { scoringCategories } from '../data/scoringConfig';
import { CategoryCard } from './CategoryCard';
import { type CategoryScores } from '../utils/scoreCalculator';

interface ScoringTableProps {
  scores: CategoryScores;
  onScoreChange: (categoryId: string, subId: string, value: number) => void;
}

export const ScoringTable: React.FC<ScoringTableProps> = ({ scores, onScoreChange }) => {
  return (
    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 fill-mode-both">
      {scoringCategories.map((category, index) => (
        <CategoryCard 
          key={category.id} 
          category={category} 
          scores={scores[category.id] || {}} 
          onScoreChange={(subId, value) => onScoreChange(category.id, subId, value)} 
        />
      ))}
    </div>
  );
};
