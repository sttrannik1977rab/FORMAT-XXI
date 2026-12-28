/**
 * Public API фичи `player`.
 * 
 * Это barrel file (файл-«бочка»). Собирает все экспорты в одном месте.
 *
 * Правило FSD: внешний код импортирует ТОЛЬКО из этого файла.
 * Внутренние файлы (model/types.ts, model/playerSlice.ts и т.д.)
 * не должны импортироваться напрямую из других слоёв.
 *
 * Это позволяет:
 * - Скрыть внутреннюю структуру
 * - Легко рефакторить внутри фичи
 * - Контролировать зависимости
 */

// Типы
export type { PlayerState, PlayerStatus } from './model/types';

// Actions
export {
    setTrack,
    setStatus,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleMute,
    nextTrack, 
    prevTrack,
    resetPlayer,
} from './model/playerSlice';

// Reducer
export { playerReducer } from './model/playerSlice';

// Селекторы
export {
    selectPlayer,
    selectStatus,
    selectIsPlaying,
    selectCurrentTime,
    selectDuration,
    selectProgressPercent,
    selectVolume,
    selectMuted,
    selectCurrentTrackId,
    selectQueue,
    selectCurrentIndex
} from './model/selectors';

export { useAudioEngine } from './lib/useAudioEngine';

// UI
export { PlayerControls } from './ui/PlayerControls';
export { ProgressSlider } from './ui/ProgressSlider';
export { VolumeSlider } from './ui/VolumeSlider';

export { seek, clearSeekRequest } from './model/playerSlice';
export { selectSeekRequested } from './model/selectors';

export { AddFilesButton } from './ui/AddFilesButton';
export { PlayerDropZone } from './ui/PlayerDropZone';

export { useAddFiles } from './lib/useAddFiles'