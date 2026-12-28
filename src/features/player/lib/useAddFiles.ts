import { useCallback } from 'react';
import { useAppDispatch } from '@/app/store/hooks';
import { addTrack } from '@/entities/track';
import { fileToTrack } from '@/shared/lib';

/**
 * Хук для добавления файлов в библиотеку треков.
 *
 * Возвращает функцию, которая принимает File[],
 * превращает каждый в Track и диспатчит addTrack.
 *
 * Используется:
 * - AddFilesButton (кнопка в карточке треков)
 * - Меню в хэдере (пункт "Добавить треки")
 */
export const useAddFiles = () => {
    const dispatch = useAppDispatch();

    return useCallback(
        (files: File[]) => {
            files.forEach((file) => {
                const track = fileToTrack(file);
                dispatch(addTrack(track));
            })
        },
        [dispatch],
    );
}