import React, { useState } from 'react';
import './SearchAndFilter.css';

const SearchAndFilter = ({ onSearch, onFilterChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleFilterChange = (status) => {
    setFilterStatus(status);
    onFilterChange(status);
  };

  return (
    <div className="search-filter-bar">
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Поиск по названию или описанию..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="search-input"
        />
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery('');
              onSearch('');
            }}
            className="clear-search"
          >
            ×
          </button>
        )}
      </div>
      
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          Все
        </button>
        <button
          className={`filter-btn ${filterStatus === 'not_started' ? 'active' : ''}`}
          onClick={() => handleFilterChange('not_started')}
        >
          Не начато
        </button>
        <button
          className={`filter-btn ${filterStatus === 'in_progress' ? 'active' : ''}`}
          onClick={() => handleFilterChange('in_progress')}
        >
          В работе
        </button>
        <button
          className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`}
          onClick={() => handleFilterChange('completed')}
        >
          Выполнено
        </button>
      </div>
    </div>
  );
};

export default SearchAndFilter;

