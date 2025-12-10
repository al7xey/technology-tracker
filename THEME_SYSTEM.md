# Система тем (Theme System)

## Обзор

Проект использует CSS-переменные для реализации светлой и темной тем с поддержкой системных предпочтений пользователя.

## Структура

### CSS Переменные

Все цвета и стили определены в `src/index.css` через CSS-переменные:

```css
:root {
  /* Темная тема (по умолчанию) */
  --bg-primary: #050509;
  --text-primary: #ececf1;
  /* ... */
}

[data-theme="light"] {
  /* Светлая тема */
  --bg-primary: #ffffff;
  --text-primary: #202123;
  /* ... */
}

[data-theme="dark"] {
  /* Явное определение темной темы */
  /* ... */
}
```

### Использование в компонентах

Все компоненты используют CSS-переменные вместо хардкода цветов:

```css
.component {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}
```

## Доступность (A11y)

### Focus States

Все интерактивные элементы имеют видимые focus states:

```css
button:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}
```

### Контрастность

Цвета проверены на соответствие WCAG AA:
- Текст на фоне: минимум 4.5:1
- Крупный текст: минимум 3:1
- Интерактивные элементы: четкие границы

### Reduced Motion

Поддержка `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Системные предпочтения

Приложение автоматически определяет системную тему через `prefers-color-scheme`:

```javascript
// В RoadmapContext.js
const [darkMode, setDarkMode] = useState(() => {
  const saved = localStorage.getItem('darkMode');
  if (saved !== null) {
    return JSON.parse(saved);
  }
  // Используем системную тему
  if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    return false;
  }
  return true;
});
```

## Переключение темы

Тема переключается через кнопку в Header:

```javascript
const toggleDarkMode = () => {
  setDarkMode(prev => !prev);
};
```

Тема сохраняется в `localStorage` и применяется при следующей загрузке.

## Design Tokens

### Цвета

- **Background**: `--bg-primary`, `--bg-secondary`, `--bg-tertiary`, `--bg-card`, `--bg-hover`
- **Text**: `--text-primary`, `--text-secondary`, `--text-tertiary`, `--text-disabled`
- **Borders**: `--border-color`, `--border-hover`, `--border-focus`
- **Semantic**: `--primary-color`, `--success-color`, `--warning-color`, `--danger-color`, `--info-color`

### Spacing & Sizing

- **Radius**: `--radius-sm` (6px), `--radius` (8px), `--radius-lg` (12px)
- **Shadows**: `--shadow-sm`, `--shadow`, `--shadow-lg`, `--shadow-xl`
- **Transitions**: `--transition`, `--transition-fast`, `--transition-slow`

## Best Practices

1. **Всегда используйте CSS-переменные** вместо хардкода цветов
2. **Проверяйте контрастность** при добавлении новых цветов
3. **Добавляйте focus states** для всех интерактивных элементов
4. **Тестируйте обе темы** перед коммитом
5. **Используйте semantic цвета** (`--primary-color`, `--success-color` и т.д.)

## Миграция компонентов

При добавлении нового компонента:

1. Используйте CSS-переменные из `index.css`
2. Добавьте `:focus-visible` состояния
3. Проверьте работу в обеих темах
4. Убедитесь в достаточной контрастности

## Отладка

Для проверки темы в DevTools:

```javascript
// Переключить тему
document.documentElement.setAttribute('data-theme', 'light');
document.documentElement.setAttribute('data-theme', 'dark');

// Проверить текущую тему
getComputedStyle(document.documentElement).getPropertyValue('--bg-primary');
```

