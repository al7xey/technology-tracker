import React, { useState, useEffect } from 'react';
import { formatDateToDisplay, parseDateFromDisplay } from '../utils/dateUtils';
import notify from './Notification';
import './DateInput.css';

const DateInput = ({ value, onChange, placeholder, id, className }) => {
  const [displayValue, setDisplayValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (value) {
      setDisplayValue(formatDateToDisplay(value));
    } else {
      setDisplayValue('');
    }
  }, [value]);

  const handleChange = (e) => {
    let input = e.target.value;
    
    // Удаляем все кроме цифр и точек
    input = input.replace(/[^\d.]/g, '');
    
    // Ограничиваем количество точек
    const dots = (input.match(/\./g) || []).length;
    if (dots > 2) {
      // Удаляем лишние точки
      const parts = input.split('.');
      input = parts.slice(0, 3).join('.');
    }
    
    // Автоматическое добавление точек
    let formatted = input;
    if (input.length > 2 && !input.includes('.')) {
      formatted = input.slice(0, 2) + '.' + input.slice(2);
    }
    if (formatted.length > 5 && formatted.split('.').length === 2) {
      const parts = formatted.split('.');
      if (parts[1] && parts[1].length > 2) {
        formatted = parts[0] + '.' + parts[1].slice(0, 2) + '.' + parts[1].slice(2, 6);
      }
    }
    
    // Ограничиваем длину
    if (formatted.length > 10) {
      formatted = formatted.slice(0, 10);
    }
    
    setDisplayValue(formatted);
    
    // Конвертируем в формат YYYY-MM-DD для хранения только если формат полный
    if (formatted.length === 10) {
      const parsed = parseDateFromDisplay(formatted);
      if (parsed && onChange) {
        onChange({ target: { value: parsed } });
      }
    } else if (onChange && formatted.length < 10) {
      // Промежуточное значение - не сохраняем
      onChange({ target: { value: '' } });
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Валидация при потере фокуса
    if (displayValue) {
      const parsed = parseDateFromDisplay(displayValue);
      if (parsed) {
        const formatted = formatDateToDisplay(parsed);
        setDisplayValue(formatted);
        if (onChange) {
          onChange({ target: { value: parsed } });
        }
      } else if (displayValue.length === 10) {
        // Если формат неверный, показываем ошибку и очищаем
        notify('Неверный формат даты. Используйте ДД.ММ.ГГГГ', 'error');
        setDisplayValue('');
        if (onChange) {
          onChange({ target: { value: '' } });
        }
      }
    } else if (value) {
      // Если поле пустое, но есть значение, форматируем его
      setDisplayValue(formatDateToDisplay(value));
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  return (
    <div className={`date-input-wrapper ${className || ''}`}>
      <input
        id={id}
        type="text"
        className="date-input"
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={handleFocus}
        placeholder={placeholder || "ДД.ММ.ГГГГ"}
        maxLength={10}
        inputMode="numeric"
      />
    </div>
  );
};

export default DateInput;

