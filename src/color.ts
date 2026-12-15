// "#rrggbb" or "#rgb" as "r,g,b", for building a gradient that fades one color to nothing.
export function rgbOf(hex: string) {
  const h = hex.replace('#', '');
  const f = h.length === 3 ? h.replace(/./g, '$&$&') : h;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)).join(',');
}
