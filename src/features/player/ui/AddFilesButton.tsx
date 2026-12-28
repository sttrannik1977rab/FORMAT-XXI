import { PlusOutlined } from '@ant-design/icons';
import { FilePickerButton } from '@/shared/ui';
import { useAddFiles } from '@/features/player';

/**
 * Кнопка "Add files" для плеера.
 *
 * Использует хук useAddFiles — логика добавления в одном месте.
 */
export const AddFilesButton = () => {
    const addFiles = useAddFiles();

    return (
        <FilePickerButton
            onFilesSelected={addFiles}
            accept=".mp3,audio/*"
            multiple
        >
            <PlusOutlined /> Add files
        </FilePickerButton>
    );
};