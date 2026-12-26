/**
 * Форматирует секунды в строку MM:SS.
 *
 * Примеры:
 * - 0     → "0:00"
 * - 65    → "1:05"
 * - 3725  → "62:05" (часы не добавляем, пока не нужно)
 * - NaN   → "0:00"
 */
export const formatTime = (seconds: number): string => {
    // Защита от NaN, Infinity, отрицательных значений
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';

    /**  
     * Секунды
     * 
     * -> Отбрасываем дробную часть.
    */
    const totalSeconds = Math.floor(seconds);
    /**
     * Минуты. 
     * 
     * -> totalSeconds / 60. Вычисляем количество минут
     * -> Отбрасываем дробную часть
     */
    const minutes = Math.floor(totalSeconds / 60);
    /**
     * Cекунды в пределах минуты
     * 
     * -> Вычисляем остаток
     */
    const secs = totalSeconds % 60;

    // padStart(2, '0') — добавляет ведущий ноль: 5 → "05"
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}