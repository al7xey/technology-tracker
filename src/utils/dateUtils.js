/**
 * Утилиты для работы с датами в формате DD.MM.YYYY
 */

/**
 * Конвертирует дату из формата YYYY-MM-DD (input type="date") в DD.MM.YYYY
 * Также поддерживает формат DD.MM.YYYY для обратной совместимости
 */
export const formatDateToDisplay = (dateString) => {
  if (!dateString) return '';
  
  try {
    // Если уже в формате DD.MM.YYYY, возвращаем как есть
    if (/^\d{2}\.\d{2}\.\d{4}$/.test(dateString)) {
      return dateString;
    }
    
    // Пытаемся распарсить как YYYY-MM-DD
    const date = new Date(dateString + 'T00:00:00');
    if (isNaN(date.getTime())) return '';
    
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}.${month}.${year}`;
  } catch (e) {
    return '';
  }
};

/**
 * Конвертирует дату из формата DD.MM.YYYY в YYYY-MM-DD (для input type="date")
 * Также поддерживает формат YYYY-MM-DD для обратной совместимости
 */
export const parseDateFromDisplay = (dateString) => {
  if (!dateString) return '';
  
  try {
    // Если уже в формате YYYY-MM-DD, возвращаем как есть
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return dateString;
    }
    
    // Убираем все пробелы и проверяем формат DD.MM.YYYY
    const cleaned = dateString.trim().replace(/\s+/g, '');
    const parts = cleaned.split('.');
    
    if (parts.length !== 3) return '';
    
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);
    
    // Валидация
    if (isNaN(day) || isNaN(month) || isNaN(year)) return '';
    if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2100) {
      return '';
    }
    
    const date = new Date(year, month - 1, day);
    if (isNaN(date.getTime())) return '';
    
    // Проверяем, что дата корректна (например, 31.02 не существует)
    if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
      return '';
    }
    
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  } catch (e) {
    return '';
  }
};

/**
 * Форматирует дату для отображения в формате DD.MM.YYYY
 */
export const formatDate = (date) => {
  if (!date) return '';
  
  try {
    const d = date instanceof Date ? date : new Date(date);
    if (isNaN(d.getTime())) return '';
    
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    
    return `${day}.${month}.${year}`;
  } catch (e) {
    return '';
  }
};

