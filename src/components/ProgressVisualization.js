import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import './ProgressVisualization.css';

const ProgressVisualization = () => {
  const { roadmap, getItemData, getStatistics } = useRoadmap();
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const stats = getStatistics();
  const progress = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  useEffect(() => {
    // Анимация прогресса
    const duration = 1000;
    const startTime = Date.now();
    const startProgress = animatedProgress;
    const targetProgress = progress;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progressRatio = Math.min(elapsed / duration, 1);
      const easeOutCubic = 1 - Math.pow(1 - progressRatio, 3);
      const currentProgress = startProgress + (targetProgress - startProgress) * easeOutCubic;
      
      setAnimatedProgress(Math.round(currentProgress));

      if (progressRatio < 1) {
        requestAnimationFrame(animate);
      }
    };

    if (progress !== animatedProgress) {
      requestAnimationFrame(animate);
    }
  }, [progress]);

  if (!roadmap || stats.total === 0) {
    return null;
  }

  const circumference = 2 * Math.PI * 45; // радиус 45
  const offset = circumference - (animatedProgress / 100) * circumference;

  return (
    <div className="progress-visualization">
      <div className="progress-circle-container">
        <svg className="progress-circle" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--primary-color)" />
              <stop offset="100%" stopColor="var(--accent-color)" />
            </linearGradient>
          </defs>
          {/* Фоновый круг */}
          <circle
            className="progress-circle-bg"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
          />
          {/* Прогресс круг */}
          <circle
            className="progress-circle-fill"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="progress-circle-content">
          <div className="progress-circle-value">{animatedProgress}%</div>
          <div className="progress-circle-label">Завершено</div>
        </div>
      </div>
      
      <div className="progress-breakdown">
        <div className="breakdown-item">
          <div className="breakdown-bar">
            <div 
              className="breakdown-fill breakdown-completed"
              style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
            />
          </div>
          <div className="breakdown-info">
            <span className="breakdown-label">Выполнено</span>
            <span className="breakdown-value">{stats.completed}</span>
          </div>
        </div>
        
        <div className="breakdown-item">
          <div className="breakdown-bar">
            <div 
              className="breakdown-fill breakdown-in-progress"
              style={{ width: `${stats.total > 0 ? (stats.inProgress / stats.total) * 100 : 0}%` }}
            />
          </div>
          <div className="breakdown-info">
            <span className="breakdown-label">В работе</span>
            <span className="breakdown-value">{stats.inProgress}</span>
          </div>
        </div>
        
        <div className="breakdown-item">
          <div className="breakdown-bar">
            <div 
              className="breakdown-fill breakdown-pending"
              style={{ width: `${stats.total > 0 ? (stats.notStarted / stats.total) * 100 : 0}%` }}
            />
          </div>
          <div className="breakdown-info">
            <span className="breakdown-label">Не начато</span>
            <span className="breakdown-value">{stats.notStarted}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressVisualization;

