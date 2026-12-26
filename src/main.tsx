import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "@/app/store";
import App from "@/app/App/App";

import './index.css'

/**
 * Точка входа в React-приложение.
 *  
 * Provider оборачивает все приложение и делает Redux store
 * доступным для любого компонента чкрез хуки useSelector/useDispatch
 */
createRoot(document.getElementById('root')!).render (
    <StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    </StrictMode>
)


