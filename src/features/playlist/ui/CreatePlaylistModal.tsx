import { useState, useEffect } from 'react';
import { Modal, Input } from 'antd';
import { useAppDispatch } from '@/app/store/hooks';
import { createPlaylist } from '@/entities/playlist';

interface CreatePlaylistModalProps {
  /** Открыта ли модалка */
  open: boolean;
  /** Закрыть модалку */
  onClose: () => void;
}

/**
 * Модалка создания плейлиста.
 *
 * Пользователь вводит название → OK → createPlaylist в Redux.
 * Название не может быть пустым.
 */
export const CreatePlaylistModal = ({ open, onClose }: CreatePlaylistModalProps) => {
    const dispatch = useAppDispatch();
    const [name, setName] = useState('');

    // Сбрасываем поле при каждом открытии
    useEffect(() => {
        if (open) setName('');
    }, [open]);

    const handleOk = () => {
        const trimmed = name.trim();
        if (!trimmed) return;   // пустое имя — не создаём

        dispatch(createPlaylist({ name: trimmed }));
        onClose();
    };

    return (
        <Modal
        title="Создать плейлист"
        open={open}
        onOk={handleOk}
        onCancel={onClose}
        okText="Создать"
        cancelText="Отмена"
        okButtonProps={{ disabled: !name.trim() }}
        >
        <Input
            placeholder="Название плейлиста"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onPressEnter={handleOk}
            autoFocus
        />
        </Modal>
    );
};