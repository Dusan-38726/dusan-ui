# dusan-ui

One design system for my apps (Setlist, Mixer, and the ones to come): tokens and components for
React Native / Expo. Apps install it from this repository and import from `dusan-ui`.

See `DESIGN.md` for the rules. Short version: use these components and tokens; never copy one into an
app or hard-code a color or size that has a token.

## Use it in an app

```bash
npm install github:Dusan-38726/dusan-ui#<tag or commit>
```

The package needs these in the app (it does not bring its own): `expo-blur`, `lucide-react-native`,
`react-native-svg`. They are peer dependencies, so each app keeps its own version.

```tsx
import { Glass, GlassButton, Icon } from 'dusan-ui';
import { Plus } from 'lucide-react-native';

<GlassButton label="Add" onPress={add}><Icon as={Plus} size={16} color="#fff" /></GlassButton>
```

## Contents

- `tokens`: glass recipe, sizes, icon line weight
- `Icon`: a Lucide icon drawn at the shared line weight (`iconStroke`, `iconInk`)
- `Glass`, `GLASS_CIRCLE`, `GlassButton`: frosted glass and the round glass button
- `ThemeProvider`, `useTheme`, `Theme`: the colors components read; each app gives its own
- `FilterPill`: a filter, chip or dropdown pill, one size (31pt)
- `Button`: a button that does something (variants default, secondary, outline, ghost, destructive, link; 48pt, or `sm` 31pt)
- `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSeparator`: the drop-down menu card and its rows
- `NamePill`: the glass name pill with a chevron

## Gallery

Every component, drawn by the real component with the values Setlist uses today and the Mixer's:

```bash
npm install
npm run gallery      # writes gallery/dist/index.html: open it in a browser
npm run typecheck
```
