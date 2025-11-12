
import React from 'react';
import { CoachingCardData } from '../types';
import { ThumbsUpIcon, ThumbsDownIcon } from './icons';

interface CoachingCardProps {
  data: CoachingCardData;
}

const CoachingCard: React.FC<CoachingCardProps> = ({ data }) => {
  return (
    <div className="bg-base-200 rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-content-100">AI Coaching Card</h3>
      <div className="space-y-6">
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <ThumbsUpIcon className="w-6 h-6 text-brand-secondary" />
            <h4 className="text-lg font-semibold text-brand-secondary">What Went Well</h4>
          </div>
          <ul className="list-disc list-inside space-y-2 text-content-200">
            {data.didWell.map((point, index) => <li key={index}>{point}</li>)}
          </ul>
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <ThumbsDownIcon className="w-6 h-6 text-yellow-400" />
            <h4 className="text-lg font-semibold text-yellow-400">Missed Opportunities</h4>
          </div>
          <ul className="list-disc list-inside space-y-2 text-content-200">
            {data.missedOpportunities.map((point, index) => <li key={index}>{point}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CoachingCard;
