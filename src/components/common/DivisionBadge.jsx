import React from 'react';
import { calculateDivision } from '../../services/weightRules';

export const DivisionBadge = ({ weight }) => {
  const division = calculateDivision(weight);

  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200 shadow-sm">
      <svg className="w-3.5 h-3.5 mr-1.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
      </svg>
      {division} ({weight ? `${weight} kg` : 'N/A'})
    </span>
  );
};