import routeManifest from './routeManifest.json';
import type { PageKey, SeoPageKey, ServiceKey } from './types';

export const canonicalSiteUrl = new URL(routeManifest.siteUrl).origin;

export const routes: Record<PageKey, string> = routeManifest.routes;

export const serviceRoutes: Record<ServiceKey, string> = routeManifest.serviceRoutes;

const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

export const getSeoPageKey = (pathname: string): SeoPageKey | undefined => {
  const service = Object.entries(serviceRoutes).find(
    ([, path]) => normalizePath(path) === normalizePath(pathname),
  )?.[0] as ServiceKey | undefined;
  if (service) return service;

  return Object.entries(routes).find(
    ([, path]) => normalizePath(path) === normalizePath(pathname),
  )?.[0] as PageKey | undefined;
};
