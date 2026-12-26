import type { Track } from "./types";

/**
 * Состояние среза track.
 *
 * `tracks` — словарь по ID для быстрого доступа. ПИЗДЕЦ, КАК СЛОЖНО ПОНЯТЬ!!!!)))))
 * `order` — массив ID в порядке отображения (порядок в списке).
 */
export interface TrackState {
    tracks: Record<string, Track>;
    order: string[];
}

/**
 * Тестовый трек.
 *
 * Файл лежит в public/test.mp3 — Vite раздаёт его по пути /test.mp3.
 * Положи любой mp3 в public/ с именем test.mp3.
 */
const testTrack: Track = {
    id: 'track-1',
    title: 'Test Track',
    artist: 'Unknown',
    url: '/test.mp3',
    kind: 'audio',
};

export const initialTrackState: TrackState = {
    // [testTrack.id]: testTrack — вычисляемый ключ (computed property). 
    // Ключом становится значение testTrack.id ('track-1').
    tracks: {
        [testTrack.id]: testTrack,
    },
    order: [testTrack.id],
};