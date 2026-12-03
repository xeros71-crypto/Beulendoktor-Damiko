import lazyWithPreload from './utils/lazyWithPreload';
import { services } from './data/services';
import { REGIONAL_SLUGS } from './data/regionalNav';

export const ServiceRoute = lazyWithPreload(() => import('./pages/ServiceRoute'));
export const RegionalRoute = lazyWithPreload(() => import('./pages/RegionalRoute'));
export const Galerie = lazyWithPreload(() => import('./pages/Galerie'));
export const AdminGallery = lazyWithPreload(() => import('./pages/AdminGallery'));
export const Impressum = lazyWithPreload(() => import('./components/Impressum'));
export const Datenschutz = lazyWithPreload(() => import('./components/Datenschutz'));
export const NotFound = lazyWithPreload(() => import('./pages/NotFound'));

const routeComponents = new Map([
    ['/', null],
    ...services.map((service) => [`/${service.slug}`, ServiceRoute]),
    ...REGIONAL_SLUGS.map((slug) => [`/${slug}`, RegionalRoute]),
    ['/galerie', Galerie],
    ['/admin', AdminGallery],
    ['/impressum', Impressum],
    ['/datenschutz', Datenschutz],
]);

export const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

export const isKnownPath = (pathname) => routeComponents.has(normalizePath(pathname));

export function preloadRoute(pathname) {
    const component = isKnownPath(pathname) ? routeComponents.get(normalizePath(pathname)) : NotFound;
    return component ? component.preload() : Promise.resolve();
}

export function preloadAllRoutes() {
    return Promise.all(
        [ServiceRoute, RegionalRoute, Galerie, AdminGallery, Impressum, Datenschutz, NotFound].map((c) => c.preload()),
    );
}
