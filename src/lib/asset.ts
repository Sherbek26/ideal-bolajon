// Fayllar manzili: Next.js'da "/" (public papka), preview'da "./"
export const ASSET_BASE: string = process.env.NEXT_PUBLIC_ASSET_BASE || '/';
export const emoji = (name: string) => `${ASSET_BASE}emoji/${name}.webp`;
