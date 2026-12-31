import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { firebaseConfig } from './data/firebase';
import { StoreProvider } from './StoreContext';
import './index.css';

const root = createRoot(document.getElementById('root'));

// Firebase is only downloaded when it is set up.
(firebaseConfig ? import('./backend/cloud') : import('./backend/local')).then(
  (backend) =>
    root.render(
      <StrictMode>
        {/* Immediate updates: the search box is driven by the URL and must not lag behind typing */}
        <HashRouter useTransitions={false}>
          <StoreProvider backend={backend}>
            <App />
          </StoreProvider>
        </HashRouter>
      </StrictMode>,
    ),
  (e) => {
    console.error(e);
    root.render(<p className="wrap py-20 text-center">The store could not start. Check your internet and reload the page.</p>);
  },
);
