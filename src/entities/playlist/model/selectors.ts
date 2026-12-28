import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { Playlist } from './types';
import { selectTracksMap } from '@/entities/track';
import type { Track } from '@/entities/track'

/**
 * 
 * @param state RootState - принимает весь state (все состояние Redux)
 * @returns state.playlist - срез (slice) 
 * 
 *  Это базовый селектор - основа для остальных селекторов
 */
export const selectPlaylistState = (state: RootState) => state.playlist;

/**
 * 
 * @param state 
 * @returns selectPlaylistState(state).playlists - словарь playlists 
 * (объект, где ключ — ID плейлиста, значение — сам плейлист).
 * 
 * Зачем нужен? 
 *  - O(1) доступ к плейлисту по ID (map[id]).
 *  - Используется в selectPlaylistById, selectIsTrackInPlaylist, selectPlaylistTracks.
 *  - Без него пришлось бы искать плейлист в массиве через .find() — O(n).
 */
export const selectPlaylistsMap = (state: RootState) =>
    selectPlaylistState(state).playlists;

/**
 * 
 * @param state 
 * @returns selectPlaylistState(state).order - массив order — порядок отображения плейлистов в UI.
 * 
 * Зачем нужен?
 * - Словарь playlists не гарантирует порядок (объекты в JS — неупорядоченные коллекции, 
 * хотя современные движки сохраняют порядок вставки, полагаться на это — плохая практика).
 * - order — явный порядок для UI.
 * - Используется в selectPlaylistList (мемоизированный селектор).
 */
export const selectPlaylistOrder = (state: RootState) =>
    selectPlaylistState(state).order;

/**
 * Мемоизированный список плейлистов в порядке отображения.
 * 
 * Входные селекторы: selectPlaylistsMap и selectPlaylistOrder.
 * Результат: берёт order (ID), для каждого ID достаёт плейлист из словаря playlists, 
 * возвращает массив Playlist[] в порядке order.
 * 
 * Мемоизация: если playlists и order не изменились — возвращает тот же массив (по ссылке).
 */
export const selectPlaylistList = createSelector(
    [selectPlaylistsMap, selectPlaylistOrder],
    (playlists, order): Playlist[] =>
        order.map((id) => playlists[id]).filter(Boolean) as Playlist[],
);

/**
 * Селектор плейлиста по ID. 
 * 
 * Он обращается к словарю плейлистов по ID. O(1).
 * 
 * @returns Playlist | undefined
 * Если плейлист найден — объект Playlist (с полем trackIds).
 * Если не найден — undefined.
 */
export const selectPlaylistById = (state: RootState, id: string) =>
    selectPlaylistsMap(state)[id];

/**
 * Селектор: есть ли трек в плейлисте.
 * 
 * @returns boolean
 */
export const selectIsTrackInPlaylist = (
    state: RootState,
    playlistId: string,
    trackId: string,
): boolean => {
    // Возвращает Playlist | undefined
    const playlist = selectPlaylistById(state, playlistId);
    // Проверяем наличие трека в найденном Playlist
    return playlist?.trackIds.includes(trackId) ?? false;
};

/**
 * Мемоизированный селектор треков плейлиста.
 *
 * Возвращает Track[] в порядке trackIds.
 * Фильтрует треки, которых нет в библиотеке.
 */
export const selectPlaylistTracks = createSelector(
    [
        selectPlaylistsMap,
        selectTracksMap,
        (_state: RootState, playlistId: string) => playlistId,
    ],
    (playlists, tracks, playlistId): Track[] => {
        const playlist = playlists[playlistId]
        if (!playlist) return []
        return playlist.trackIds
        .map((id) => tracks[id])
        .filter((t): t is Track => Boolean(t))
    },
);

/**
 * Мемоизированный селектор: плейлисты с флагом "трек уже в плейлисте".
 *
 * @param state RootState
 * @param trackId string — ID трека
 * @returns массив { playlist: Playlist; isInPlaylist: boolean }
 *
 * Зачем нужен?
 * - В компоненте AddToPlaylistButton нужно для каждого плейлиста знать,
 *   есть ли уже трек в нём.
 * - Один вызов useAppSelector — на верхнем уровне компонента.
 * - Внутри map — просто читаем isInPlaylist (без хуков).
 *
 * Мемоизация: если playlists и trackId не изменились — возвращает тот же массив.
 * 
 * Ф-я createSelector() передаёт в result function только результаты входных селекторов. 
 * Он не передаёт аргументы напрямую.
 */
export const selectPlaylistsWithTrackStatus = createSelector(
    // Первый параметр: Массив входных селекторов 
    [
        // Возвращает массив плейлистов: Playlist[] === playlists
        selectPlaylistList,
        // Возвращает trackId
        (_state: RootState, trackId: string) => trackId,
    ],

    // Result function - функция, которая получает результаты входных селекторов и возвращает итог
    // Итог: Для каждого плейлиста возвращает объект { playlist, isInPlaylist } 
    // isInPlaylist — проверка playlist.trackIds.includes(trackId)
    // Результат: массив { playlist, isInPlaylist }[].
    (playlists, trackId) => {
        return playlists.map((playlist) => ({
        playlist,
        isInPlaylist: playlist.trackIds.includes(trackId),
        }))
    },
)