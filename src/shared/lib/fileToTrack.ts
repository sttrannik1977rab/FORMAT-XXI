import type { Track } from "@/entities/track";

/**
 * Превращает File в Track.
 *
 * - URL.createObjectURL(file) — создаёт временный URL вида blob:http://localhost:5173/abc-123 для воспроизведения.
 *   Живёт, пока вкладка открыта. Не сериализуется.
 * - id — генерируем из имени + размера + времени (простой уникальный ID).
 * - title — имя файла без расширения.
 */
export const fileToTrack = (file: File): Track => {
    // Имя без расширения: "song.mp3" → "song"
    const title = file.name.replace(/\.[^/.]+$/, '');

    return {
        id: `${file.name}-${file.size}-${file.lastModified}`,
        title,
        url: URL.createObjectURL(file),
        kind: 'audio',
    };
};