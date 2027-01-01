# dusan-ui

One design system for my apps (Setlist, Mixer, and the ones to come): tokens and components for
React Native / Expo. Apps install it from this repository and import from `dusan-ui`. The naming and
grouping follow shadcn/ui (see `DESIGN.md`).

The rule: use these components and tokens; never copy one into an app or hard-code a color or size that
has a token. If an app needs something that is not here, add it here first.

## Start a new app

1. **Install the package, pinned to a commit** (tag pushes are not available, so a commit is the version):

   ```bash
   npm install github:Dusan-38726/dusan-ui#<commit sha>
   ```

2. **Install what it needs.** These are peer dependencies, so each app keeps its own version. A new
   Expo app already has most of them:

   ```bash
   npx expo install expo-blur lucide-react-native react-native-svg react-native-reanimated react-native-worklets
   ```

   `react-native-reanimated` must be 4 or newer, with its Babel plugin (Expo's preset adds it).

3. **Give the app a theme.** The components read colors from a `Theme` (shadcn's names: `foreground`,
   `mutedForeground`, `primary`, `card`, `surface`, `destructive`, ...). Start from `defaultTheme` and
   override what the app needs; wrap the app (or each screen) once:

   ```tsx
   import { ThemeProvider, defaultTheme } from 'dusan-ui';

   const theme = { ...defaultTheme, primary: '#ffffff', primaryForeground: '#000000' };

   export default function Root() {
     return <ThemeProvider theme={theme}><App /></ThemeProvider>;
   }
   ```

   Setlist keeps a small bridge (`components/UI.tsx`) that builds the theme from its own palette and
   light or dark mode; the Mixer does the same in `src/ui/dusan.tsx`. Copy whichever is closer.

4. **Use the components.**

   ```tsx
   import { Button, Card, CardTitle, CardDescription, Input, Icon } from 'dusan-ui';
   import { Plus } from 'lucide-react-native';

   <Card onPress={open}>
     <CardTitle>Friday at the Orbit</CardTitle>
     <CardDescription>12 songs</CardDescription>
   </Card>
   <Input prefix="$" placeholder="0.00" keyboardType="decimal-pad" />
   <Button label="Add song" full onPress={add} />
   <Icon as={Plus} size={18} />
   ```

5. **Keep one `<Toaster />` at the root** if you use `toast()`.

## Contents

- `tokens`: glass recipe, sizes, icon line weight, card, dialog, drawer, toast and slider values
- `Icon`: a Lucide icon drawn at the shared 1pt line weight (`iconStroke`, `iconInk`)
- `Glass`, `GLASS_CIRCLE`, `GlassButton`, `GlassPill`: frosted glass, the round glass button and the glass text button
- `ThemeProvider`, `useTheme`, `defaultTheme`, `Theme`: the colors components read; each app gives its own
- `Button`: a button that does something (variants default, secondary, outline, ghost, destructive, link; 48pt, `md` 40pt, or `sm` 31pt)
- `FilterPill`, `FilterPillText`, `FilterPillLabel`: a filter, chip or dropdown pill, one size (31pt)
- `NamePill`: the glass name pill with a chevron and an optional second line
- `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSeparator`: the drop-down menu card and its rows
- `DropdownMenu`, `useMenuAnchor`, `placeMenu`: open a menu under its trigger (modal, or inline in a drawer), flip above when there is no room
- `Tabs`: the floating bottom tab bar (tap only; the highlight slides on the UI thread)
- `Text` (the type scale: display, title, heading, navTitle, strong, body, note, noteStrong, small, label, caption; import `typeScale` to put a step in a style), `Separator`, `Badge`, `StatusDot`, `Checkbox`, `IconButton`, `Empty`, `Field`, `Thumbnail`, `ItemRow` (with `ItemMedia`, `ItemContent`, `ItemActions`), `SelectedField`, `InputContainer`, `SwipeButton`, `ImageUpload`, `Collapsible`
- `Card`, `CardTitle`, `CardDescription`: a card (default, muted, outline; `size="sm"` for list items)
- `Lightbox`: one thing (a photo, a QR code) full screen over near-black; a tap or the X closes it, and its content gets the biggest box that fits
- `FullScreenDialog`, `FullScreenDialogHeader`, `FullScreenDialogFooter`: a dialog that fills the screen and slides up, for work too big for a drawer
- `CodeDisplay`: a short code (an invite code) shown large and spaced, with actions beside it
- `Dialog`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `AlertDialog`: a dialog and a question with choices
- `FoldPill`: what folds a group in a list, a gray filter pill in the middle (name and a chevron) with a fading line each side; a screen reader hears it as expanded or folded
- `SectionHeading`: the centered gray label above a group, with fading lines (a group that folds uses `FoldPill`)
- `TabsList`: text tabs for the top of a screen, a pill that follows a pager's position
- `ScreenHeader`: the floating top of a screen (left and right slots, a title, tabs under), fading into the content
- `WheelPicker`: iPhone-style wheels (date, time, length), one or more columns, no extra library
- `Drawer`, `DrawerHeader`, `DrawerFooter`, `DrawerScroll`, `DrawerList`, `useDrawer`: the bottom drawer (slides up, closes by X, a tap outside or a pull on its top bar) and its parts
- `Input`: the outlined text field (`prefix`, `suffix`, `containerStyle`)
- `SelectTrigger`: the same box as a button that opens a picker (a date, a length, a list)
- `Toast`, `Toaster`, `toast()`, `dismissToast()`: one short message that puts itself away
- `ToggleGroup`, `Switch`, `Stepper`, `Item`: a choice row, a switch, a stepper and a list row
- `Slider`: the look of a slider (the app adds the drag)

## Gallery and checks

Every component, drawn by the real component with the values Setlist uses today and the Mixer's:

```bash
npm install
npm run gallery      # writes gallery/dist/index.html: open it in a browser
npm run check        # type-check, build the gallery, and fail if an exported component is not drawn in it
```

Run `npm run check` before pushing. Each app also type-checks the package's source under its own React
Native version, so a type that works on one version only will fail there.

## Changing the package

1. Change `src/`, draw the change in `gallery/App.tsx`, run `npm run check`.
2. Add a line to `CHANGELOG.md`, commit and push to `main`.
3. In each app: `npm install github:Dusan-38726/dusan-ui#<new sha>`, type-check, publish.
