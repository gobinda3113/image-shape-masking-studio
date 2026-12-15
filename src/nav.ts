export function navigateTo(route: string): void {
  if (typeof window !== 'undefined') {
    if (
      route.startsWith('/') &&
      route !== '/' &&
      !route.includes('?') &&
      !route.includes('#') &&
      !route.endsWith('/') &&
      !/\.[a-z0-9]+$/i.test(route)
    ) {
      window.location.assign(`${route}/`);
      return;
    }
    window.location.assign(route);
  }
}
