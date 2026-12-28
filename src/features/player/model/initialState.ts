import type { PlayerState } from "./types";

/**
 * Начальное состояние плеера.
 *
 * Вынесено в отдельный файл, чтобы:
 * 1. Использовать в slice и в тестах
 * 2. Легко сбросить состояние (reset)
 */
export const initialPlayerState: PlayerState = {
    currentTrackId: null,
    status: 'idle',
    currentTime: 0,
    duration: 0,
    volume: 0.8,
    muted: false,
    queue: [],
    currentIndex: -1,
    seekRequested: null,
}