// Design tokens: the numbers and colors every app shares. Change one here and every app that uses
// the package changes with it. Components read these; apps should not copy them.

// Frosted glass (the name pill, the round buttons, the bottom bar): a blur with a see-through tint
// over it and a soft shadow under it.
export const glass = {
  blur: 20,
  tint: { dark: 'rgba(65,65,65,0.45)', light: 'rgba(255,255,255,0.6)' },
  // light glass needs a hairline edge to show on a light screen; dark glass does not
  lightEdge: 'rgba(0,0,0,0.08)',
  shadow: { color: '#000', radius: 10, offsetY: 3, opacity: { dark: 0.5, light: 0.2 } },
} as const;

// Sizes, in points.
export const size = {
  // a round glass button, and the height of a glass name pill
  control: 40,
  // the icon inside a round glass button
  controlIcon: 18,
  // an action button (Save, Cancel, Add): taller than a round glass button, so it reads as a button to press
  action: 44,
} as const;

// Icons are thin-line Lucide icons. The line is drawn about `lineWidth` points thick at any size: a
// small icon gets a heavier stroke (in Lucide's 24-point grid) and a big one a lighter stroke.
export const icon = {
  lineWidth: 1.4,
  minStroke: 1.25,
  maxStroke: 2.5,
} as const;
