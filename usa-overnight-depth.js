import { usaNortheastPlaces, usaNortheastRoutes, usaNortheastOrientationCities } from './usa-northeast-overnight-depth.js';
import { usaMidwestFloridaPlaces, usaMidwestFloridaRoutes, usaMidwestFloridaOrientationCities } from './usa-midwest-florida-overnight-depth.js';

export const usaOvernightPlaces = [...usaNortheastPlaces, ...usaMidwestFloridaPlaces];
export const usaOvernightRoutes = [...usaNortheastRoutes, ...usaMidwestFloridaRoutes];
export const usaOvernightOrientationCities = [...usaNortheastOrientationCities, ...usaMidwestFloridaOrientationCities];
