import React, { useRef } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import notify from './Notification';
import './FileUploader.css';

const FileUploader = () => {
  const { loadRoadmap } = useRoadmap();
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target.result;
        const roadmapData = JSON.parse(content);

        // Валидация структуры JSON
        if (!roadmapData.title || !roadmapData.items || !Array.isArray(roadmapData.items)) {
          throw new Error('Неверный формат файла. Ожидается объект с полями title и items (массив)');
        }

        // Валидация пунктов
        for (const item of roadmapData.items) {
          if (!item.id || !item.title) {
            throw new Error('Каждый пункт должен содержать id и title');
          }
        }

        loadRoadmap(roadmapData);
        notify('Дорожная карта успешно загружена!', 'success');
      } catch (error) {
        if (error instanceof SyntaxError) {
          notify('Ошибка: Файл не является валидным JSON. Проверьте синтаксис файла.', 'error');
        } else {
          notify(`Ошибка загрузки: ${error.message}`, 'error');
        }
        console.error('Ошибка загрузки файла:', error);
      }
    };

    reader.onerror = () => {
      notify('Ошибка чтения файла. Попробуйте еще раз.', 'error');
    };

    reader.readAsText(file);
    // Сброс input для возможности повторной загрузки того же файла
    event.target.value = '';
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="file-uploader">
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      <button onClick={handleButtonClick} className="btn-upload">
        Загрузить дорожную карту
      </button>
    </div>
  );
};

export default FileUploader;

