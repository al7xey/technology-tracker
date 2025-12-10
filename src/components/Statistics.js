import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import './Statistics.css';

const Statistics = () => {
  const { getStatistics, calculateProgress } = useRoadmap();
  const stats = getStatistics();
  const progress = calculateProgress();

  if (stats.total === 0) {
    return null;
  }

  return (
    <div className="statistics">
      <div className="stat-card stat-total">
        <div className="stat-icon">📊</div>
        <div className="stat-content">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Всего пунктов</div>
        </div>
      </div>
      
      <div className="stat-card stat-completed">
        <div className="stat-icon">✅</div>
        <div className="stat-content">
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-label">Выполнено</div>
        </div>
      </div>
      
      <div className="stat-card stat-progress">
        <div className="stat-icon">🔄</div>
        <div className="stat-content">
          <div className="stat-value">{stats.inProgress}</div>
          <div className="stat-label">В работе</div>
        </div>
      </div>
      
      <div className="stat-card stat-pending">
        <div className="stat-icon">⏳</div>
        <div className="stat-content">
          <div className="stat-value">{stats.notStarted}</div>
          <div className="stat-label">Не начато</div>
        </div>
      </div>
      
      <div className="stat-card stat-percentage">
        <div className="stat-icon">🎯</div>
        <div className="stat-content">
          <div className="stat-value">{progress}%</div>
          <div className="stat-label">Прогресс</div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;

