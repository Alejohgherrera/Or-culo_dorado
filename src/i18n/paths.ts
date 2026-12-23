import routeManifest from './routeManifest.json';
import type { PageKey, SeoPageKey, ServiceKey, UnlistedPageKey } from './types';

export const canonicalSiteUrl = new URL(routeManifest.siteUrl).origin;

export const routes: Record<PageKey, string> = routeManifest.routes;

export const serviceRoutes: Record<ServiceKey, string> = routeManifest.serviceRoutes;

// Prerendered pages that are not in the menu or the sitemap and are marked noindex.
export const unlistedRoutes: Record<UnlistedPageKey, string> = routeManifest.unlistedRoutes;
export const isUnlistedPage = (page: SeoPageKey): page is UnlistedPageKey => page in unlistedRoutes;

const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

export const getSeoPageKey = (pathname: string): SeoPageKey | undefined => {
  const service = Object.entries(serviceRoutes).find(
    ([, path]) => normalizePath(path) === normalizePath(pathname),
  )?.[0] as ServiceKey | undefined;
  if (service) return service;

  const unlisted = Object.entries(unlistedRoutes).find(
    ([, path]) => normalizePath(path) === normalizePath(pathname),
  )?.[0] as UnlistedPageKey | undefined;
  if (unlisted) return unlisted;

  return Object.entries(routes).find(
    ([, path]) => normalizePath(path) === normalizePath(pathname),
  )?.[0] as PageKey | undefined;
};
