import { List, Typography, Button, Popconfirm } from 'antd';
import { DeleteOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { 
    deletePlaylist,
    selectPlaylistTracks,
} from '@/entities/playlist';
import {
    setTrack,
    setStatus,
} from '@/features/player';
import type { Playlist } from '@/entities/playlist';

const { Text } = Typography

interface PlaylistItemProps {
    playlist: Playlist;
    /** Выбран ли плейлист (для подсветки) */
    isSelected: boolean;
    /** Клик по плейлисту */
    onSelect: (playlistId: string) => void;
}

/**
 * Один плейлист в списке.
 *
 * - Клик по элементу → onSelect (открыть плейлист)
 * - Кнопка удаления → Popconfirm → deletePlaylist
 */
export const PlaylistItem = ({
    playlist,
    isSelected,
    onSelect,
}: PlaylistItemProps) => {
    const dispatch = useAppDispatch();

    // Треки плейлиста (для запуска воспроизведения)
    const tracks = useAppSelector((state) =>
        selectPlaylistTracks(state, playlist.id),
    );

    // Воспроизведение плейлиста с начала
    const handlePlayPlaylist = (e: React.MouseEvent) => {
        e.stopPropagation()  // не открываем плейлист при клике на кнопку

        if (tracks.length === 0) return;

        const firstTrack = tracks[0];
        const queue = tracks.map((t) => t.id);

        dispatch(setTrack({ trackId: firstTrack.id, queue, index: 0 }));
        dispatch(setStatus('playing'));
    };

    // Удаление плейлиста
    const handleDelete = () => {
        dispatch(deletePlaylist(playlist.id));
    };

    return (
        <List.Item
            onClick={() => onSelect(playlist.id)}
            style={{
                cursor: 'pointer',
                background: isSelected ? '#e6f4ff' : undefined,
                padding: '8px 16px',
            }}
            actions={[
                // Кнопка "Play playlist"
                <Button
                    key="play"
                    icon={<PlayCircleOutlined />}
                    type="text"
                    size="small"
                    disabled={tracks.length === 0}
                    onClick={handlePlayPlaylist}
                />,
                // Кнопка удаления (с подтверждением)
                <Popconfirm
                    key="delete"
                    title="Удалить плейлист?"
                    description="Треки останутся в библиотеке."
                    onConfirm={handleDelete}
                    okText="Удалить"
                    cancelText="Отмена"
                >
                    <Button
                        icon={<DeleteOutlined />}
                        type="text"
                        size="small"
                        danger
                        onClick={(e) => e.stopPropagation()}   // не триггерим onSelect
                    />
                </Popconfirm>,
            ]}
            >
            <List.Item.Meta
                title={<Text strong={isSelected}>{playlist.name}</Text>}
                description={`${playlist.trackIds.length} треков`}
            />
        </List.Item>
    )
}