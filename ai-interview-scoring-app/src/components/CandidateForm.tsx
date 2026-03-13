import React from 'react';
import { User, Briefcase, Calendar, Clock } from 'lucide-react';
import { positions, type Position } from '../data/scoringConfig';

export interface CandidateInfo {
  name: string;
  position: Position | '';
  interviewer: string;
  date: string;
}

interface CandidateFormProps {
  info: CandidateInfo;
  onChange: (info: CandidateInfo) => void;
}

export const CandidateForm: React.FC<CandidateFormProps> = ({ info, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onChange({
      ...info,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <User className="w-5 h-5 text-primary-500" />
        Candidate Information
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-surface-600 dark:text-surface-300">
            Candidate Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-surface-400" />
            </div>
            <input
              type="text"
              id="name"
              name="name"
              value={info.name}
              onChange={handleChange}
              className="block w-full pl-10 pr-3 py-2.5 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors dark:text-white"
              placeholder="e.g. Jane Doe"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="position" className="text-sm font-medium text-surface-600 dark:text-surface-300">
            Position
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Briefcase className="h-4 w-4 text-surface-400" />
            </div>
            <select
              id="position"
              name="position"
              value={info.position}
              onChange={handleChange}
              className="block w-full pl-10 pr-10 py-2.5 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none dark:text-white"
            >
              <option value="" disabled>Select a position</option>
              {positions.map(pos => (
                <option key={pos} value={pos}>{pos}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-surface-400">▼</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="interviewer" className="text-sm font-medium text-surface-600 dark:text-surface-300">
            Interviewer Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Clock className="h-4 w-4 text-surface-400" />
            </div>
            <input
              type="text"
              id="interviewer"
              name="interviewer"
              value={info.interviewer}
              onChange={handleChange}
              className="block w-full pl-10 pr-3 py-2.5 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors dark:text-white"
              placeholder="Your Name"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="date" className="text-sm font-medium text-surface-600 dark:text-surface-300">
            Interview Date
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-4 w-4 text-surface-400" />
            </div>
            <input
              type="date"
              id="date"
              name="date"
              value={info.date}
              onChange={handleChange}
              className="block w-full pl-10 pr-3 py-2.5 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors dark:text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
