
import React from 'react';
import { TranscriptEntry } from '../types';

interface TranscriptProps {
  entries: TranscriptEntry[];
}

const SpeakerAvatar: React.FC<{ speaker: string }> = ({ speaker }) => {
  const isSpeakerA = speaker.toLowerCase().includes('a');
  const bgColor = isSpeakerA ? 'bg-indigo-500' : 'bg-emerald-500';
  const initial = isSpeakerA ? 'P' : 'S'; // Prospect vs Salesperson
  
  return (
    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-white ${bgColor}`}>
      {initial}
    </div>
  );
};


const Transcript: React.FC<TranscriptProps> = ({ entries }) => {
  const formatTimestamp = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="bg-base-200 rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-content-100">Call Transcript</h3>
      <div className="h-[600px] overflow-y-auto pr-4 space-y-4">
        {entries.map((entry, index) => (
          <div key={index} className="flex items-start gap-4">
             <SpeakerAvatar speaker={entry.speaker} />
            <div className="flex-1">
              <div className="flex items-baseline justify-between">
                <p className="font-bold text-content-100">
                  {entry.speaker.replace('Speaker A', 'Prospect').replace('Speaker B', 'Salesperson')}
                </p>
                <span className="text-xs text-content-200">{formatTimestamp(entry.timestamp)}</span>
              </div>
              <p className="text-content-200 mt-1">{entry.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transcript;
