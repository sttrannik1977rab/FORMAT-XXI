import { List, Typography } from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import {
    selectTrackList,
    selectTrackById,
} from '@/entities/track';
import {
    selectCurrentTrackId,
    setTrack,
    setStatus,
} from '@/features/player';

const { Text } = Typography;

/**
 * Список треков.
 *
 * Клик по треку:
 * 1. setTrack — устанавливает текущий трек и очередь
 * 2. setStatus('playing') — запускает воспроизведение
 */
export const TrackList = () => {
    const dispatch = useAppDispatch();
    const tracks = useAppSelector(selectTrackList);
    const currentTrackId = useAppSelector(selectCurrentTrackId);

    const handleTrackClick = (trackId: string, index: number) => {
        // Очередь — все треки в порядке отображения
        const queue = tracks.map((t) => t.id);

        dispatch(setTrack({ trackId, queue, index }));
        dispatch(setStatus('playing'));
    };

    return (
        <List
            dataSource={tracks}
            renderItem={(track, index) => {
                const isCurrent = track.id === currentTrackId
                return (
                <List.Item
                    onClick={() => handleTrackClick(track.id, index)}
                    style={{
                    cursor: 'pointer',
                    background: isCurrent ? '#e6f4ff' : undefined,
                    padding: '8px 16px',
                    }}
                >
                    <List.Item.Meta
                        title={
                            <Text strong={isCurrent}>{track.title}</Text>
                        }
                        description={track.artist}
                    />
                </List.Item>
                )
            }}
        />
    );
};