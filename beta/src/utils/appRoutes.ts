import { AppEntry } from '../types';

const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE_PATH = RAW_BASE.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (!path) return BASE_PATH ? `${BASE_PATH}/` : '/';
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (
    BASE_PATH &&
    (normalized.toLowerCase() === BASE_PATH.toLowerCase() ||
      normalized.toLowerCase().startsWith(`${BASE_PATH.toLowerCase()}/`) ||
      normalized.toLowerCase().startsWith(`${BASE_PATH.toLowerCase()}#`))
  ) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export function stripBasePath(pathname: string): string {
  let clean = pathname.trim();
  if (BASE_PATH && clean.toLowerCase().startsWith(BASE_PATH.toLowerCase())) {
    const rest = clean.slice(BASE_PATH.length);
    if (!rest || rest.startsWith('/')) {
      clean = rest;
    }
  }
  return clean.replace(/^\/+|\/+$/g, '').toLowerCase();
}

export function getAppSlug(app: AppEntry): string {
  if (app.id === 'com-eventapp-gatherly') {
    return 'event-management';
  }

  const cleanName = app.name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  if (cleanName === 'eventmanagement') return 'event-management';
  if (cleanName) return cleanName;

  const idLastPart = app.id
    .split('-')
    .filter(Boolean)
    .pop();
  return (idLastPart ?? app.id).toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function getAppPath(app: AppEntry): string {
  return withBase(`/${getAppSlug(app)}`);
}

export const FACULTY_ROUTE = withBase('/faculty');

export function isHomePath(pathname: string): boolean {
  return stripBasePath(pathname) === '';
}

export function isFacultyPath(pathname: string): boolean {
  return stripBasePath(pathname) === 'faculty';
}

export function findAppByPath(apps: AppEntry[], pathname: string): AppEntry | null {
  const normalized = stripBasePath(pathname);
  if (!normalized || normalized === 'faculty') return null;
  if (normalized === 'eventmanagement') {
    return apps.find((app) => getAppSlug(app) === 'event-management') ?? null;
  }
  return apps.find((app) => getAppSlug(app) === normalized) ?? null;
}
