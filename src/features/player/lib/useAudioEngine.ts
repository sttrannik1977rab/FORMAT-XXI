import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import {
    selectCurrentTrackId,
    selectStatus,
    selectVolume,
    selectMuted,
    setStatus,
    setCurrentTime,
    setDuration,
    nextTrack,
    selectSeekRequested,
    clearSeekRequest,
} from '@/features/player';
import { selectTrackById } from "@/entities/track";

/**
 * Аудио-движок: синхронизирует Redux-состояние с HTMLAudioElement.
 *
 * Двусторонняя синхронизация:
 * 1. Redux → аудио: status/volume/muted/currentTrackId меняются → управляем audio
 * 2. Аудио → Redux: события timeupdate/loadedmetadata/ended/error → диспатчим actions
 *
 * Важно: audio-элемент живёт в ref, НЕ в Redux (он несериализуем).
 */
export const useAudioEngine = () => {
    const dispatch = useAppDispatch();

    // --- Селекторы ---
    const currentTrackId = useAppSelector(selectCurrentTrackId);
    const status = useAppSelector(selectStatus);
    const volume = useAppSelector(selectVolume);
    const muted = useAppSelector(selectMuted);
    const currentTrack = useAppSelector((state) => 
        currentTrackId ? selectTrackById(state, currentTrackId) : undefined,
    );
    const seekRequested = useAppSelector(selectSeekRequested)

    /**
     * Типизированный ref.
     * 
     * current может быть HTMLAudioElement или null.
     * Начальное значение — null. Аудио-элемент создадим в useEffect (при монтировании).
     * Почему не useState? Потому что изменение audioRef.current не должно вызывать ререндер. 
     * Аудио-элемент — императивный объект, он не часть UI.
     */
    const audioRef = useRef<HTMLAudioElement | null>(null);

    /**
     * Флаг: идёт ли сейчас программное обновление currentTime из Redux?
     * Начальное значение false.
     * 
     * Для чего нужен?
     * Чтобы не создать цикл timeupdate → setCurrentTime → seek → timeupdate.
     */
    const isSeekingRef = useRef(false);

    // --- 1) Создание аудио-элемента (один раз) ---
    // useEffect с [dispatch] выполнится один раз. Это ключевой момент: аудио-элемент создаётся однажды и живёт всё время жизни хука. 
    // При размонтировании — cleanup уничтожит его.
    useEffect(() => {
        /** 
         * Cоздаёт HTMLAudioElement вне DOM. Это императивный объект, он не в JSX.
         * 
         * Почему не <audio> в JSX? Потому что <audio> в JSX привязан к компоненту: 
         * при ререндере React может пересоздать элемент. new Audio() — стабильный экземпляр, 
         * живёт всё время жизни хука. 
         * 
         * ->  audio.preload = 'metadata' - Браузер загрузит только метаданные (длительность), не весь файл. Экономия трафика.
         * preload - атрибут объекта audio, 'metadata' - значение этого атрибута
         * -> audioRef.current = audio - Сохраняем экземпляр в ref. Теперь другие эффекты могут достать его через audioRef.current.
         * */
        const audio = new Audio();
        audio.preload = 'metadata'; 
        audioRef.current = audio;

        // --- Слушатели событий аудио → Redux ---
        /** 
         * Обработчик события timeupdate 
         * 
         * -> if (isSeekingRef.current) return - Защита от цикла. Если мы сами сейчас двигаем currentTime — игнорируем событие
         * -> Диспатчим в Redux. audio.currentTime — текущая позиция в секундах.
         * */
        const onTimeUpdate = () => { 
            if (isSeekingRef.current) return; 
            dispatch(setCurrentTime(audio.currentTime));
        };

        /**
         * Обработчик события loadedmetadata.
         * 
         * Событие loadedmetadata — метаданные загружены. Теперь audio.duration известна.
         * -> Проверка, audio.duration может быть NaN или Infinity (для потоков). Number.isFinite — безопасная проверка.
         * -> Сохраняем длительность в Redux.
         */
        const onLoadedMetadata = () => {
            if (Number.isFinite(audio.duration)) {
                dispatch(setDuration(audio.duration));
            }
        };

        /**
         * Обработчик события ended.
         * 
         * Событие ended — трек доиграл.
         *  -> Диспатчим nextTrack() — переход к следующему треку.
         * Почему nextTrack из Redux, а не audio.play() напрямую? 
         * Потому что логика перехода — в Redux. Хук не решает, 
         * какой трек следующий — он сообщает, что текущий закончился. Redux решает.
         */
        const onEnded = () => {
            dispatch(nextTrack())
        };

        /**
         * Обработчик события error.
         * 
         * Событие error — ошибка загрузки/воспроизведения.
         * -> console.error('Audio error:', audio.error) — лог для отладки. audio.error — объект MediaError с кодом и сообщением.
         * -> dispatch(setStatus('error')) — статус 'error' в Redux. UI покажет ошибку.
         */
        const onError = () => {
            console.error('Audio error:', audio.error);
            dispatch(setStatus('error'));
        };

        /**
         * Обработчик события play.
         * 
         * Событие play — аудио начало играть. 
         * -> dispatch(setStatus('playing')) - cинхронизируем статус: 'playing'. 
         */

        const onPlay = () => dispatch(setStatus('playing'));

        /**
         * Обработчик события pause.
         * 
         * Событие pause — аудио встало на паузу.
         * 
         * Нюанс: pause также выстреливает, когда трек доиграл (ended). 
         * Но в этом случае статус должен быть 'ended', а не 'paused'. 
         * Проверка !audio.ended отсекает этот случай.
         * 
         * -> dispatch(setStatus('paused'))
         * Почему не dispatch(setStatus('ended'))? 
         * Потому что ended мы не используем как статус (у нас nextTrack сразу переключает трек).
         * Если трек последний в очереди — nextTrack ничего не делает, 
         * и статус останется 'playing'. Это баг? Возможно. Но пока оставляем так.
         */
        const onPause = () => {
            if (!audio.ended) dispatch(setStatus('paused'));
        };

        // --- Подписка на события. Каждое событие → dispatch в Redux. ---
        audio.addEventListener('timeupdate', onTimeUpdate);
        audio.addEventListener('loadedmetadata', onLoadedMetadata);
        audio.addEventListener('ended', onEnded);
        audio.addEventListener('error', onError);
        audio.addEventListener('play', onPlay);
        audio.addEventListener('pause', onPause);

        // --- Очистка при размонтировании (cleanup) ---
        return () => {
            // Останавливаем воспроизведение
            audio.pause();  
            // Снимаем слушателей (чтобы не было утечек памяти)
            audio.removeEventListener('timeupdate', onTimeUpdate); 
            audio.removeEventListener('loadedmetadata', onLoadedMetadata);
            audio.removeEventListener('ended', onEnded);
            audio.removeEventListener('error', onError);
            audio.removeEventListener('play', onPlay);
            audio.removeEventListener('pause', onPause);
            // Очищаем источник. Браузер освободит ресурсы.
            audio.src = '';
            // Обнуляем ref. Чтобы другие эффекты не использовали старый экземпляр.
            audioRef.current = null;
        };

      // [dispatch] в зависимостях — dispatch стабилен (не меняется), но ESLint требует указать. 
      // Этот эффект выполнится один раз при монтировании  
    },[dispatch]);

    // --- 2) Redux → аудио: смена трека ---
    useEffect(() => {
        // Достаём аудио-элемент из ref.
        const audio = audioRef.current;
        // Защита от null
        if (!audio) return;
        // Если трека нет (currentTrack — undefined):
        if (!currentTrack) {
            // - стоп
            audio.pause();
            // - полностью удаляем атрибут. 
            // Здесь нельзя использовать audio.src = ''. 
            // Создаст пустую строку, что может вызвать запрос к текущей странице.
            audio.removeAttribute('src');
            // - перезагружаем элемент. Без load() браузер не применит удаление src.
            audio.load();
            // - и выходим, чтобы не выполнять код ниже
            return;
        }
        // Устанавливаем новый источник. currentTrack.url — путь к файлу.
        // src — свойство, а не атрибут. 
        // Установка audio.src = '/test.mp3' автоматически добавляет атрибут src в DOM.
        audio.src = currentTrack.url;
        // Обязательно после смены src. Без load() браузер не начнёт загрузку нового файла.
        audio.load();

       // 3) Эффект сработает при смене трека 
    }, [currentTrack]);

    // --- Redux → аудио: play/pause ---
    useEffect(() => {
        // Достаём аудио-элемент из ref.
        const audio = audioRef.current;
        // Защита
        if (!audio || !currentTrack) return;
        // Если статус 'playing' — запускаем воспроизведение. 
        if (status === 'playing') {
            // Асинхронный, возвращает Promise
            // Если play() отклонён (например, браузер заблокировал автоплей)
            //  — вызывается catch.
            audio.play().catch((err) => {
                // Лог ошибки.
                console.error('Play failed:', err);
                // Диспачим. Статус 'error' в Redux. UI покажет ошибку.
                dispatch(setStatus('error'));
            });
          // Если статус 'paused' — ставим на паузу.  
        } else if (status === 'paused') {
            // Синхронный. Promise не возвращает. Ошибок не бывает (пауза всегда возможна).
            audio.pause();
        }

       // Эффект выполнится при смене status или currentTrack. 
    }, [status, currentTrack, dispatch]);

    // --- 4. Redux → аудио: громкость ---
    useEffect(() => {
        // Достаём аудио-элемент из ref.
        const audio = audioRef.current;
        // Защита
        if (!audio) return;
        // volume — свойство <audio>, значение от 0 до 1.
        audio.volume = volume;

       //  Эффект сработает при изменении volume 
    }, [volume]);

    // --- 5. Redux → аудио: mute ---
    useEffect(() => {
        // Достаём аудио-элемент из ref.
        const audio = audioRef.current;
        // Защита
        if (!audio) return;
        // muted — свойство <audio>, boolean. true — звук выключен, false — включён.
        audio.muted = muted;

        // Эффект сработает при изменении muted
    }, [muted]);

    // --- 6. Redux → аудио: seek (currentTime) ---
    // Пока не используем: seek будет через отдельный метод.
    // Когда добавим слайдер прогресса — раскомментируем.
    useEffect(() => {
        // Достаём аудио-элемент из ref.
        const audio = audioRef.current;
        // Защита
        if (!audio) return;
        if (seekRequested === null) return; // нет запроса — выходим

        // Защита от цикла
        // Флаг «мы сами двигаем».
        isSeekingRef.current = true;
        // Двигаеи аудио
        audio.currentTime = seekRequested;
        // Снимаем флаг
        isSeekingRef.current = false;

        // Сбрасываем запрос — он выполнен. Иначе эффект сработает снова при следующем рендере.
        dispatch(clearSeekRequest());

    }, [seekRequested, dispatch]);
}

