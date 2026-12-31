import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { StoreProvider } from './StoreContext';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Immediate updates: the search box is driven by the URL and must not lag behind typing */}
    <HashRouter useTransitions={false}>
      <StoreProvider>
        <App />
      </StoreProvider>
    </HashRouter>
  </StrictMode>,
);
