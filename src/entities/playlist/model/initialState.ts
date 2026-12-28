import type { Playlist } from "./types";

/**
 * Состояние среза playlist.
 *
 * - `playlists` — словарь по ID (O(1) доступ)
 * - `order` — порядок отображения в UI
 */
export interface PlaylistState {
    playlists: Record<string, Playlist>;
    order: string[];
}

/**
 * Начальное состояние — пусто.
 * Плейлисты создаются пользователем.
 */
export const initialPlaylistState: PlaylistState = {
    playlists: {},
    order: [],
};


