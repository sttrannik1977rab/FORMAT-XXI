// src/pages/player-page/PlayerPage.tsx
import { useRef, useState } from 'react'
import {
    Card,
    Layout,
    Button,
    Row,
    Col,
    type MenuProps,
} from 'antd'
import { MenuOutlined, PlusOutlined } from '@ant-design/icons'
import { TrackList } from '@/entities/track'
import { PlaylistList, PlaylistView } from '@/entities/playlist'
    import {
    PlayerControls,
    ProgressSlider,
    VolumeSlider,
    AddFilesButton,
    PlayerDropZone,
    useAddFiles,
} from '@/features/player';
import { CreatePlaylistModal, AddToPlaylistButton } from '@/features/playlist';

import { Logo } from '@/shared/ui'

const { Header, Content, Footer } = Layout;

/**
 * Страница плеера.
 *
 * Композиция:
 * - Header: заголовок + меню (Dropdown)
 * - Content: две колонки — плейлисты (слева) и треки/плейлист (справа)
 * - Footer: панель управления (controls + progress + volume)
 *
 * Состояние:
 * - isCreatePlaylistOpen — открыта ли модалка создания плейлиста
 * - selectedPlaylistId — ID выбранного плейлиста (null — показываем треки)
 */
export const PlayerPage = () => {
    // Хук для добавления файлов в библиотеку треков
    const addFiles = useAddFiles();

    // Ref на скрытый input для меню "Добавить треки"
    const inputRef = useRef<HTMLInputElement | null>(null);

    // Локальное состояние: открыта ли модалка создания плейлиста
    const [isCreatePlaylistOpen, setIsCreatePlaylistOpen] = useState(false);

    // Локальное состояние: ID выбранного плейлиста
    // null — показываем список треков; string — показываем плейлист
    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);

    // Состояние меню
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    // Программный клик по скрытому input (открывает диалог выбора файлов)
    const openFilePicker = () => {
        inputRef.current?.click();
        setIsMenuOpen(false);  // закрываем меню после действия
    };

    // Обработчик выбора файлов из скрытого input
    const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;
        addFiles(Array.from(files));
        e.target.value = '';
    }

    const handleCreatePlaylist = () => {
        setIsCreatePlaylistOpen(true);
        setIsMenuOpen(false);
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            {/* Хэдер: логотип по центру, бургер слева внизу */}
            <Header
                    style={{
                        background: '#fff',
                        borderBottom: '1px solid #f0f0f0',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        height: '180px',
                        padding: '20px 0',
                        position: 'relative'
                    }}
            >
                <Logo />
                
                {/* Бургер в левом нижнем углу */}
                <div
                    style={{
                        position: 'absolute',
                        left: 24,
                        bottom: -10,
                    }}
                >
                    <Button 
                        icon={<MenuOutlined />} 
                        type="text" 
                        onClick={() => setIsMenuOpen((v) => !v)}
                    />

                    {/* Горизонтальное меню, раскрывающееся вправо */}
                    <div
                        style={{
                            position: 'absolute',
                            left: '100%',
                            top: 16,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            overflow: 'hidden',
                            whiteSpace: 'nowrap',
                            transition: 'width 0.3s ease, opacity 0.3s ease',
                            width: isMenuOpen ? 500 : 0,
                            opacity: isMenuOpen ? 1 : 0,
                            marginLeft: 8,
                        }}
                    >
                        <Button
                            icon={<PlusOutlined />}
                            onClick={openFilePicker}
                        >
                            Добавить треки
                        </Button>
                        <Button
                            icon={<PlusOutlined />}
                            onClick={handleCreatePlaylist}
                        >
                            Создать плейлист
                        </Button>
                    </div>
                </div> 
            </Header>

            {/* Контент: две колонки — плейлисты и треки/плейлист */}
            <Content style={{ padding: 24 }}>
                <PlayerDropZone>
                <Row gutter={16} style={{ maxWidth: 1200, margin: '0 auto' }}>
                    {/* Левая колонка — список плейлистов */}
                    <Col xs={24} md={8}>
                    <Card title="Плейлисты">
                        <PlaylistList
                            selectedPlaylistId={selectedPlaylistId}
                            onSelect={setSelectedPlaylistId}
                        />
                    </Card>
                    </Col>

                    {/* Правая колонка — треки или просмотр плейлиста */}
                    <Col xs={24} md={16}>
                    {selectedPlaylistId ? (
                        // Плейлист выбран — показываем его треки
                        <Card
                            title="Плейлист"
                            extra={
                                <Button onClick={() => setSelectedPlaylistId(null)}>
                                Назад к трекам
                                </Button>
                            }
                        >
                            <PlaylistView playlistId={selectedPlaylistId} />
                        </Card>
                    ) : (
                        // Плейлист не выбран — показываем все треки
                        <Card title="Tracks" extra={<AddFilesButton />}>
                            <TrackList
                                // Передаём функцию, которая для каждого трека рендерит кнопку «+» 
                                renderActions={(trackId) => (
                                    <AddToPlaylistButton trackId={trackId} />
                                )}
                            />
                        </Card>
                    )}
                    </Col>
                </Row>
                </PlayerDropZone>
            </Content>

            {/* Футер: панель управления */}
            <Footer
                style={{
                    background: '#fff',
                    borderTop: '1px solid #f0f0f0',
                    padding: '16px 24px',
                }}
            >
                <div style={{ maxWidth: 800, margin: '0 auto' }}>
                    <PlayerControls />
                    <div style={{ marginTop: 12 }}>
                        <ProgressSlider />
                    </div>
                    <div style={{ marginTop: 12 }}>
                        <VolumeSlider />
                    </div>
                </div>
            </Footer>

            {/* Скрытый input для меню "Добавить треки" */}
            <input
                ref={inputRef}
                type="file"
                multiple
                accept=".mp3,audio/*"
                style={{ display: 'none' }}
                onChange={handleFilesSelected}
            />

            {/* Модалка создания плейлиста */}
            <CreatePlaylistModal
                open={isCreatePlaylistOpen}
                onClose={() => setIsCreatePlaylistOpen(false)}
            />
        </Layout>
    );
}