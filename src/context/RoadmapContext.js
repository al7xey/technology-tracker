import React, { createContext, useContext, useState, useEffect } from 'react';

const RoadmapContext = createContext();

export const useRoadmap = () => {
  const context = useContext(RoadmapContext);
  if (!context) {
    throw new Error('useRoadmap must be used within a RoadmapProvider');
  }
  return context;
};

export const RoadmapProvider = ({ children }) => {
  const [roadmap, setRoadmap] = useState(null);
  const [userData, setUserData] = useState({});
  const [darkMode, setDarkMode] = useState(() => {
    // Проверяем сохраненную тему
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    // Если тема не сохранена, используем системную предпочтение
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return false;
    }
    // По умолчанию темная тема
    return true;
  });

  // Загрузка данных из localStorage при монтировании
  useEffect(() => {
    const savedRoadmap = localStorage.getItem('roadmap');
    const savedUserData = localStorage.getItem('userData');
    
    if (savedRoadmap) {
      try {
        setRoadmap(JSON.parse(savedRoadmap));
      } catch (e) {
        console.error('Ошибка загрузки дорожной карты из localStorage:', e);
      }
    }
    
    if (savedUserData) {
      try {
        setUserData(JSON.parse(savedUserData));
      } catch (e) {
        console.error('Ошибка загрузки пользовательских данных из localStorage:', e);
      }
    }
  }, []);

  // Сохранение roadmap в localStorage при изменении
  useEffect(() => {
    if (roadmap) {
      localStorage.setItem('roadmap', JSON.stringify(roadmap));
    }
  }, [roadmap]);

  // Сохранение userData в localStorage при изменении
  useEffect(() => {
    if (Object.keys(userData).length > 0 || roadmap) {
      localStorage.setItem('userData', JSON.stringify(userData));
    }
  }, [userData, roadmap]);

  // Сохранение темы
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Слушатель изменения системной темы (только если пользователь не выбрал тему вручную)
  useEffect(() => {
    if (!localStorage.getItem('darkMode')) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
      const handleChange = (e) => {
        setDarkMode(!e.matches);
      };
      
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, []);

  const loadRoadmap = (roadmapData) => {
    setRoadmap(roadmapData);
    // Инициализируем пустые данные для новых пунктов
    setUserData(prevUserData => {
      const newUserData = { ...prevUserData };
      if (roadmapData && roadmapData.items) {
        roadmapData.items.forEach(item => {
          if (!newUserData[item.id]) {
            newUserData[item.id] = {
              status: 'not_started',
              note: '',
              deadline: null
            };
          }
        });
      }
      return newUserData;
    });
  };

  const updateItemData = (itemId, data) => {
    setUserData(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        ...data
      }
    }));
  };

  const getItemData = (itemId) => {
    return userData[itemId] || {
      status: 'not_started',
      note: '',
      deadline: null
    };
  };

  const calculateProgress = () => {
    if (!roadmap || !roadmap.items || roadmap.items.length === 0) {
      return 0;
    }

    const completedCount = roadmap.items.filter(item => {
      const data = getItemData(item.id);
      return data.status === 'completed';
    }).length;

    return Math.round((completedCount / roadmap.items.length) * 100);
  };

  const exportRoadmap = () => {
    if (!roadmap) {
      return null;
    }

    const exportData = {
      ...roadmap,
      userData: userData
    };

    return exportData;
  };

  const clearRoadmap = () => {
    setRoadmap(null);
    setUserData({});
    localStorage.removeItem('roadmap');
    localStorage.removeItem('userData');
  };

  const createRoadmap = (title, description) => {
    const newRoadmap = {
      title,
      description: description || '',
      items: []
    };
    setRoadmap(newRoadmap);
    setUserData({});
  };

  const addItem = (item) => {
    if (!roadmap) return;
    
    const newItem = {
      id: item.id || `item-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`,
      title: item.title,
      description: item.description || '',
      links: item.links || []
    };

    setRoadmap(prev => ({
      ...prev,
      items: [...(prev.items || []), newItem]
    }));

    // Инициализируем данные для нового пункта
    updateItemData(newItem.id, {
      status: 'not_started',
      note: '',
      deadline: null
    });
  };

  const updateItem = (itemId, updatedItem) => {
    if (!roadmap) return;
    
    setRoadmap(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === itemId ? { ...item, ...updatedItem } : item
      )
    }));
  };

  const deleteItem = (itemId) => {
    if (!roadmap) return;
    
    setRoadmap(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));

    // Удаляем пользовательские данные для этого пункта
    setUserData(prev => {
      const newData = { ...prev };
      delete newData[itemId];
      return newData;
    });
  };

  const getStatistics = () => {
    if (!roadmap || !roadmap.items) {
      return {
        total: 0,
        completed: 0,
        inProgress: 0,
        notStarted: 0
      };
    }

    const stats = {
      total: roadmap.items.length,
      completed: 0,
      inProgress: 0,
      notStarted: 0
    };

    roadmap.items.forEach(item => {
      const data = getItemData(item.id);
      if (data.status === 'completed') stats.completed++;
      else if (data.status === 'in_progress') stats.inProgress++;
      else stats.notStarted++;
    });

    return stats;
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const value = {
    roadmap,
    userData,
    darkMode,
    loadRoadmap,
    createRoadmap,
    addItem,
    updateItem,
    deleteItem,
    updateItemData,
    getItemData,
    calculateProgress,
    exportRoadmap,
    clearRoadmap,
    getStatistics,
    toggleDarkMode
  };

  return (
    <RoadmapContext.Provider value={value}>
      {children}
    </RoadmapContext.Provider>
  );
};

