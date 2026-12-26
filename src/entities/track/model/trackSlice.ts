import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Track } from "./types";
import { initialTrackState } from "./initialState";

/**
 * Slice сущности track.
 *
 * Пока только читает начальные треки. Позже добавим:
 * - addTrack (загрузка файлов)
 * - removeTrack
 * - updateTrack
 */
const trackSlice = createSlice({
    name: 'track',
    initialState: initialTrackState,
    reducers: {
        /**
         * Добавить трек в словарь и в порядок отображения.
         * Если трек с таким ID уже есть — заменяем.
         */
        addTrack: (state, action: PayloadAction<Track>) => {
            const track = action.payload;
            state.tracks[track.id] = track;
            // Добавляем в order, только если его там ещё нет
            if (!state.order.includes(track.id)) {
                state.order.push(track.id);
            }
        },
    },
});

export const { addTrack } = trackSlice.actions;
export const trackReducer = trackSlice.reducer;

