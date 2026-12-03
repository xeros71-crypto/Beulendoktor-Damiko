import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { preloadAllRoutes } from './routes';

export async function render(url) {
    await preloadAllRoutes();

    const html = renderToString(
        <StaticRouter location={url}>
            <App />
        </StaticRouter>,
    );

    return { html };
}
