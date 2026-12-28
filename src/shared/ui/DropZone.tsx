import { useState, type ReactNode, type DragEvent } from 'react';

interface DropZoneProps {
    /** Колбэк, вызывается при drop файлов */
    onFilesDropped: (files: File[]) => void;
    /** Дочерние элементы (оборачиваемая область) */
    children: ReactNode;
    /** Принимаемые типы (для фильтрации на drop) */
    accept?: string;
}

/**
 * Зона drag & drop.
 *
 * Чистый UI-компонент:
 * - НЕ знает о Redux
 * - НЕ знает о треках
 * - Только ловит drop и передаёт File[] наверх
 *
 * Переиспользуется в любой фиче (player, video, ...).
 */
export const DropZone = ({
    onFilesDropped,
    children,
    accept,
}: DropZoneProps) => {
    // isDragging — локальное состояние для подсветки.
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        // preventDefault обязателен, чтобы drop сработал
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
   
        const files = e.dataTransfer.files;
        if (!files || files.length === 0) return;

        // Превращаем FileList в File[]
        let fileArray: File[] = Array.from(files);

        // Фильтрация по accept (если задан)
        if (accept) {
            fileArray = fileArray.filter((file) => matchesAccept(file, accept));
        }

        onFilesDropped(fileArray);
    };

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
                position: 'relative',
                outline: isDragging ? '2px dashed #1677ff' : 'none',
                outlineOffset: isDragging ? -8 : 0,
                transition: 'outline 0.2s',
            }}
        >
            {children}
        </div>
    );
};

/**
 * Проверяет, подходит ли файл под accept-фильтр.
 *
 * Поддерживает:
 * - "audio/*" — любой аудио-тип
 * - ".mp3" — расширение
 * - "audio/mpeg" — конкретный MIME
 *
 * Упрощённая версия (без полного парсинга accept).
 */
const matchesAccept = (file: File, accept: string): boolean => {
    const acceptList = accept.split(',').map((s) => s.trim());

    return acceptList.some((pattern) => {
        // MIME-тип: "audio/*" или "audio/mpeg"
        if (pattern.includes('/')) {
            if (pattern.endsWith('/*')) {
                // "audio/*" → проверяем префикс
                const prefix = pattern.slice(0, -1); // "audio/"
                return file.type.startsWith(prefix);
            }
            // "audio/mpeg" → точное совпадение
            return file.type === pattern;
        }

        // Расширение: ".mp3"
        if (pattern.startsWith('.')) {
            return file.name.toLowerCase().endsWith(pattern.toLowerCase());
        }

        return false;
    });
};
