import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PlayerStatus, PlayerState } from "./types";
import { initialPlayerState } from "./initialState";

/**
 * Redux slice плеера.
 *
 * createSlice автоматически:
 * - создаёт action creators для каждого reducer'а
 * - генерирует типы action'ов
 * - позволяет писать "мутирующий" код (Immer под капотом)
 */
const playerSlice = createSlice({
    name: 'player',
    initialState: initialPlayerState,
    reducers: {
        /**
         * Установить текущий трек и очередь.
         * Вызывается, когда пользователь выбирает трек из списка.
         */
        setTrack(
            state,
            action: PayloadAction<{ trackId: string; queue: string[]; index: number }>
        )  {
            const { trackId, queue, index } = action.payload;
            state.currentTrackId = trackId;
            state.status = 'loading';
            state.currentTime = 0;
            state.duration = 0;
            state.currentIndex = index;
            state.queue = queue;
        },
        /**
         * Установить статус воспроизведения.
         * Используется аудио-движком при событиях play/pause/ended/error.
         */
        setStatus(state, action: PayloadAction<PlayerStatus>) {
            state.status = action.payload;
        },
        /**
         * Обновить текущую позицию (в секундах).
         * Вызывается на событии timeupdate аудио-элемента.
         */
        setCurrentTime(state, action: PayloadAction<number>) {
            state.currentTime = action.payload;
        },
        /**
         * Установить длительность трека (в секундах).
         * Вызывается на событии loadedmetadata.
         */
        setDuration(state, action: PayloadAction<number>) {
            state.duration = action.payload;
        },
        /**
         * Установить громкость (0..1).
         */
        setVolume(state, action: PayloadAction<number>) {
            state.volume = action.payload;
        },
        /**
         * Переключить mute.
         */
        toggleMute(state) {
            state.muted = !state.muted;
        },
        /**
         * Перейти к следующему треку в очереди.
         * Если достигли конца — остаёмся на последнем.
         */
        nextTrack(state) {
            if (state.currentIndex < state.queue.length - 1) {
                state.currentIndex += 1;
                state.currentTrackId = state.queue[state.currentIndex];
                state.currentTime = 0;
                state.duration = 0;
            }
        },
        /**
         * Перейти к предыдущему треку.
         * Если в начале — остаёмся на первом.
         */
        prevTrack(state) {
            if (state.currentIndex > 0) {
                state.currentIndex -= 1;
                state.currentTrackId = state.queue[state.currentIndex];
                state.currentTime = 0;
                state.duration = 0; 
            }
        },
        /**
         * Сбросить состояние плеера к начальному.
         */
        resetPlayer() {
            return initialPlayerState;
        },
        /**
         * Запросить перемотку.
         * UI диспатчит при движении слайдера.
         */
        seek(state, action: PayloadAction<number>)  {
            // Клампим в диапазон 0..duration
            const time = Math.max(0, Math.min(action.payload, state.duration));
            state.seekRequested = time;
            state.currentTime = time; // оптимистично обновляем UI
        },
        /**
         * Сбросить запрос перемотки.
         * Хук диспатчит после применения seek к аудио.
         */
        clearSeekRequest(state) {
            state.seekRequested = null;
        }

    },
});

/**
 * Action creators — экспортируем для использования в компонентах и thunk'ах.
 */
export const {
    setTrack,
    setStatus,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleMute,
    nextTrack,
    prevTrack,
    resetPlayer,
    seek,
    clearSeekRequest,
} = playerSlice.actions;

/**
 * Reducer — передаём в configureStore.
 */
export const playerReducer = playerSlice.reducer;