import React, { useState } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import notify from './Notification';
import './RoadmapCreator.css';

const RoadmapCreator = ({ onClose }) => {
  const { createRoadmap, addItem } = useRoadmap();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState([{ id: `temp-${Date.now()}-0`, title: '', description: '', links: '' }]);
  const [step, setStep] = useState(1);

  const handleAddItem = () => {
    setItems([...items, { id: `temp-${Date.now()}-${items.length}`, title: '', description: '', links: '' }]);
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setItems(updatedItems);
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      notify('Пожалуйста, введите название дорожной карты', 'warning');
      return;
    }

    if (step === 1) {
      if (items.some(item => !item.title.trim())) {
        notify('Пожалуйста, заполните название для всех пунктов', 'warning');
        return;
      }
      setStep(2);
    } else {
      const roadmapItems = items.map((item, index) => ({
        id: `item-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 11)}`,
        title: item.title.trim(),
        description: item.description.trim(),
        links: item.links.trim() ? item.links.split(',').map(link => link.trim()).filter(Boolean) : []
      }));

      createRoadmap(title.trim(), description.trim());
      roadmapItems.forEach(item => addItem(item));
      notify('Дорожная карта успешно создана!', 'success');
      onClose();
    }
  };

  return (
    <div className="roadmap-creator-overlay" onClick={onClose}>
      <div className="roadmap-creator-modal" onClick={(e) => e.stopPropagation()}>
        <div className="creator-header">
          <h2>Создать дорожную карту</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="creator-content">
          {step === 1 ? (
            <>
              <div className="form-group">
                <label>Название дорожной карты *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Например: React Roadmap"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Описание</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Краткое описание дорожной карты..."
                  className="form-textarea"
                  rows="3"
                />
              </div>

              <div className="items-section">
                <div className="items-header">
                  <h3>Пункты дорожной карты</h3>
                  <button type="button" onClick={handleAddItem} className="btn-add-item">
                    + Добавить пункт
                  </button>
                </div>

                {items.map((item, index) => (
                  <div key={item.id} className="item-form">
                    <div className="item-header">
                      <span className="item-number">#{index + 1}</span>
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(index)}
                          className="btn-remove-item"
                        >
                          Удалить
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleItemChange(index, 'title', e.target.value)}
                      placeholder="Название пункта *"
                      className="form-input"
                    />
                    <textarea
                      value={item.description}
                      onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                      placeholder="Описание пункта"
                      className="form-textarea"
                      rows="2"
                    />
                    <input
                      type="text"
                      value={item.links}
                      onChange={(e) => handleItemChange(index, 'links', e.target.value)}
                      placeholder="Ссылки (через запятую)"
                      className="form-input"
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="preview-section">
              <h3>Предпросмотр</h3>
              <div className="preview-card">
                <h4>{title}</h4>
                {description && <p>{description}</p>}
                <div className="preview-items">
                  {items.map((item, index) => (
                    <div key={item.id} className="preview-item">
                      <strong>{index + 1}. {item.title}</strong>
                      {item.description && <p>{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="creator-footer">
          {step === 2 && (
            <button onClick={() => setStep(1)} className="btn btn-secondary">
              Назад
            </button>
          )}
          <button onClick={handleSubmit} className="btn btn-primary">
            {step === 1 ? 'Далее' : 'Создать'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoadmapCreator;

