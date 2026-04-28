import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { InventoryProvider } from './context/InventoryContext';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <InventoryProvider>
      <App />
    </InventoryProvider>
  </StrictMode>,
);
