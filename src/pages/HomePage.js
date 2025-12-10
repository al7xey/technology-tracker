import React, { useState } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import RoadmapGrid from '../components/RoadmapGrid';
import FileUploader from '../components/FileUploader';
import RoadmapCreator from '../components/RoadmapCreator';
import Statistics from '../components/Statistics';
import ProgressVisualization from '../components/ProgressVisualization';
import './HomePage.css';

const HomePage = () => {
  const { roadmap } = useRoadmap();
  const [showCreator, setShowCreator] = useState(false);

  return (
    <div className="home-page">
      {!roadmap ? (
        <div className="empty-state">
          <div className="empty-state-content">
            <div className="welcome-icon">🚀</div>
            <h2>Добро пожаловать в Technology Tracker!</h2>
            <p>Создайте свою дорожную карту или загрузите готовую из JSON файла</p>
            <div className="action-buttons">
              <button onClick={() => setShowCreator(true)} className="btn-create">
                ✨ Создать дорожную карту
              </button>
              <FileUploader />
            </div>
            <div className="example-section">
              <p className="example-text">Пример структуры JSON файла:</p>
              <pre className="example-json">
{`{
  "title": "React Roadmap",
  "description": "Дорожная карта изучения React",
  "items": [
    {
      "id": "1",
      "title": "Основы JSX",
      "description": "Изучение синтаксиса JSX",
      "links": ["https://react.dev"]
    }
  ]
}`}
              </pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="roadmap-container">
          <div className="roadmap-header">
            <div>
              <h2>{roadmap.title}</h2>
              {roadmap.description && (
                <p className="roadmap-description">{roadmap.description}</p>
              )}
            </div>
            <div className="header-actions-top">
              <button onClick={() => setShowCreator(true)} className="btn btn-create-small">
                + Создать новую
              </button>
              <FileUploader />
            </div>
          </div>
          <ProgressVisualization />
          <Statistics />
          <RoadmapGrid />
        </div>
      )}
      
      {showCreator && (
        <RoadmapCreator onClose={() => setShowCreator(false)} />
      )}
    </div>
  );
};

export default HomePage;

