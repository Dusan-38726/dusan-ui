# Design rules

These apply to every app that uses `dusan-ui` (Setlist, Mixer, future apps), and to anyone, human or
Claude, who works on them.

1. **Use the package.** If a component exists here, use it. Do not copy it into an app and tweak it.
2. **A tweak belongs here.** If a component needs to look or behave differently, change it here (or add
   a prop), tag a new version, and bump the version in the apps. Never fork it inside one app.
3. **No raw numbers for design.** Colors, sizes, radii, line weights and timings come from `tokens`.
   If one is missing, add it to `tokens` first.
4. **Content-free.** Components take props and children. No app logic: no band, gig, mixer or database
   code in this package.
5. **Dark first.** Dark mode was designed first. Light mode is `lightTheme` (see "Decisions (light mode)"); an app gives the set for the mode on screen to its `ThemeProvider`.
6. **Icons.** Thin-line Lucide icons only, drawn through `Icon` so the line weight is the same
   everywhere. The few the set lacks (`ListLines`, in `src/icons.ts`) are drawn with Lucide's own `createLucideIcon`, so they
   take the same props. Filled icons are the exception (a heart, a play button) and use `filled`.
7. **Moving code is not changing design.** When a component moves into the package, the app must look
   the same afterwards. A visual change is its own commit with its own version.
8. **Peer dependencies.** New native libraries need a new app build, so adding one is a deliberate choice.

## Naming and grouping: shadcn/ui is the reference

When naming or grouping a component, prop or color role, look at https://ui.shadcn.com first and follow it
where the meaning matches, so the next person (or Claude) finds what they expect. What has no counterpart
there gets a name of its own, and is listed below so it is clear why.

| Here | shadcn/ui |
|---|---|
| `Button` | Button. `variant`: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link` (underlined text, as wide as its words). `icon` (a Lucide component, as in `DropdownMenuItem` and `Toast`) draws before the label, 8 from it, in the label's color (18pt, 16pt on `sm`). `size`: `default` (48pt, thumb size, not shadcn's mouse size), `md` (40pt, for a button in a row beside a label) and `sm` (31pt) |
| `DropdownMenu` (placement), `DropdownMenuContent`, `DropdownMenuItem` (`variant="destructive"`), `DropdownMenuSeparator` | Dropdown Menu |
| `Theme` roles: `foreground`, `mutedForeground`, `primary` / `primaryForeground`, `secondary` / `secondaryForeground`, `destructive`, `popover`, `border`, `accent`, `separator` (a hairline inside a card), `menuSeparator` (the line between groups in a menu; optional) | the same names. A fill, and the text on it named after the fill (`...Foreground`) |
| `Tabs` (`items`, `value`, `onValueChange`) | Tabs. The bottom bar: a floating glass pill, one choice per tab, tap only (no dragging) |
| `FilterPill` | none. A filter, a chip or a dropdown's trigger; the closest are Toggle and Select |
| `NamePill`, `Glass`, `GlassButton`, `GlassPill` | none. Frosted glass is ours; `GlassButton` is a round Button |

Rules:
- **Group by what a thing is,** as shadcn does: one Button with variants, not a different component for each
  look. A new look is a new `variant` or `size`.
- **A new component** gets shadcn's name if it has a counterpart (Input, Select, Dialog, Sheet for our drawer,
  Tabs, Badge, Toast, Switch, Slider). Check the site first.
- **Examples** for every component sit in the gallery, with each state: default, pressed, disabled, active.

## Versions

Tag every release (`v0.2.0`). Apps pin a tag or commit. 0.x: any release may change a component.

## Decisions (dark mode)

Made for the design-system pass of December 2026. Each is a number or a rule in `src/tokens.ts` or the
component, so changing one changes every app.

- **Greys, darkest first.** Screen `#000`; drawer `surface` `#121212`; card and dialog `card` `#1d1d1d`;
  raised control, menu and a card inside a dialog `secondary` / `popover` `#262626`. Each thing inside
  another is one step lighter, so a card is the same color on a screen and in a drawer. The Mixer's old
  `#1B1B1B` is gone. (shadcn has no `surface`; it uses `background` for drawers.)
- **Glass is for controls, solid is for surfaces.** Things that float over content as controls (round
  buttons, name pill, tab bar) are glass. Things that hold content (dialog, drawer, card, menu) are solid.
- **Lightbox** (`Lightbox`): one thing full screen over near-black (92%): a photo, a QR code. A tap anywhere or the
  X closes it. Its content is a function that gets the biggest box that fits (480pt wide at most, 24pt from every
  edge). shadcn has no counterpart. The app passes its safe-area insets.
- **Full-screen dialog** (`FullScreenDialog`, `FullScreenDialogHeader`, `FullScreenDialogFooter`): a dialog that fills the
  screen and slides up, in the card color, above the keyboard. Header: title and X (or your own `left`/`right`). Footer: a
  faint `Separator soft` above 16pt of padding. For work too big for a drawer.
- **Code display** (`CodeDisplay`): a short code (invite, join, pairing) in monospace 22pt with 4pt between letters; six dashes
  while there is none; `actions` beside it with a 12pt gap. One line always: it shrinks to 80% to fit beside its actions rather than wrap.
- **Dialog** (`Dialog`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `AlertDialog`): `card` fill,
  corner 24, padding 20, up to 420 wide and 20 in from the screen edges, title 18 semibold, description
  14 muted with line height 20, buttons 48pt and 12 apart with 20 above them. Two short choices sit in a
  row; three or more, or long labels, stack. The destructive choice is last. A tap on the dimmed part runs
  Cancel unless `dismissible={false}` (a typed confirmation, or busy). It fades in over 180ms.
- **Drawer** (`Drawer`, `DrawerHeader`, `DrawerFooter`, `DrawerScroll`, `DrawerList`, tokens `drawer`): `surface` fill, top corners 24, an 88pt top
  bar (a grab handle 2pt thick, a centered 17 semibold title, a 40pt round glass X 24 from the top and the right,
  and 24 of room under it) over content that scrolls under a see-through fade, 24pt side space and 24pt between
  rows (`drawer.gap`). The main action is a 48pt button at the foot, never at
  the top. The sheet opens over 280ms and closes over 220ms. There is one drawer, shared by every app: a layer
  that fills where the app puts it (a screen, an overlay, a modal), a dimmed backdrop and a sheet that slides up
  from the bottom. It closes by the X, a tap outside, or a pull down on the handle or top bar, and only those
  start a pull, so a slider or a list inside never fights the drawer for a touch. It is built from Reanimated
  and React Native's `PanResponder`, so an app needs no other library. Where it is drawn is the app's choice:
  never in a native modal when it holds sliders (on iOS they get no sideways drag there). Sizes: `full`,
  `list` (75%), `fit` (as tall as its content). An app may put glass behind the sheet (`background`).
- **Screen parts** (`ScreenHeader`, `TabsList`, `SectionHeading`, `WheelPicker`): a header is a 44pt row with a left and a right slot, a centered 17 semibold title and an optional strip under it, floating over the content and fading from the screen color (`background`) at the top into nothing, with no line. Top tabs are a white (`primary`) pill behind the chosen label. A section heading is 14 bold capitals in `mutedForeground`, centered, with a gradient line each side, 16 above and below; it is only a label. What folds a group is a `FoldPill` instead: a `secondary` filter pill in the middle (the group's name and a chevron) with a one-pixel gradient line each side, the pill's color next to it and nothing at the far end. A wheel is a 7-row drum with a faint rounded band on the chosen row.
- **Backdrop.** One dimming, `scrim`, 60%, behind both dialogs and drawers.
- **Card** (`Card`, `CardTitle`, `CardDescription`): `card` fill, corner 20, padding 16, title 16 semibold,
  description 14 muted. `variant="muted"` is the one-step-lighter card inside a dialog; `variant="outline"`
  is a finished one. A card with `onPress` is a button.
- **Text field** (`Input`, after shadcn's Input): Setlist's outlined field: 1pt `input` line, 8 corner, 12 side
  padding and 12 above and below, 16 text, no fill. An optional `prefix` ("$") and `suffix` (a count or a spinner) sit inside, in gray. A multiline field is the same box made taller by the app (`containerStyle` with `alignItems: 'stretch'`). A problem is a red outline the app sets. (Setlist and the Mixer's
  pill-shaped fields were compared; the outlined one was chosen.)
- **Type scale** (`Text`, `type` in tokens): display 22 bold, title 20 bold, heading 18 semibold, navTitle 17 semibold (drawer and sheet titles), noteStrong 14 semibold, small 13 regular, strong 16 semibold (a row's title), body 16,
  note 14, label 13 semibold, caption 12. Color by `tone`: default, muted (gray) or destructive. New text uses these; the
  hand-set sizes in the apps move over as each screen is touched.
- **Small parts** (after shadcn/ui): `SwipeButton` (the tile a row reveals as it slides: 64pt wide, 20pt corner, one white icon; red to delete, green to confirm, gray for a plain action such as search or pin, or for one already done; fades in with the swipe), `Separator` (hairline; `soft` is the fainter see-through one for the edge of glass, from the `hairline` role), `Badge` (24pt pill; secondary, outline, destructive, or an
  app's own fill) and `StatusDot`, `Checkbox` (24pt, 2pt line, partial state; `shape="round"` makes it a circle), `IconButton` (solid round button, 40pt, or
  36; `on` fills it or rings it), `Empty` (gray message and an optional button), `Field` (label 13 semibold above a control,
  16pt under it), `Thumbnail` (12pt corner), `ItemRow` (the plain row to put inside a card, drawer or form: `ItemMedia` an optional picture or icon, `ItemContent` a title (semibold, or `titleWeight="regular"`) and a description (wrapping, or cut to `descriptionLines` lines), `ItemActions` one action at the right end; as tall as its content with the text wrapping; shadcn's `Item` without the pill) and `SelectedField` (an `ItemRow` for one chosen thing, a bare row to put inside an `InputContainer` (a card that looks like a text field: the `Input`'s outline, corner and padding, no fill) in a form or drawer, or a `Card` on a screen, with one rule for the action icon: empty shows the add icon you pass, a camera for a photo or a map pin for a place; full shows an X that removes it; a spinner while busy), `ImageUpload` (a `SelectedField` with a thumbnail, a row, not a card: a 52pt-high thumbnail at the left in the picture's own shape, a status line and a camera or X; put it inside a `Card`: one picture to add, view and remove; the app does the picking and uploading), `Collapsible` (slides over 250ms). `NamePill back` is the pill on a screen
  that goes back. `NamePill trailing` swaps the end chevron for your own element (a status icon, a padlock).
- **Picker trigger** (`SelectTrigger`, after shadcn's Select trigger): the same outlined box as `Input`, but a button that
  opens a picker (a date, a time, a length, a choice from a list). It shows the chosen value, or a gray `placeholder` when
  nothing is chosen; `disabled` fades it to 50%.
- **Toast (one component for both apps):** `Toast`, with `toast()` and `<Toaster />` to call it from anywhere
  (shadcn/ui's Sonner). A 40pt pill, 52pt with a second line; solid, not glass, because it is a message and not a
  control. Tones: default (the menu's grey), success (dark green, a check), warning (dark orange, an exclamation
  mark); the action is a small default Button. One at a time, 5 seconds, tap to put it away, a darker fill shrinking
  to the left shows the time. The app picks `position` and `offset`: the Mixer's slides in at the top over its top
  bar, Setlist's at the bottom above its tab bar. Light tints are guesses, not yet seen on a phone.
- **Small controls (shadcn/ui names):** `ToggleGroup` (one choice out of a few: the Mixer's Mono | Stereo and
  Setlist's Gig | Rehearsal | Other, Earning | Expense; `full` stretches it across a row), `Switch` (drawn by the package, the same on a
  phone and on the web, not Apple's own; the on colour is the theme's `switchOn`; off, the track and the thumb are 50% darker on the dark theme and 50% lighter on the light one), `Stepper` (a number
  with round minus and plus), `Item` (a 40pt full-pill list row: media or a short lead, title, description, actions).
- **Outlined card:** its line is the theme's `outline` (the card's own grey in the dark, so it reads as a quiet edge).
- **Slider (the look only):** `Slider` draws the fill box and never reacts to a touch: a 40pt pill, the name inside on
  the left (an icon or a short lead, then the name and a gray description), a tag on the right, a fill that is lighter
  toward the end that moves (`centered` grows it out of the middle, `flat` is then a circle), faint ticks only on the empty
  part (`usual` adds a long mark that also shows over the fill), `ends` words shown while dragging, `muted` (orange),
  `unavailable` (darker bar) and `dragging` (a faint outline). The live level is a lighter layer 4pt in from the bar's
  ends (`level.value`, inside the fill or across the whole bar as the app decides) with `level.hot` (amber) and
  `level.clip` (red) fading in; numbers or Animated values. The Mixer still draws its own slider and does its own
  dragging; moving it onto this one is the next step, and the drag stays the Mixer's.
- **Not decided yet:** whether any other card size is needed.
- **Card size:** `default` pads 16pt (a card that holds content); `sm` pads 12pt (one tight item in a list: a song, an
  event, a picker choice, a fan).

## Decisions (light mode)

`lightTheme` in `src/theme.tsx`, made after the dark set was agreed (Checklist app, December 2026). It is the same roles with the
layers turned the other way, and nothing in a component changes: they already read the theme, and the parts that draw
differently by mode (glass, the tab bar, the slider, the toast) branch on `scheme`.

- **The values are Setlist's light palette**, the one the band's phones have run for a long time, mapped to the roles the way
  Setlist's `components/UI.tsx` maps them, so the two apps are one family and Setlist can use `lightTheme` itself later.
  Screen `#f2f2f2`; drawer `surface` `#ededed`; card, dialog and menu `#ffffff`; text `#111111`, muted `#666666` (4.9:1 or
  better on the screen, a drawer and a card; 4.6:1 on a raised pill); the main action a black fill with white text; a raised
  pill (`secondary`) `#e5e5e5`; lines `#cccccc`, a hairline inside a card `#bcbcbc`; red `#dc2626`, green `#16a34a`.
- **One deliberate difference: the switch that is off is `#d1d1d6`, not Setlist's `#e9e9e9`.** On a drawer (`#ededed`) the
  Setlist track is 1.04:1, so an off switch would nearly vanish; `#d1d1d6` keeps it visible, and on and off differ in color
  as well as in the knob.
- **Known gap:** red text on a drawer is 4.1:1 (`#dc2626` on `#ededed`), a little under the 4.5 for small text; on a card it
  is 4.8:1. It is Setlist's red, kept so the two match.
- **Not yet seen on a phone:** the whole set was checked in the browser only.
