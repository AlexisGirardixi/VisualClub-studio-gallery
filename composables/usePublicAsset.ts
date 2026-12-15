/**
 * Prefixes a path from `public/` with the app baseURL, so assets
 * resolve when the site is served from a sub-path (e.g. GitHub Pages).
 */
export const usePublicAsset = () => {
  const { baseURL } = useRuntimeConfig().app
  const base = baseURL.replace(/\/+$/, '')

  return (path: string): string => `${base}/${path.replace(/^\/+/, '')}`
}
