import { Slider, Typography } from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import {
    selectCurrentTime,
    selectDuration,
    seek,
} from '@/features/player';
import { formatTime } from '@/shared/lib';

const { Text } = Typography;

/**
 * Слайдер прогресса воспроизведения.
 *
 * Показывает текущую позицию и длительность.
 */
export const ProgressSlider = () => {
    const dispatch = useAppDispatch();
    const currentTime = useAppSelector(selectCurrentTime)
    const duration = useAppSelector(selectDuration)

    // handleChange — onChange слайдера.
    const handleChange = (value: number) => {
         // Slider отдаёт значение 0..duration — диспатчим seek
        dispatch(seek(value));
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
            <Text type="secondary" style={{ minWidth: 40 }}>
                {formatTime(currentTime)}
            </Text>
            <Slider
                min={0}
                max={duration || 1}  // защита от max=0 (Slider не любит)
                value={currentTime}
                onChange={handleChange}
                style={{ flex: 1, margin: 0 }}
                tooltip={{ formatter: (v) => formatTime(v ?? 0) }}
            />
            <Text type="secondary" style={{ minWidth: 40 }}>
                {formatTime(duration)}
            </Text>
        </div>
    );
};