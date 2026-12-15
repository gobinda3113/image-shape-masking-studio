export function navigateTo(route: string): void {
  if (typeof window !== 'undefined') {
    window.location.assign(route);
  }
}
