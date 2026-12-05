import {useCallback, useSyncExternalStore} from 'react';

/**
 * Guest wishlist: product handles kept in a first-party cookie, so the
 * `/wishlist` loader can read them on the server while the browser updates
 * them instantly. No login is needed.
 */
export const WISHLIST_COOKIE = 'hw_wishlist';
const MAX_ITEMS = 48;
const ONE_YEAR = 60 * 60 * 24 * 365;
const CHANGE_EVENT = 'hw:wishlist';

function parse(value: string | null | undefined): string[] {
  if (!value) return [];
  return decodeURIComponent(value)
    .split(',')
    .map((handle) => handle.trim())
    .filter((handle) => /^[\w-]+$/.test(handle))
    .slice(0, MAX_ITEMS);
}

/** Server: handles from the request's Cookie header. */
export function wishlistFromRequest(request: Request): string[] {
  const cookie = request.headers.get('Cookie') ?? '';
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${WISHLIST_COOKIE}=([^;]*)`));
  return parse(match?.[1]);
}

const EMPTY: string[] = [];
let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY;

function readClient(): string[] {
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${WISHLIST_COOKIE}=([^;]*)`),
  );
  const raw = match?.[1] ?? '';
  // Same array while the cookie is unchanged, as useSyncExternalStore needs.
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedList = parse(raw);
  }
  return cachedList;
}

function write(handles: string[]) {
  const value = encodeURIComponent(handles.slice(0, MAX_ITEMS).join(','));
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${WISHLIST_COOKIE}=${value}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  // Other tabs: re-read when the window regains focus.
  window.addEventListener('focus', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('focus', onChange);
  };
}

export function useWishlist() {
  const handles = useSyncExternalStore(subscribe, readClient, () => EMPTY);

  const has = useCallback(
    (handle: string) => handles.includes(handle),
    [handles],
  );
  const toggle = useCallback((handle: string) => {
    const current = readClient();
    write(
      current.includes(handle)
        ? current.filter((item) => item !== handle)
        : [handle, ...current],
    );
  }, []);
  const remove = useCallback((handle: string) => {
    write(readClient().filter((item) => item !== handle));
  }, []);

  return {handles, count: handles.length, has, toggle, remove};
}
