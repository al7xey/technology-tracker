import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Установка начальной темы с учетом системных предпочтений
const savedDarkMode = localStorage.getItem('darkMode');
let isDark = true; // По умолчанию темная тема

if (savedDarkMode !== null) {
  isDark = JSON.parse(savedDarkMode);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
  isDark = false;
}

document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

