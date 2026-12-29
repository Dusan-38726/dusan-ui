# Changelog

The package is installed by commit, not by version number, so each entry names the change and the first
commit that has it. Newest first.

- **`Switch` off is 50% darker (or lighter) than on**: the track and the thumb are both worked out from the theme's `switchOn`: 50% toward black on the dark theme (a #909090 track becomes #484848, the white thumb #808080) and 50% toward white on the light theme (a black track becomes #808080; the white thumb stays white). The `switchOff` theme role is gone. A phone's switch gets the same thumb color. `switchColors()` is exported.
- **`SwipeButton` gray is for plain actions too**: the `neutral` tone was documented as only "an action already done, so the swipe now undoes it". It is also the tone for a plain action that is neither destructive nor a confirmation (search the web, pin), as the Checklist app uses it. Words only: the tile is drawn exactly as before.
- **`CodeDisplay` stays on one line**: the code has `numberOfLines={1}`, `adjustsFontSizeToFit` and `minimumFontScale={0.8}`, so when it and its `actions` are wider than the row it shrinks up to 20% instead of wrapping onto a second line (a 12-character code with a refresh icon beside it, in the Checklist app, did not fit a 393pt phone). Nothing that already fits changes: Setlist's six-character invite code is untouched.
- **`Button` takes an `icon`**: a Lucide component (the same prop `DropdownMenuItem` and `Toast` take), drawn before the label, 8 from it, in the label's color: 18pt on a default button, 16pt on a `sm` one. Without it a button is drawn exactly as before. For the Checklist app's empty screen ("Add new folder", "Add new list", "Enter sharing code").
- **Glass on the web: icons no longer washed out**: the tint layer of `Glass` (and so `GlassButton`, `NamePill`, `GlassPill`, the tab bar and a drawer's round X) was painted over a bare icon in a browser, because a browser draws a positioned layer over what is not positioned; the icon showed at about half strength. On the web the tint now sits behind (`zIndex: -1`). A phone is unchanged: the tint is the first child there and was already behind. Nothing changes in a text label.
- **`lightTheme`**: the light set of theme colors (Setlist's light palette, mapped to the roles the way Setlist maps it; the off switch is the one difference), exported next to `defaultTheme` (the dark set). An app with a light mode gives the set for the mode on screen to its `ThemeProvider`, and the components, which already branch on `scheme` for glass, tabs, slider and toast, follow. Nothing existing changes. First commit: the one that adds it.
- **`ListLines` icon**: `ListPlus` without the plus (three lines, long, short, long), for a list that is added with `ListPlus`. Lucide has no such icon (the nearest, `TextAlignStart`, has different line lengths). It is made with Lucide's `createLucideIcon` in `src/icons.ts`, so it goes through `Icon` like any other: `<Icon as={ListLines} />`. New export; nothing existing changes.
- **Drawer spacing (a visible change to every drawer)**: the round X is 24 from the top and the right, with 24 of room under it before the content (the top bar is 88pt, was 64; the X was 20 from the top); the sides of the content and of the main button stay 24 (`drawer.edge`); a new `drawer.gap` token (24) is the space between the rows of the content, which an app can use for its drawer's `gap`; the grab handle is 2pt thick (was 4). The main button is still 24 from the foot, now its own token `drawer.footerBottom`. An app that pins an earlier commit is not affected until it updates, and then its drawers get a taller bar.
- **ItemContent `titleWeight`**: `"regular"` draws the title in the body weight (16 regular) instead of semibold, for a row that should read as plain text. The default is still semibold, so nothing existing changes.
- **ItemContent `descriptionLines`**: an optional number of lines to cut the description to, with an ellipsis, for a description that can be long (a note) on a row that should stay short. Without it the description wraps as before, so nothing existing changes.
- **NamePill `trailing`**: an optional element at the end of the pill in place of the default chevron (a status icon, a padlock); `null` for nothing. On a `back` pill it is added after the name. Nothing existing changes.
- **SectionHeading `style`**: an optional style for the heading's row, so a screen can set the space above and below it (the default is still 4pt above and 16pt below). Nothing existing changes.
- **Switch off track on a phone**: Apple's switch now gets the theme's `switchOff` track (and `ios_backgroundColor`) as well as `switchOn`. Before, only the on color was set, so the off track was whatever the phone's light or dark mode drew, which could look the same as the on track. The web switch is unchanged.
- **Checkbox `shape="round"`**: a circle instead of the rounded square (the corner is half the 24pt size), for lists whose rows are full pills. The default is still the square, so nothing existing changes.
- **Continuous corners everywhere**: `Switch` (track and knob), `Badge` and `StatusDot`, the `TabsList` highlight and the `Stepper` buttons now use `borderCurve: 'continuous'` like every other rounded shape, so no shape in the package has a plain circular corner.
- **Lightbox, FullScreenDialog (+ Header, Footer), CodeDisplay**: the last whole-screen and display parts that lived only in Setlist. `Lightbox` is a photo or QR code full screen over near-black with a tap-to-close X; `FullScreenDialog` is a dialog that fills the screen and slides up (header with title and X or your own left/right, footer under a soft line); `CodeDisplay` is an invite-style code in monospace 22pt with actions beside it. Both full-screen pieces take `presentation="inline"` like `Dialog`, and the app's safe-area insets. New tokens `lightbox`, `fullScreenDialog` and `parts.codeDisplay`.
- **SwipeButton**: the solid rounded tile (64pt wide, 20pt corner, one white Lucide icon) a row reveals as you slide it: red to delete, green to confirm, gray when an action is already done or not allowed. Fades in with the swipe's `progress`; `size` makes it square on a short row. New optional `success` theme role (a solid green).
- **Separator `soft`**: the fainter see-through line for the edge of glass (a header, a tab bar, a sheet title) and between sections of a screen, from a new optional `hairline` theme role (falls back to `separator`).
- **SelectTrigger** is now an `InputContainer` that is a button, so the box is drawn in one place (a tap now dims it slightly, like any button box). Its props are unchanged.
- **InputContainer**: a card that looks like a text field (the same 1pt outline, 8pt corner and 12pt padding as an `Input`, no fill), to put anything in: a `SelectedField`, an `ImageUpload`, text. `onPress` makes the whole box a button. `Input` and `InputContainer` share the `parts.inputBox` tokens so they cannot drift. `SelectedField` and `ImageUpload` are bare rows again, with no box of their own.
- **ItemRow, ItemMedia, ItemContent, ItemActions, SelectedField**: the plain row for inside a card, drawer or form (optional media, text, one action; as tall as its content, and the text wraps), and a field built on it for one chosen thing: empty shows the add icon you pass (camera, map pin), full shows an X that removes it, a spinner while busy. `ImageUpload` is now a `SelectedField` with a thumbnail; its props are unchanged.
- **ImageUpload**: one picture to add, view and remove (a gig poster, a band photo), as a row with no card of its own, to go inside any `Card`, drawer or form: a 52pt-high thumbnail at the left in the picture's own shape (read from the picture), an optional title and a status line, and a camera, X or spinner on the right. Draws and reports taps; the app picks and uploads.
- **Type scale**: four new steps, `display` 22 bold, `navTitle` 17 semibold, `noteStrong` 14 semibold and `small` 13 regular, and `typeScale` (the same scale under a name that is safe to import) so an app can write `...typeScale.strong` in a style.
- **SectionHeading, TabsList, ScreenHeader, WheelPicker**: the last four parts that lived only in Setlist. New theme role `background` (the screen's own color), used where a header fades into the content. `rgbOf` helper.
- **Drawer**: one shared bottom drawer (`Drawer`, `DrawerScroll`, `DrawerList`, `useDrawer`; `DrawerHeader` now closes it and starts the pull-down). Reanimated and `PanResponder` only. Pulls start on the handle or top bar, never in the content. Replaces each app's own sliding sheet.
- **DropdownMenu footer**: a second card the app draws under the menu, as wide as it, kept in view with it.
- **Item stacked and checked**: the description can sit under the title and wrap (the row grows); `checked` makes a row a checkbox for a screen reader.
- **menuSeparator**: an optional theme role for the line between groups in a menu; `separator` is the hairline inside cards.
- **Badge iconPosition**: `iconPosition="end"` draws the icon after the label.
- **Dropdown**: `DropdownMenu` (the menu placed under what opened it, above it when there is no room, scrolling
  when neither fits), `useMenuAnchor()` and `placeMenu()`; `DropdownMenuSeparator` is a `Separator`.
- **Small parts**: `Text` and the type scale (`type`), `Separator`, `Badge` and `StatusDot`, `Checkbox`, `IconButton`, `Empty`, `Field`,
  `Thumbnail`, `Collapsible`; `NamePill` has a `back` option.
- **SelectTrigger**: the outlined box that opens a picker (date, time, length, list).
- **Input** (`3f51d1b`): `prefix` ("$") inside the field, and a `ref`.
- **Button link variant** (`8f7b0e6`): underlined text, as wide as its words.
- **Slider** (`beeb182`, moved into the Mixer at `919f1b2`): the look of a slider, with the live level meter,
  ticks, ends and tags; the drag stays in the app.
- **Card size sm** (`83029e1`): 12pt padding for tight list items (song cards, event cards).
- **ToggleGroup, Switch, Stepper, Item** (`f6d577c`): a choice row, a switch, a stepper and a 40pt list row.
- **Toast** (`50ccbe7`): one component for a short message, with `toast()` and `<Toaster />`.
- **Input** (`c3f64ca`): the outlined text field; card padding 16.
- **Card, Dialog, AlertDialog, Drawer parts** (`a9d9a09`): the surfaces; `surface` and `card` theme roles.
- **Tabs** (`a8008e0`, UI-thread slide `34fdbab`): the shared floating bottom bar.
- **Icons at 1pt** (`aa873f8`): every icon is drawn 1pt thick at any size.
- **shadcn/ui names** (`cd65c81`): `Button` (variants default, secondary, outline, ghost, destructive),
  `DropdownMenu*`, and theme roles `foreground`, `primary`, `secondary`, `destructive`, `popover`, `border`,
  `accent`, `separator`. Breaking: `ActionButton`, `MenuPanel`, `MenuItem`, `MenuDivider` and the old role
  names are gone.
- **FilterPill** (`e9cafa3`): one size, 31pt.
- **First release** (`3429098`): tokens, `Icon`, `Glass`, `GlassButton`.
