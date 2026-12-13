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
where the meaning matches, so the next person (or Claude) finds what they expect.

- **Components** are named as shadcn names them, grouped by what the thing is: Button, Input, Select,
  Dropdown Menu, Dialog, Sheet (our drawer), Tabs, Badge, Toast. What differs gets a name of its own, not a
  prefix on a shared one (a filter pill is not a Button).
- **Button kinds** follow shadcn's variants: primary (its "default"), `plain` (its "secondary"), `secondary`
  (its "outline"), `ghost`, `destructive`. Today `plain` and `secondary` read the other way round from
  shadcn's "secondary" and "outline": rename them together in one change, in the package and every app.
- **Sizes:** `control` and `compact`. Mobile thumb size, not shadcn's mouse size: an action is 48pt.
- **Colors** are roles, named by what they are for, with the text drawn on a fill named after the fill
  (`pill` and `pillText`, like shadcn's `primary` and `primary-foreground`).
- **Examples** for every component sit in the gallery, with each state: default, pressed, disabled, active.

## Versions

Tag every release (`v0.2.0`). Apps pin a tag or commit. 0.x: any release may change a component.
