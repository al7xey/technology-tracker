import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import notify from './Notification';
import './Header.css';

const Header = () => {
  const { roadmap, exportRoadmap, clearRoadmap, darkMode, toggleDarkMode } = useRoadmap();

  const handleExport = () => {
    const exportData = exportRoadmap();
    if (!exportData) {
      notify('Нет загруженной дорожной карты для экспорта', 'warning');
      return;
    }

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `roadmap-${roadmap.title.toLowerCase().replace(/\s+/g, '-')}-export.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notify('Дорожная карта успешно экспортирована', 'success');
  };

  const handleClear = () => {
    if (window.confirm('Вы уверены, что хотите очистить все данные? Это действие нельзя отменить.')) {
      clearRoadmap();
      notify('Все данные очищены', 'info');
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">Technology Tracker</h1>
        {roadmap && (
          <div className="header-info">
            <div className="header-actions">
              <button 
                onClick={toggleDarkMode} 
                className="btn btn-theme" 
                title={darkMode ? 'Переключить на светлую тему' : 'Переключить на темную тему'}
                aria-label={darkMode ? 'Переключить на светлую тему' : 'Переключить на темную тему'}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button onClick={handleExport} className="btn btn-export">
                Экспорт
              </button>
              <button onClick={handleClear} className="btn btn-clear">
                Очистить
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

