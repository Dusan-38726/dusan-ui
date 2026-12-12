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

## Versions

Tag every release (`v0.2.0`). Apps pin a tag or commit. 0.x: any release may change a component.
