import { Slider, Button } from 'antd'
import {
    SoundOutlined,
    MutedOutlined,
} from '@ant-design/icons'
import { useAppDispatch, useAppSelector } from '@/app/store/hooks'
import {
    selectVolume,
    selectMuted,
    setVolume,
    toggleMute,
} from '@/features/player'

/**
 * Слайдер громкости + кнопка mute.
 *
 * - Слайдер: 0..1 (в Redux), отображается как 0..100
 * - Кнопка: переключает mute
 */
export const VolumeSlider = () => {
    const dispatch = useAppDispatch();

    const volume = useAppSelector(selectVolume);
    const muted = useAppSelector(selectMuted);

    // --- Обработчик слайдера ---
    const handleVolumeChange = (value: number) => {
        // Slider отдаёт 0..100 — переводим в 0..1
        dispatch(setVolume(value / 100))
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: 200 }}>
            <Button
                icon={muted ? <MutedOutlined /> : <SoundOutlined />}
                onClick={() => dispatch(toggleMute())}
                type="text"
            />
            <Slider
                min={0}
                max={100}
                value={muted ? 0 : volume * 100}
                onChange={handleVolumeChange}
                style={{ flex: 1, margin: 0 }}
                tooltip={{ formatter: (v) => `${v}%` }}
            />
        </div>
    );
};