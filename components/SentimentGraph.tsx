import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SentimentDataPoint } from '../types';

interface SentimentGraphProps {
  data: SentimentDataPoint[];
}

const SentimentGraph: React.FC<SentimentGraphProps> = ({ data }) => {
  // Fix: Removed check for and destructuring from `window.Recharts`.
  // The recharts components are already imported directly from the package,
  // which resolves the TypeScript error and follows modern JavaScript module practices.
  return (
    <div className="bg-base-200 rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-content-100">Prospect Engagement Timeline</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 20,
              left: -10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
            <XAxis dataKey="time" unit="s" stroke="#D1D5DB" />
            <YAxis domain={[0, 10]} stroke="#D1D5DB" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#374151',
                border: '1px solid #4B5563',
                color: '#F9FAFB'
              }}
              labelStyle={{ color: '#D1D5DB' }}
            />
            <Legend />
            <Line type="monotone" dataKey="engagement" stroke="#4F46E5" strokeWidth={2} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SentimentGraph;
