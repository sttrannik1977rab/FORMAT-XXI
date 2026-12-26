import { Card, Layout, Typography } from 'antd';
import { TrackList } from '@/entities/track';
import {
    PlayerControls,
    ProgressSlider,
    VolumeSlider,
} from '@/features/player';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

/**
 * Страница плеера.
 *
 * Композиция:
 * - Header: заголовок
 * - Content: список треков
 * - Footer: панель управления (controls + progress + volume)
 */
export const PlayerPage = () => {
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
                <Title level={4} style={{ margin: 0, lineHeight: '64px' }}>
                    Audio Player
                </Title>
            </Header>

            <Content style={{ padding: 24 }}>
                <Card title="Tracks" style={{ maxWidth: 600, margin: '0 auto' }}>
                    <TrackList />
                </Card>
            </Content>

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
        </Layout>
    );
};