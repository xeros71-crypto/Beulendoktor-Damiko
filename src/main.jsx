import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { isKnownPath, normalizePath, preloadRoute } from './routes';

const container = document.getElementById('root');
const { pathname } = window.location;

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Nur hydrieren, wenn das vorgerenderte HTML zur aufgerufenen Adresse passt
// (im Dev-Server ist #root leer).
const expectedRoute = isKnownPath(pathname) ? normalizePath(pathname) : '404';

if (container.dataset.route === expectedRoute) {
  const hydrate = () => hydrateRoot(container, app);
  preloadRoute(pathname).then(hydrate, hydrate);
} else {
  createRoot(container).render(app);
}
