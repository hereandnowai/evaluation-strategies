import { scoringCategories, recommendationThresholds, type RecommendationThreshold } from '../data/scoringConfig';

export interface CategoryScores {
  [categoryId: string]: {
    [subCriteriaId: string]: number;
  };
}

export interface CategoryAverage {
  categoryId: string;
  categoryName: string;
  average: number;
  weight: number;
  weightedScore: number;
  scoredCount: number;
  totalCount: number;
}

export function calculateCategoryAverage(
  categoryId: string,
  scores: CategoryScores
): number {
  const category = scoringCategories.find(c => c.id === categoryId);
  if (!category) return 0;

  const categoryScores = scores[categoryId] || {};
  const values = Object.values(categoryScores).filter(v => v > 0);
  if (values.length === 0) return 0;

  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

export function calculateAllCategoryAverages(scores: CategoryScores): CategoryAverage[] {
  return scoringCategories.map(category => {
    const average = calculateCategoryAverage(category.id, scores);
    const categoryScores = scores[category.id] || {};
    const scoredCount = Object.values(categoryScores).filter(v => v > 0).length;

    return {
      categoryId: category.id,
      categoryName: category.name,
      average: Math.round(average * 100) / 100,
      weight: category.weight,
      weightedScore: Math.round(average * category.weight * 100) / 100,
      scoredCount,
      totalCount: category.subCriteria.length,
    };
  });
}

export function calculateWeightedScore(scores: CategoryScores): number {
  const averages = calculateAllCategoryAverages(scores);
  const hasAnyScores = averages.some(a => a.scoredCount > 0);
  if (!hasAnyScores) return 0;

  const totalWeighted = averages.reduce((sum, a) => sum + a.weightedScore, 0);
  return Math.round(totalWeighted * 100) / 100;
}

export function getRecommendation(score: number): RecommendationThreshold | null {
  if (score === 0) return null;
  return recommendationThresholds.find(t => score >= t.min && score <= t.max) || null;
}

export function getScoreLabel(score: number): string {
  if (score === 0) return 'Not Scored';
  if (score === 1) return 'No Evidence';
  if (score === 2) return 'Below Expectations';
  if (score === 3) return 'Meets Expectations';
  if (score === 4) return 'Exceeds Expectations';
  if (score === 5) return 'Exceptional';
  return '';
}

export function getScoreColor(score: number): string {
  if (score <= 1) return '#ef4444';
  if (score <= 2) return '#f97316';
  if (score <= 3) return '#f59e0b';
  if (score <= 4) return '#22c55e';
  return '#10b981';
}
