export const BASE_PATH = process.env.NODE_ENV === 'production' ? '/Portfolio' : ''

export function assetPath(path: string): string {
    const normalized = path.startsWith('/') ? path : `/${path}`
    return `${BASE_PATH}${normalized}`
}
