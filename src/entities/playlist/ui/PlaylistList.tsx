import { List, Empty } from 'antd'
import { useAppSelector } from '@/app/store/hooks'
import { selectPlaylistList } from '@/entities/playlist'
import { PlaylistItem } from './PlaylistItem'

interface PlaylistListProps {
  /** ID выбранного плейлиста (для подсветки) */
  selectedPlaylistId: string | null
  /** Клик по плейлисту */
  onSelect: (playlistId: string) => void
}

/**
 * Список плейлистов.
 *
 * - Если плейлистов нет — Empty
 * - Иначе — List с PlaylistItem
 */
export const PlaylistList = ({
  selectedPlaylistId,
  onSelect,
}: PlaylistListProps) => {
  const playlists = useAppSelector(selectPlaylistList)

  if (playlists.length === 0) {
    return <Empty description="Нет плейлистов" />
  }

  return (
    <List
      dataSource={playlists}
      renderItem={(playlist) => (
        <PlaylistItem
          playlist={playlist}
          isSelected={playlist.id === selectedPlaylistId}
          onSelect={onSelect}
        />
      )}
    />
  )
}