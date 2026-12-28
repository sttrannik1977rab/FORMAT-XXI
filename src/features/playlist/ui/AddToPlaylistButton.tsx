import { Dropdown, Button, Typography, type MenuProps } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import {
    selectPlaylistsWithTrackStatus,
    addTrackToPlaylist,
} from '@/entities/playlist';

const { Text } = Typography;

interface AddToPlaylistButtonProps {
    /** ID трека, который добавляем */
    trackId: string;
}

/**
 * Кнопка "+" для добавления трека в плейлист.
 *
 * - Dropdown со списком плейлистов.
 * - Пункт disabled, если трек уже в плейлисте.
 * - Клик по пункту → addTrackToPlaylist в Redux.
 *
 * Если плейлистов нет — кнопка disabled с подсказкой.
 */
export const AddToPlaylistButton = ({ trackId }: AddToPlaylistButtonProps) => {
    const dispatch = useAppDispatch();
    
    // ОДИН вызов хука — на верхнем уровне компонента
    const playlistsWithStatus = useAppSelector((state) =>
        selectPlaylistsWithTrackStatus(state, trackId),
    );

    if (playlistsWithStatus.length === 0) {
        return (
            <Button
                icon={<PlusOutlined />}
                type="text"
                size="small"
                disabled
                title="Сначала создайте плейлист"
            />    
        );
    } 

    // Пункты меню: для каждого плейлиста проверяем, есть ли трек
    const items: MenuProps['items'] = playlistsWithStatus.map(
        ({ playlist, isInPlaylist }) => ({
            key: playlist.id,
            label: (
                <Text disabled={isInPlaylist}>
                    {playlist.name}
                    {isInPlaylist && ' (уже добавлен)'}
                </Text>
            ),
            disabled: isInPlaylist,
            onClick: () => {
                dispatch(addTrackToPlaylist({ playlistId: playlist.id, trackId }));
            },
        })
    );

    return (
        <Dropdown menu={{ items }} trigger={['click']}>
            <Button
                icon={<PlusOutlined />}
                type="text"
                size="small"
                onClick={(e) => e.stopPropagation()}
            />
        </Dropdown>
    );
};