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
5. **Dark first.** Dark mode is designed first; light mode follows once dark is agreed.
6. **Icons.** Thin-line Lucide icons only, drawn through `Icon` so the line weight is the same
   everywhere. Filled icons are the exception (a heart, a play button) and use `filled`.
7. **Moving code is not changing design.** When a component moves into the package, the app must look
   the same afterwards. A visual change is its own commit with its own version.
8. **Peer dependencies.** New native libraries need a new app build, so adding one is a deliberate choice.

## Naming and grouping: shadcn/ui is the reference

When naming or grouping a component, prop or color role, look at https://ui.shadcn.com first and follow it
where the meaning matches, so the next person (or Claude) finds what they expect. What has no counterpart
there gets a name of its own, and is listed below so it is clear why.

| Here | shadcn/ui |
|---|---|
| `Button` | Button. `variant`: `default`, `secondary`, `outline`, `ghost`, `destructive` (`link` when we need it). `size`: `default` (48pt, thumb size, not shadcn's mouse size) and `sm` (31pt) |
| `DropdownMenuContent`, `DropdownMenuItem` (`variant="destructive"`), `DropdownMenuSeparator` | Dropdown Menu |
| `Theme` roles: `foreground`, `mutedForeground`, `primary` / `primaryForeground`, `secondary` / `secondaryForeground`, `destructive`, `popover`, `border`, `accent`, `separator` | the same names. A fill, and the text on it named after the fill (`...Foreground`) |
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
