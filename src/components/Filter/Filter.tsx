import React from 'react';
import { FilterType } from '../../types/todo';
import './Filter.css';

interface FilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export const Filter: React.FC<FilterProps> = ({ currentFilter, onFilterChange }) => {
  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Выполненные' }
  ];

  return (
    <div className="filter">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`filter__button ${currentFilter === key ? 'filter__button--active' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};