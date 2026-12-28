import type { RootState } from "@/app/store";
import type { PlayerState } from "./types";

/**
 * Базовый селектор — достаёт весь срез player из RootState.
 * Используется как основа для остальных селекторов.
 */
export const selectPlayer = (state: RootState): PlayerState => state.player;
/**
 * Селектор статуса воспроизведения.
 */
export const selectStatus = (state: RootState) => selectPlayer(state).status;
/**
 * Селектор: играет ли сейчас трек.
 * Удобно для UI (кнопка Play/Pause).
 */
export const selectIsPlaying = (state: RootState) => selectPlayer(state).status === 'playing';
/**
 * Селектор текущей позиции в секундах.
 */
export const selectCurrentTime = (state: RootState) => selectPlayer(state).currentTime;
/**
 * Селектор длительности трека в секундах.
 */
export const selectDuration = (state: RootState) => selectPlayer(state).duration;
/**
 * Селектор прогресса в процентах (0..100).
 * Удобно для слайдера прогресса.
 */
export const selectProgressPercent = (state: RootState) => {
    const { currentTime, duration } = selectPlayer(state);
    if (duration === 0) return 0;
    return (currentTime / duration) * 100;
};
/**
 * Селектор громкости (0..1).
 */
export const selectVolume = (state: RootState) => selectPlayer(state).volume;
/**
 * Селектор mute.
 */
export const selectMuted = (state: RootState) => selectPlayer(state).muted;
/**
 * Селектор ID текущего трека.
 */
export const selectCurrentTrackId = (state: RootState) => selectPlayer(state).currentTrackId;
/**
 * Селектор очереди.
 */
export const selectQueue = (state: RootState) => selectPlayer(state).queue;
/**
 * Селектор индекса текущего трека в очереди.
 */
export const selectCurrentIndex = (state: RootState) => selectPlayer(state).currentIndex;
/**
 * Селектор перемотки
 */
export const selectSeekRequested = (state: RootState) => selectPlayer(state).seekRequested;