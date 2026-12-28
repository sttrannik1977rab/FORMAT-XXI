import { useRef, type ReactNode } from "react";
import { Button } from "antd";

interface FilePickerButtonProps {
    /** Колбэк, вызывается при выборе файлов */
    onFilesSelected: (file: File[]) => void;
    /** Текст или иконка кнопки */
    children: ReactNode;
    /** Принимаемые типы (по умолчанию все) */
    accept?: string;
    /** Можно ли выбрать несколько файлов */
    multiple?: boolean;
}

/**
 * Кнопка выбора файлов.
 *
 * Чистый UI-компонент:
 * - НЕ знает о Redux
 * - НЕ знает о треках
 * - Только открывает диалог выбора файлов и передаёт File[] наверх
 *
 * Переиспользуется в любой фиче (player, video, ...).
 */
export const FilePickerButton = ({
    onFilesSelected,
    children,
    accept = '*/*',
    multiple = true,
}: FilePickerButtonProps) => {
    // Ref на скрытый input
    const inputRef = useRef<HTMLInputElement | null>(null);
    /**
     * Обработчик кликов по input
     * 
     * Клик по кнопке → программно кликаем по input
     */
    const handleButtonClick = () => {
        inputRef.current?.click();
    };
    // Выбор файлов → передаём наверх
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if(!files || files.length === 0) return;
        // Передаём File[] наверх (компонент не знает, что с ними делать)
        onFilesSelected(Array.from(files));
        // Сбрасываем input, чтобы можно было выбрать те же файлы снова
        e.target.value = ''
    };

    return (
        <>
            <Button onClick={handleButtonClick}>{children}</Button>
            <input
                ref={inputRef}
                type="file"
                multiple={multiple}
                accept={accept}
                style={{ display: 'none' }}
                onChange={handleChange}
            />
        </>
    );
};