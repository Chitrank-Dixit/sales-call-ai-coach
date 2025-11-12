
import React from 'react';
import { BrainIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-base-200 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <BrainIcon className="h-8 w-8 text-brand-primary" />
            <h1 className="text-2xl font-bold text-content-100">
              Sales Call AI Coach
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
