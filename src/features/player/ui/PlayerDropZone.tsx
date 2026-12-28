import { useAppDispatch } from '@/app/store/hooks'
import { addTrack } from '@/entities/track'
import { fileToTrack } from '@/shared/lib'
import { DropZone } from '@/shared/ui'
import type { ReactNode } from 'react'

interface PlayerDropZoneProps {
    children: ReactNode;
}

/**
 * DropZone для плеера.
 *
 * Бизнес-логика:
 * - Берёт File[] из DropZone
 * - Превращает каждый File в Track (fileToTrack)
 * - Диспатчит addTrack в Redux
 */
export const PlayerDropZone = ({ children }: PlayerDropZoneProps) => {
    const dispatch = useAppDispatch();

    const handleFilesDropped = (files: File[]) => {
        files.forEach((file) => {
            const track = fileToTrack(file);
            dispatch(addTrack(track));
        });
    };

    return (
        <DropZone
            onFilesDropped={handleFilesDropped}
            accept=".mp3,audio/*"
        >
            {children}
        </DropZone>
    );
};