import React, { useState, useEffect } from 'react';
import { CandidateForm } from './components/CandidateForm';
import type { CandidateInfo } from './components/CandidateForm';
import { ScoringTable } from './components/ScoringTable';
import { FinalScorePanel } from './components/FinalScorePanel';
import { ExportPanel } from './components/ExportPanel';
import type { CategoryScores } from './utils/scoreCalculator';
import { BrainCircuit, Moon, Sun } from 'lucide-react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check system preference or saved preference
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') ||
             window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [candidateInfo, setCandidateInfo] = useState<CandidateInfo>({
    name: '',
    position: '',
    interviewer: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [scores, setScores] = useState<CategoryScores>({});
  
  const [notes, setNotes] = useState({
    strengths: '',
    concerns: '',
    additional: ''
  });

  useEffect(() => {
    // Apply dark mode class to html element
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      // Set a CSS variable that can be used by JS (like the PDF exporter)
      document.documentElement.style.setProperty('--theme-mode', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty('--theme-mode', 'light');
    }
  }, [isDarkMode]);

  const handleScoreChange = (categoryId: string, subId: string, value: number) => {
    setScores(prev => ({
      ...prev,
      [categoryId]: {
        ...(prev[categoryId] || {}),
        [subId]: value
      }
    }));
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNotes(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-primary-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-surface-950/80 backdrop-blur-md border-b border-surface-200 dark:border-surface-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary-600 text-white p-2 rounded-xl">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-surface-900 dark:text-white hidden sm:block">
              AI Engineer Interview Evaluation
            </h1>
            <h1 className="text-xl font-bold text-surface-900 dark:text-white sm:hidden">
              AI Evaluation
            </h1>
          </div>
          
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-full hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors text-surface-600 dark:text-surface-300"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Candidate Info Section */}
        <section>
          <CandidateForm info={candidateInfo} onChange={setCandidateInfo} />
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Left Column: Scoring Table */}
          <div className="xl:col-span-8 order-2 xl:order-1">
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">Evaluation Categories</h2>
              <ScoringTable scores={scores} onScoreChange={handleScoreChange} />
            </section>

            {/* Notes Section */}
            <section className="glass-card rounded-2xl p-6 sm:p-8 shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both border border-surface-200 dark:border-surface-700">
              <h2 className="text-xl font-semibold mb-6 text-surface-900 dark:text-white">Interviewer Notes</h2>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="strengths" className="block text-sm font-medium text-success dark:text-success-light mb-2">
                    Top Strengths
                  </label>
                  <textarea
                    id="strengths"
                    name="strengths"
                    rows={3}
                    value={notes.strengths}
                    onChange={handleNotesChange}
                    className="block w-full p-3 bg-white dark:bg-surface-900 border border-success/30 dark:border-success/20 rounded-xl focus:ring-2 focus:ring-success/50 focus:border-success/50 transition-colors dark:text-white resize-y"
                    placeholder="E.g., Exceptional understanding of RAG architectures. Clean, production-ready code."
                  />
                </div>
                
                <div>
                  <label htmlFor="concerns" className="block text-sm font-medium text-danger dark:text-danger-light mb-2">
                    Key Concerns
                  </label>
                  <textarea
                    id="concerns"
                    name="concerns"
                    rows={3}
                    value={notes.concerns}
                    onChange={handleNotesChange}
                    className="block w-full p-3 bg-white dark:bg-surface-900 border border-danger/30 dark:border-danger/20 rounded-xl focus:ring-2 focus:ring-danger/50 focus:border-danger/50 transition-colors dark:text-white resize-y"
                    placeholder="E.g., Limited experience with graph databases. Struggled explaining agent tool usage."
                  />
                </div>
                
                <div>
                  <label htmlFor="additional" className="block text-sm font-medium text-surface-600 dark:text-surface-300 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    id="additional"
                    name="additional"
                    rows={3}
                    value={notes.additional}
                    onChange={handleNotesChange}
                    className="block w-full p-3 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors dark:text-white resize-y"
                    placeholder="Any other observations..."
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Results Panel */}
          <div className="xl:col-span-4 order-1 xl:order-2">
            <div className="sticky top-24">
              <FinalScorePanel scores={scores} />
              
              <div className="mt-6">
                <ExportPanel info={candidateInfo} scores={scores} notes={notes} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-20 border-t border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-surface-500 dark:text-surface-400">
            Designed, Built, Developed and Maintained by{' '}
            <strong className="font-semibold text-surface-900 dark:text-white">Ruthran Raghavan</strong>,{' '}
            Chief AI Scientist at{' '}
            <strong className="font-semibold text-surface-900 dark:text-white">HERE AND NOW AI - Artificial Intelligence Research Institute</strong>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
