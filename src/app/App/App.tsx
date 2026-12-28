import { useAudioEngine } from '@/features/player';
import { PlayerPage } from '@/pages/PlayerPage/PlayerPage';

function App() {
    // Аудио-движок работает глобально
    useAudioEngine();

    return <PlayerPage />;
}

export default App;