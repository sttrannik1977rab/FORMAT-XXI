/**
 * Статус воспроизведения
 * 
 *  - 'idle'    - ничего не загружено
 *  - 'loading' - трек загружается (буферизация)
 *  - 'playing' - играет
 *  - 'paused'  - на паузе
 *  - 'ended'   - трек доиграл до конца
 *  - 'error'   - ошибка воспроизведения
 */
export type PlayerStatus = 
    | 'idle'
    | 'loading'
    | 'playing'
    | 'paused'
    | 'ended'
    | 'error'
;

/**
 * Состояние плеера
 * 
 * Здесь только "сериализуемые" данные: строки, числа, массивы.
 * Сам HTMLAudioElement хранить в Redux нельзя - он не сериализуем
 * и ломает DEvTools. Аудио-движок будет жить в ref/хуке, 
 * а Redux - только состояние.
 */
export interface PlayerState {
    /** ID текущего трека (null - ничего не выбрано) */
    currentTrackId: string | null;
    /** Статус воспроизведения */
    status: PlayerStatus;
    /** Текущая позиция в секундах */
    currentTime: number
    /** Длительность текущего трека в секундах */
    duration: number;
    /** Громкость от 0 до 1 */
    volume: number;
    /** Включён ли mute */
    muted: boolean;
    /** Очередь треков (ID в порядке воспроизведения) */
    queue: string[];
    /** Индекс текущего трека в очереди (-1 — ничего не выбрано) */
    currentIndex: number;
    /**
     * Запрошенная позиция (в секундах).
     *
     * UI диспатчит setCurrentTime(time) → хук видит изменение currentTime
     * и двигает audio.currentTime. Но чтобы отличить «пользователь двигает
     * слайдер» от «аудио сообщает timeupdate», используем отдельный флаг.
     *
     * - null  — нет запроса
     * - число — запрошенная позиция
     */
    seekRequested: number | null
}
