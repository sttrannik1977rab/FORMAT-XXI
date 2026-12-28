import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from "@/app/store";
import type { Track } from "./types";
import type { TrackState } from './initialState'; 

/**
 * Базовый селектор среза track.
 */
export const selectTrackState = (state: RootState): TrackState => 
    state.track;
/**
 * Селектор словаря треков.
 */
export const selectTracksMap = (state: RootState): Record<string, Track> => 
    selectTrackState(state).tracks;
/**
 * Селектор порядка отображения.
 */
export const selectTrackOrder = (state: RootState) => 
    selectTrackState(state).order;
/**
 * Селектор трека по ID.
 * Возвращает Track или undefined, если трека нет.
 * 
 * selectTrackById(state, id) — параметризованный селектор. 
 * Принимает не только state, но и id. 
 * В компоненте: useAppSelector(s => selectTrackById(s, trackId)).
 */
export const selectTrackById = (state: RootState, id: string): Track | undefined => 
    selectTracksMap(state)[id];
/**
 * Мемоизированный cелектор списка треков в порядке отображения.
 * 
 * createSelector кэширует результат: если tracks и order не изменились —
 * возвращает ТОТ ЖЕ массив (по ссылке). Это предотвращает лишние ререндеры.
 * 
 * [selectTracksMap, selectTrackOrder] — входные селекторы. Их результаты сравниваются с предыдущими.
 * (tracks, order) => ... — result function. Вызывается только если tracks или order изменились (по ссылке).
 * 
 * Возвращает массив Track (а не ID).
 * 
 * order.map(id => tracks[id]) — превращает массив ID в массив треков.
 * 
 * .filter(Boolean) — отсеивает undefined (если в order есть ID, которого нет в tracks). 
 * Boolean как фильтр: undefined → false → отбрасывается.
 * 
 * as Track[] — type assertion. TypeScript не знает, 
 * что после filter все элементы — Track, 
 * поэтому мы утверждаем. Это безопасно, 
 * потому что filter(Boolean) гарантирует отсутствие undefined.
 */
export const selectTrackList = createSelector(
    [selectTracksMap, selectTrackOrder],
    (tracks, order): Track[] =>
        order.map((id) => tracks[id]).filter(Boolean) as Track[],
);

