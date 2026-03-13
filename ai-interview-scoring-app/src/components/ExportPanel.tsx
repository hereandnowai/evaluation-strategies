import React from 'react';
import { Download, FileJson } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { CandidateInfo } from './CandidateForm';
import { calculateAllCategoryAverages, calculateWeightedScore, getRecommendation } from '../utils/scoreCalculator';
import type { CategoryScores } from '../utils/scoreCalculator';

// Extend jsPDF to quiet TypeScript errors about autotable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

interface ExportPanelProps {
  info: CandidateInfo;
  scores: CategoryScores;
  notes: { strengths: string; concerns: string; additional: string };
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ info, scores, notes }) => {
  const handleExportJSON = () => {
    const finalScore = calculateWeightedScore(scores);
    const recommendation = getRecommendation(finalScore);
    const averages = calculateAllCategoryAverages(scores);
    
    const exportData = {
      candidate: info,
      score: {
        total: finalScore,
        recommendation: recommendation?.label,
        categories: averages
      },
      rawScores: scores,
      notes
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", `evaluation_${info.name.replace(/\s+/g, '_') || 'candidate'}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const finalScore = calculateWeightedScore(scores);
    const recommendation = getRecommendation(finalScore);
    const averages = calculateAllCategoryAverages(scores);
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(31, 41, 55); // surface-800
    doc.text('AI Engineer Interview Evaluation', 14, 22);
    
    // Candidate Info
    doc.setFontSize(11);
    doc.setTextColor(75, 85, 99); // surface-600
    doc.text(`Candidate: ${info.name || 'Not specified'}`, 14, 40);
    doc.text(`Position: ${info.position || 'Not specified'}`, 14, 47);
    doc.text(`Interviewer: ${info.interviewer || 'Not specified'}`, 120, 40);
    doc.text(`Date: ${info.date || 'Not specified'}`, 120, 47);
    
    // Divider
    doc.setDrawColor(229, 231, 235); // surface-200
    doc.line(14, 55, 196, 55);
    
    // Final Score
    doc.setFontSize(14);
    doc.setTextColor(17, 24, 39); // surface-900
    doc.text('Final Recommendation', 14, 70);
    
    doc.setFontSize(24);
    if (recommendation) {
      // Very basic color mapping for PDF
      if (finalScore >= 3.5) doc.setTextColor(34, 197, 94); // Green
      else if (finalScore >= 2.5) doc.setTextColor(245, 158, 11); // Yellow
      else doc.setTextColor(239, 68, 68); // Red
    }
    
    doc.text(`${finalScore.toFixed(1)} / 5.0 — ${recommendation?.label || 'Incomplete'}`, 14, 82);
    doc.setTextColor(17, 24, 39); // Reset to dark
    
    // Category Breakdown Table
    doc.text('Category Breakdown', 14, 105);
    
    const tableBody = averages.map(a => [
      a.categoryName,
      `${(a.weight * 100)}%`,
      a.average > 0 ? a.average.toFixed(1) : 'Not Scored',
      a.weightedScore.toFixed(2)
    ]);
    
    doc.autoTable({
      startY: 110,
      head: [['Category', 'Weight', 'Score (1-5)', 'Weighted Contribution']],
      body: tableBody,
      theme: 'grid',
      headStyles: { fillColor: [99, 102, 241], textColor: 255 }, // Primary color
      styles: { fontSize: 10, cellPadding: 5 }
    });
    
    // Notes Section
    const finalY = (doc as any).lastAutoTable.finalY + 15;
    
    doc.setFontSize(14);
    doc.text('Interviewer Notes', 14, finalY);
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Top Strengths:', 14, finalY + 10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99);
    
    // Handle text wrapping for notes
    const splitStrengths = doc.splitTextToSize(notes.strengths || 'None noted.', 180);
    doc.text(splitStrengths, 14, finalY + 17);
    
    const strengthsHeight = splitStrengths.length * 6;
    
    doc.setTextColor(17, 24, 39);
    doc.setFont('helvetica', 'bold');
    doc.text('Key Concerns:', 14, finalY + 20 + strengthsHeight);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99);
    
    const splitConcerns = doc.splitTextToSize(notes.concerns || 'None noted.', 180);
    doc.text(splitConcerns, 14, finalY + 27 + strengthsHeight);
    
    const concernsHeight = splitConcerns.length * 6;
    
    doc.setTextColor(17, 24, 39);
    doc.setFont('helvetica', 'bold');
    doc.text('Additional Notes:', 14, finalY + 30 + strengthsHeight + concernsHeight);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99);
    
    const splitAdditional = doc.splitTextToSize(notes.additional || 'None noted.', 180);
    doc.text(splitAdditional, 14, finalY + 37 + strengthsHeight + concernsHeight);
    
    // Footer Credit
    const pageHeight = doc.internal.pageSize.height;
    doc.setFontSize(8);
    doc.setTextColor(156, 163, 175);
    doc.text('Designed and Built by Ruthran Raghavan, Chief AI Scientist at HERE AND NOW AI', 14, pageHeight - 10);
    
    doc.save(`evaluation_${info.name.replace(/\s+/g, '_') || 'candidate'}.pdf`);
  };

  return (
    <div className="flex flex-wrap gap-4 mt-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
      <button 
        onClick={handleExportPDF}
        className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary-500/20"
      >
        <Download className="w-4 h-4" />
        Export PDF Report
      </button>
      
      <button 
        onClick={handleExportJSON}
        className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-surface-800 text-surface-700 dark:text-surface-200 hover:bg-surface-50 dark:hover:bg-surface-700 border border-surface-200 dark:border-surface-700 font-medium rounded-xl transition-colors shadow-sm"
      >
        <FileJson className="w-4 h-4" />
        Export JSON Data
      </button>
    </div>
  );
};
