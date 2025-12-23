import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { init, miniApp } from '@tma.js/sdk-react'
import 'bootstrap/dist/css/bootstrap.css'

const initializeTelegramSDK = async () => {
  try {
    await init();

    if (miniApp.ready.isAvailable()) {
      await miniApp.ready();
      console.log('Mini App готов');
    }

  } catch (error) {
    console.error('Ошибка инициализации:', error);
  }
};

initializeTelegramSDK();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
