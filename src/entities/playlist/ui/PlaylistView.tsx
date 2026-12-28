import { List, Typography, Empty } from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import type { Track } from '@/entities/track';
import {
    selectPlaylistById,
    selectPlaylistTracks,
} from '@/entities/playlist';
import {
    selectCurrentTrackId,
    setTrack,
    setStatus,
} from '@/features/player';

const { Text } = Typography;

interface PlaylistViewProps {
    playlistId: string;
}

export const PlaylistView = ({ playlistId }: PlaylistViewProps) => {
    const dispatch = useAppDispatch();

    // Плейлист (для проверки существования)
    const playlist = useAppSelector((state) =>
        selectPlaylistById(state, playlistId),
    )

    // Треки плейлиста (мемоизированный селектор)
    const tracks: Track[] = useAppSelector((state) =>
        selectPlaylistTracks(state, playlistId),
    )
;
    const currentTrackId = useAppSelector(selectCurrentTrackId)

    if (!playlist) return <Empty description="Плейлист не найден" />;
    if (tracks.length === 0) return <Empty description="В плейлисте нет треков" />;

    // Воспроизведение конкретного трека
    const handleTrackClick = (trackId: string, index: number) => {
        const actualQueue = tracks.map((t) => t.id);
        dispatch(setTrack({ trackId, queue: actualQueue, index }));
        dispatch(setStatus('playing'));
    }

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
                            title={<Text strong={isCurrent}>{track.title}</Text>}
                            description={track.artist}
                        />
                    </List.Item>
                );
            }}
        />    
    );
};