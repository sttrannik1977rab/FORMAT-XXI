import { Slider, Typography } from 'antd';
import { useAppSelector } from '@/app/store/hooks';
import {
    selectCurrentTime,
    selectDuration,
} from '@/features/player';
import { formatTime } from '@/shared/lib';

const { Text } = Typography;

/**
 * Слайдер прогресса воспроизведения.
 *
 * Показывает текущую позицию и длительность.
 */
export const ProgressSlider = () => {
    const currentTime = useAppSelector(selectCurrentTime)
    const duration = useAppSelector(selectDuration)

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
            <Text type="secondary" style={{ minWidth: 40 }}>
                {formatTime(currentTime)}
            </Text>
            <Slider
                min={0}
                max={duration || 1}  // защита от max=0 (Slider не любит)
                value={currentTime}
                disabled  // ← пока только отображение
                style={{ flex: 1, margin: 0 }}
            />
            <Text type="secondary" style={{ minWidth: 40 }}>
                {formatTime(duration)}
            </Text>
        </div>
    );
};