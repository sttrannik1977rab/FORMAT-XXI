import { configureStore } from "@reduxjs/toolkit";
import { playerReducer } from "@/features/player";
import { trackReducer } from "@/entities/track/model/trackSlice";
import { playlistReducer } from '@/entities/playlist'

/**
 * Корневой Redux store приложения
 * 
 * configureStore автоматически:
 *  - добавляет thunk middleware
 *  - включает Redux Devtools
 *  - добавляет проверки иммутабельности в dev-режиме
 * 
 * Сейчас reducer пучтой. По мере добавдения фич 
 * мы будкм добавлять сюда reducer'ы
 */

export const store = configureStore({
    reducer: {
        // Срез player. Ключ 'player' определяет,
        // по какому пути лежит состояние: state.player
        player: playerReducer,
        track: trackReducer,
        playlist: playlistReducer,
    },
});

/**
 * Тип всего состояния store.
 * Выводится автоматически из store, поэтому всегда актуален
 */
export type RootState = ReturnType<typeof store.getState>;

/**
 * Тип dispatch, который знает про thunk'и.
 * Используется в typed-хуках
 */
export type AppDispatch = typeof store.dispatch;