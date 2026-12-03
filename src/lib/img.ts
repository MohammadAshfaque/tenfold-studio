/** Unsplash CDN helper — every photo in the demos is served at the width it is drawn at. */
export const img = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`
