import { List, Typography, Empty } from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { selectTrackList } from '@/entities/track';
import {
    selectCurrentTrackId,
    setTrack,
    setStatus,
} from '@/features/player';
import type { ReactNode } from 'react';

const { Text } = Typography;

interface TrackListProps {
    /**
     * Дополнительные действия для каждого трека.
     * Например, кнопка "Добавить в плейлист".
     *
     * Рендерится справа от названия трека.
     */
    renderActions?: (trackId: string) => ReactNode;
}

/**
 * Список треков.
 *
 * Клик по треку:
 * 1. setTrack — устанавливает текущий трек и очередь
 * 2. setStatus('playing') — запускает воспроизведение
 * 
 * renderActions — prop. Функция, которая принимает trackId 
 * и возвращает ReactNode (кнопка «+»).
 */
export const TrackList = ({ renderActions }: TrackListProps) => {
    const dispatch = useAppDispatch();
    const tracks = useAppSelector(selectTrackList);
    const currentTrackId = useAppSelector(selectCurrentTrackId);

    const handleTrackClick = (trackId: string, index: number) => {
        // Очередь — все треки в порядке отображения
        const queue = tracks.map((t) => t.id);

        dispatch(setTrack({ trackId, queue, index }));
        dispatch(setStatus('playing'));
    };

    if (tracks.length === 0) {
        return <Empty description="No tracks yet" />
    }

    return (
        <List
            dataSource={tracks}
            renderItem={(track, index) => {
                const isCurrent = track.id === currentTrackId;
                return (
                <List.Item
                    style={{
                        cursor: 'pointer',
                        background: isCurrent ? '#e6f4ff' : undefined,
                        padding: '8px 16px',
                    }}
                    actions={
                        renderActions ? [renderActions(track.id)] : undefined
                    }
                >
                    <List.Item.Meta
                        title={
                            <Text 
                                strong={isCurrent}
                                onClick={() => handleTrackClick(track.id, index)}
                            >
                                {track.title}
                            </Text>
                            }
                        description={track.artist}
                    />
                </List.Item>
                )
            }}
        />
    );
};