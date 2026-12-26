import { Button, Space } from 'antd';
import {
    PlayCircleOutlined,
    PauseCircleOutlined,
    StepBackwardOutlined,
    StepForwardOutlined,
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import {
    selectIsPlaying,
    selectCurrentIndex,
    selectQueue,
    setStatus,
    nextTrack,
    prevTrack,
} from '@/features/player'

/**
 * Кнопки управления воспроизведением.
 *
 * - Play/Pause — переключает статус
 * - Next — следующий трек
 * - Prev — предыдущий трек
 */
export const PlayerControls = () => {
    const dispatch = useAppDispatch();

    const isPlaying = useAppSelector(selectIsPlaying);
    const currentIndex = useAppSelector(selectCurrentIndex);
    const queue = useAppSelector(selectQueue);

    /** Можно ли перейти вперед */
    const canNext = currentIndex < queue.length - 1;
    /** Можно ли перейти назад */
    const canPrev = currentIndex > 0;

    // --- Обработчики кнопок ---
    const handlePlayPause = () => {
        dispatch(setStatus(isPlaying ? 'paused' : 'playing'))
    };
    const handlePrev = () => {
        if (canPrev) dispatch(prevTrack());
    };
    const handleNext = () => {
        if (canNext) dispatch(nextTrack());
    };

    return (
        <Space size="middle">
            <Button
                icon={<StepBackwardOutlined />}
                onClick={handlePrev}
                disabled={!canPrev}
                shape="circle"
            />
            <Button
                icon={isPlaying ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                onClick={handlePlayPause}
                shape="circle"
                type="primary"
                size="large"
            />
            <Button
                icon={<StepForwardOutlined />}
                onClick={handleNext}
                disabled={!canNext}
                shape="circle"
            />
        </Space>
    ); 
};