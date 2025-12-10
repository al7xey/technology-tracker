import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoadmap } from '../context/RoadmapContext';
import notify from '../components/Notification';
import DateInput from '../components/DateInput';
import { formatDateToDisplay, parseDateFromDisplay } from '../utils/dateUtils';
import './DetailPage.css';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roadmap, getItemData, updateItemData } = useRoadmap();
  const [item, setItem] = useState(null);
  const [itemData, setItemData] = useState(null);
  const [note, setNote] = useState('');
  const [deadline, setDeadline] = useState('');

  useEffect(() => {
    if (!roadmap || !roadmap.items) {
      navigate('/', { replace: true });
      return;
    }

    const foundItem = roadmap.items.find(i => i.id === id);
    if (!foundItem) {
      navigate('/', { replace: true });
      return;
    }

    setItem(foundItem);
    const data = getItemData(id);
    setItemData(data);
    setNote(data.note || '');
    // Преобразуем deadline в формат YYYY-MM-DD если он в формате DD.MM.YYYY
    if (data.deadline) {
      const parsed = parseDateFromDisplay(data.deadline);
      setDeadline(parsed || data.deadline);
    } else {
      setDeadline('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, roadmap, navigate]);

  const handleStatusChange = (newStatus) => {
    if (!itemData) return;
    const updatedData = { ...itemData, status: newStatus };
    setItemData(updatedData);
    updateItemData(id, updatedData);
    
    const statusMessages = {
      'not_started': 'Статус изменен на "Не начато"',
      'in_progress': 'Статус изменен на "В работе"',
      'completed': 'Поздравляем! Пункт выполнен'
    };
    notify(statusMessages[newStatus] || 'Статус обновлен', 'success');
  };

  const handleNoteChange = (e) => {
    if (!itemData) return;
    const newNote = e.target.value;
    setNote(newNote);
    const updatedData = { ...itemData, note: newNote };
    setItemData(updatedData);
    updateItemData(id, updatedData);
  };

  const handleDeadlineChange = (e) => {
    if (!itemData) return;
    const newDeadline = e.target.value;
    setDeadline(newDeadline);
    // Сохраняем в формате YYYY-MM-DD для совместимости
    const updatedData = { ...itemData, deadline: newDeadline || null };
    setItemData(updatedData);
    updateItemData(id, updatedData);
  };

  const handleDeleteNote = () => {
    if (!itemData) return;
    if (window.confirm('Вы уверены, что хотите удалить заметку?')) {
      setNote('');
      const updatedData = { ...itemData, note: '' };
      setItemData(updatedData);
      updateItemData(id, updatedData);
      notify('Заметка удалена', 'info');
    }
  };

  if (!item) {
    return null;
  }

  return (
    <div className="detail-page">
      <button onClick={() => navigate('/')} className="btn-back">
        ← Назад к карте
      </button>

      <div className="detail-content">
        <div className="detail-header">
          <h1 className="detail-title">{item.title}</h1>
          <div className="status-selector">
            <button
              className={`status-btn status-not-started ${itemData?.status === 'not_started' ? 'active' : ''}`}
              onClick={() => handleStatusChange('not_started')}
            >
              ○ Не начато
            </button>
            <button
              className={`status-btn status-in-progress ${itemData?.status === 'in_progress' ? 'active' : ''}`}
              onClick={() => handleStatusChange('in_progress')}
            >
              ⟳ В работе
            </button>
            <button
              className={`status-btn status-completed ${itemData?.status === 'completed' ? 'active' : ''}`}
              onClick={() => handleStatusChange('completed')}
            >
              ✓ Выполнено
            </button>
          </div>
        </div>

        {item.description && (
          <div className="detail-section">
            <h2 className="section-title">Описание</h2>
            <p className="section-content">{item.description}</p>
          </div>
        )}

        {item.links && item.links.length > 0 && (
          <div className="detail-section">
            <h2 className="section-title">Полезные ссылки</h2>
            <ul className="links-list">
              {item.links.map((link, index) => (
                <li key={`${item.id}-link-${index}-${link.slice(0, 20)}`}>
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-item"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="detail-section">
          <div className="section-header">
            <h2 className="section-title">Мои заметки</h2>
            {note && (
              <button onClick={handleDeleteNote} className="btn-delete-note">
                Удалить заметку
              </button>
            )}
          </div>
          <textarea
            className="note-textarea"
            placeholder="Добавьте свои заметки, конспекты, полезные команды или ссылки..."
            value={note}
            onChange={handleNoteChange}
            rows={8}
          />
        </div>

        <div className="detail-section">
          <h2 className="section-title">Планирование</h2>
          <div className="deadline-section">
            <label htmlFor="deadline" className="deadline-label">
              Желаемая дата завершения:
            </label>
            <DateInput
              id="deadline"
              className="deadline-input"
              value={deadline}
              onChange={handleDeadlineChange}
              placeholder="ДД.ММ.ГГГГ"
            />
            {deadline && (
              <p className="deadline-info">
                Запланировано на: {formatDateToDisplay(deadline)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;

