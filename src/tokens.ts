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

// The bottom tab bar: a glass pill fixed along the bottom of the screen. The lighter pill behind the
// current tab is 4pt inside it.
export const tabBar = {
  height: 62,
  pad: 4,
  side: 16,
  bottom: 16,
  // what scrolls above the bar keeps this much clear: the bar, its gap below and room above it
  clearance: 16 + 62 + 26,
  slideMs: 220,
  highlight: { dark: 'rgba(245,245,245,0.14)', light: 'rgba(0,0,0,0.08)' },
} as const;

// Sizes, in points.
export const size = {
  // a round glass button, and the height of a glass name pill
  control: 40,
  // the icon inside a round glass button
  controlIcon: 18,
  // an action button (Save, Cancel, Add): taller than a round glass button, so it reads as a button to press
  action: 48,
} as const;

// Icons are thin-line Lucide icons. The line is drawn about `lineWidth` points thick at any size: a
// small icon gets a heavier stroke (in Lucide's 24-point grid) and a big one a lighter stroke.
export const icon = {
  lineWidth: 1,
  minStroke: 0.3,
  maxStroke: 3,
} as const;

// A card: one thing in a list (a song, an event, an entry), or a block inside a dialog.
export const card = {
  radius: 20,
  padding: 16,
  // the small size: a card that is one tight item in a list (a song, an event)
  paddingSm: 12,
  gap: 12,
} as const;

// Dialogs and drawers share one dimming behind them, so they feel like one family.
export const scrim = 0.6;

// A lightbox: one thing (a photo, a QR code) full screen over a near-black background.
export const lightbox = {
  scrim: 0.92,
  // the most it grows on a wide screen, and the space it keeps from every edge
  maxWidth: 480,
  margin: 24,
  // the close mark: its size, and its distance from the top (below the inset) and the right
  closeSize: 30,
  closeTop: 12,
  closeRight: 16,
} as const;

// A full-screen dialog: its header's padding and the footer's.
export const fullScreenDialog = { headerPadX: 16, headerPadY: 12, footerPad: 16, closeSize: 28 } as const;

// A dialog: a card-colored surface that floats in the middle of the screen over the dimmed one.
export const dialog = {
  radius: 24,
  padding: 20,
  maxWidth: 420,
  // the space it keeps from the screen's side edges
  margin: 20,
  fadeMs: 180,
} as const;

// A drawer: slides up from the bottom. Its top bar (a grab handle, a centered title and a round
// close button on the right) lies over the content, which scrolls under a see-through fade of the
// drawer's own grey. The drawer's main action is a button held at its foot.
export const drawer = {
  radius: 24,
  // 24 above the round X, the X's 40, and 24 below it before the content starts
  barHeight: 88,
  // the space at the sides of the content and of the main button, and the round X's space from the top and the right
  edge: 24,
  // the space between the rows of the content
  gap: 24,
  // the main button's space from the foot
  footerBottom: 24,
  footerRoom: 100,
  grabber: { width: 36, height: 2, color: '#5b5b5b' },
  openMs: 280,
  closeMs: 220,
  // Pulled down by the handle or the top bar, it closes past this distance (pt) or this speed (pt/ms); else it springs back.
  pullClose: { distance: 110, speed: 0.9 },
} as const;

// A toast: a short message over the app that puts itself away. Neutral is the menu's grey (from the theme);
// success and warning are dark tints with a stronger icon, and `fill` is the same tint a step darker, the
// time left shrinking toward the left. The light tints are guesses, not yet seen on a phone.
export const toast = {
  height: 40,
  tallHeight: 52,
  showMs: 5000,
  inMs: 220,
  outMs: 200,
  success: {
    dark: { bg: '#0F2A18', fill: '#08200F', icon: '#34C759' },
    light: { bg: '#DDF3E4', fill: '#C5E8D0', icon: '#1F9D45' },
  },
  warning: {
    dark: { bg: '#3D1A02', fill: '#2A1101', icon: '#F07B1E' },
    light: { bg: '#FDE7CF', fill: '#F8D3AC', icon: '#C2570C' },
  },
} as const;

// A slider (the look only; an app does the dragging): a 40pt pill that fills as far as the level goes.
// `inset`: how far the live level meter sits in from the bar's edges. The tints are see-through so what is
// under them still shows: ticks and the meter are a faint white in the dark and a faint black in the light;
// `hot` (amber) and `clip` (red) are the meter near the top. `unavailable` is the bar of a control that is
// not there (a darker grey, between a card and a slider).
export const slider = {
  height: 40,
  inset: 4,
  ticks: [10, 20, 30, 40, 50, 60, 70, 80, 90],
  tick: { dark: 'rgba(245,245,245,0.1)', light: 'rgba(0,0,0,0.12)' },
  tickMid: { dark: 'rgba(245,245,245,0.2)', light: 'rgba(0,0,0,0.24)' },
  level: { dark: 'rgba(245,245,245,0.08)', light: 'rgba(0,0,0,0.07)' },
  hot: 'rgba(184,90,20,0.6)',
  clip: 'rgba(255,69,58,0.6)',
  unavailable: '#1E1E1E',
  outline: { dark: 'rgba(245,245,245,0.1)', light: 'rgba(0,0,0,0.1)' },
} as const;

// The type scale: every size and weight text is set in. Components and apps use these names, not numbers.
//   display    a large number or a big action  22 bold
//   title      a card or screen title           20 bold
//   heading    a section or step title          18 semibold
//   navTitle   a drawer, sheet or bar title     17 semibold
//   body       reading text and field values    16 regular
//   strong     a row's title                    16 semibold
//   note       a second line, a description     14 regular
//   noteStrong a second line that needs weight  14 semibold
//   small      a quiet detail                   13 regular
//   label      a label above a field, a tag     13 semibold
//   caption    the smallest text                12 regular
export const type = {
  display: { fontSize: 22, fontWeight: '700' },
  title: { fontSize: 20, fontWeight: '700' },
  heading: { fontSize: 18, fontWeight: '600' },
  navTitle: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  strong: { fontSize: 16, fontWeight: '600' },
  note: { fontSize: 14, fontWeight: '400' },
  noteStrong: { fontSize: 14, fontWeight: '600' },
  small: { fontSize: 13, fontWeight: '400' },
  label: { fontSize: 13, fontWeight: '600' },
  caption: { fontSize: 12, fontWeight: '400' },
} as const;

// The same scale under a name that is safe to import (`type` is also a TypeScript keyword).
export const typeScale = type;

// Small parts.
export const parts = {
  // a checkbox: the box, its corner and its line
  checkbox: { size: 24, radius: 6, line: 2 },
  // a badge: its height and the padding around its text
  badge: { height: 24, padX: 10 },
  // a code shown large (an invite code): its size and the space between its letters
  codeDisplay: { fontSize: 22, letterSpacing: 4, gap: 12 },
  // a thumbnail's corner (artwork, a photo, a poster)
  thumbnailRadius: 12,
  // a round icon button, in its usual and small sizes
  iconButton: { size: 40, small: 36 },
  // the plain row inside a card or form (ItemRow): the gap between its three slots and the size of the action
  // icon at its right end
  itemRow: { gap: 12, actionIcon: 24 },
  // the outlined box of a text field (Input) and of an InputContainer: its 1pt outline, its corner, and the
  // padding between the outline and what is inside
  inputBox: { line: 1, radius: 8, padding: 12 },
  // a swipe button (the tile a row reveals as it slides): its width, corner, the gap between it and the row, and its icon
  swipeButton: { width: 64, radius: 20, gap: 8, icon: 24 },
} as const;
