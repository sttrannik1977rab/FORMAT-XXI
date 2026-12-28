import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Playlist } from "./types";
import { initialPlaylistState } from "./initialState";


/**
 * Slice сущности playlist.
 */
const playlistSlice = createSlice({
    name: 'playlist',
    initialState: initialPlaylistState,
    reducers: {
        /**
         * Создать новый плейлист.
         *
         * ID генерируется автоматически (crypto.randomUUID).
         * crypto.randomUUID() — встроенная функция браузера для генерации UUID. 
         * Уникальный ID без зависимостей.
         * Пользователь вводит только имя.
         */
        createPlaylist: (
            state, 
            action: PayloadAction<{ name: string }>,
        ) => {
            const id = crypto.randomUUID();
            const playlist: Playlist = {
                id,
                name: action.payload.name.trim(),
                trackIds: [],
            };
            state.playlists[id] = playlist;
            state.order.push(id);
        },

        /**
         * Удалить плейлист.
         */
        deletePlaylist: (state, action: PayloadAction<string>) => {
            const id = action.payload;
            delete state.playlists[id];
            state.order = state.order.filter((pid) => pid !== id)
        },

        /**
         * Переименовать плейлист.
         */
        renamePlaylist: (
            state, 
            action: PayloadAction<{ id: string, name: string }>,
        ) => {
            const { id, name } = action.payload;
            const playlist = state.playlists[id];
            if (playlist) {
                playlist.name = name.trim();
            }
        },

        /**
         * Добавить трек в плейлист.
         *
         * Если трек уже есть — не добавляем (защита от дублей).
         */
        addTrackToPlaylist: (
            state,
            action: PayloadAction<{ playlistId: string, trackId: string }>,
        ) => {
            const { playlistId, trackId } = action.payload;
            const playlist = state.playlists[playlistId];
            if (!playlist) return;
            if (playlist.trackIds.includes(trackId)) return;
            playlist.trackIds.push(trackId);
        },

        /**
         * Удалить трек из плейлиста.
         */
        removeTrackFromPlaylist: (
            state,
            action: PayloadAction<{ playlistId: string; trackId: string }>,
        ) => {
            const { playlistId, trackId } = action.payload;
            const playlist = state.playlists[playlistId];
            if (!playlist) return;
            playlist.trackIds = playlist.trackIds.filter((tid) => tid !== trackId)
        },
     },
});

export const {
    createPlaylist,
    deletePlaylist,
    renamePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
} = playlistSlice.actions;

export const playlistReducer = playlistSlice.reducer;