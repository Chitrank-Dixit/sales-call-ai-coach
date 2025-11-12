
import React from 'react';
import { AnalysisResult } from '../types';
import Transcript from './Transcript';
import SentimentGraph from './SentimentGraph';
import CoachingCard from './CoachingCard';

interface DashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ result, onReset }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-content-100">Analysis Dashboard</h2>
        <button
          onClick={onReset}
          className="bg-brand-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Analyze Another Call
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Transcript entries={result.transcript} />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <SentimentGraph data={result.sentimentTimeline} />
          <CoachingCard data={result.coachingCard} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
