import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import RoadmapCard from './RoadmapCard';
import SearchAndFilter from './SearchAndFilter';
import './RoadmapGrid.css';

const RoadmapGrid = () => {
  const { roadmap, getItemData } = useRoadmap();
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (!roadmap || !roadmap.items) {
      setFilteredItems([]);
      return;
    }

    let items = roadmap.items;

    // Фильтр по статусу
    if (statusFilter !== 'all') {
      items = items.filter(item => {
        const itemData = getItemData(item.id);
        return itemData.status === statusFilter;
      });
    }

    // Поиск
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item => {
        const titleMatch = item.title.toLowerCase().includes(query);
        const descMatch = item.description?.toLowerCase().includes(query);
        return titleMatch || descMatch;
      });
    }

    setFilteredItems(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roadmap, searchQuery, statusFilter]);

  if (!roadmap || !roadmap.items) {
    return null;
  }

  return (
    <div className="roadmap-grid-container">
      <SearchAndFilter
        onSearch={setSearchQuery}
        onFilterChange={setStatusFilter}
      />
      
      {filteredItems.length === 0 ? (
        <div className="empty-filter-results">
          <p>Ничего не найдено</p>
          <span>Попробуйте изменить параметры поиска или фильтра</span>
        </div>
      ) : (
        <div className="roadmap-grid">
          {filteredItems.map((item) => {
            const itemData = getItemData(item.id);
            return (
              <RoadmapCard
                key={item.id}
                item={item}
                status={itemData.status}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RoadmapGrid;

