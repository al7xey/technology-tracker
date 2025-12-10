import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RoadmapCard.css';

const RoadmapCard = ({ item, status }) => {
  const navigate = useNavigate();

  const getStatusConfig = (status) => {
    switch (status) {
      case 'completed':
        return {
          className: 'status-completed',
          icon: '✓',
          label: 'Выполнено'
        };
      case 'in_progress':
        return {
          className: 'status-in-progress',
          icon: '⟳',
          label: 'В работе'
        };
      default:
        return {
          className: 'status-not-started',
          icon: '○',
          label: 'Не начато'
        };
    }
  };

  const statusConfig = getStatusConfig(status);

  const handleClick = () => {
    navigate(`/item/${item.id}`);
  };

  return (
    <div
      className={`roadmap-card ${statusConfig.className}`}
      onClick={handleClick}
    >
      <div className="card-header">
        <span className="status-icon">{statusConfig.icon}</span>
        <span className="status-label">{statusConfig.label}</span>
      </div>
      <h3 className="card-title">{item.title}</h3>
      {item.description && (
        <p className="card-description">{item.description}</p>
      )}
      {item.links && item.links.length > 0 && (
        <div className="card-links">
          <span className="links-count">{item.links.length} ссылок</span>
        </div>
      )}
    </div>
  );
};

export default RoadmapCard;

