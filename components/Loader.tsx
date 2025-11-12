
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-base-100 bg-opacity-80 flex flex-col justify-center items-center z-50">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-primary"></div>
      <p className="mt-4 text-lg text-content-100 font-semibold">AI is analyzing your call...</p>
      <p className="text-sm text-content-200">This might take a moment.</p>
    </div>
  );
};

export default Loader;
