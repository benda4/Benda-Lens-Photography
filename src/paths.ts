const base = import.meta.env.BASE_URL

export function sitePath(path: string) {
  return `${base}${path.replace(/^\/+/, '')}`
}

export function pagePath(path: string) {
  return `${base}#${path}`
}
