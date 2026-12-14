# Development notes

## Source layout

- `theme.json`: Sine manifest.
- `nav-controls.uc.js`: browser-window script that moves the three native widgets and restores them when the target layout ends.
- `styles.css`: minimal hitbox and pointer-interaction support.
- `docs/`: installation, behavior, test, rollback, and troubleshooting guidance.

There is no build step or generated output. Sine consumes the source files directly from the repository. No platform-specific executable is required.

## Change discipline

- Keep the scope to the three requested native controls unless the owner asks for more.
- Never clone the native controls; that would lose command state, history menus, or accessibility behavior.
- Do not use absolute offsets or transforms as a substitute for reparenting.
- Preserve the URL bar and all other toolbar widgets.
- Keep platform-specific profile paths out of the implementation; Sine owns installation on Windows and Linux.
- If Zen's DOM changes, inspect its current source and update the compatibility notes and manual test checklist before changing selectors.

## Versioning

Bump the `version` field in `theme.json` for user-facing updates. Sine users should update the mod and restart Zen before testing a changed script.

## Manual validation

The release gate is the checklist in [TESTING.md](TESTING.md). Record the tested Zen version, OS, layout settings, result, and any remaining failure mode in this repository before calling a version verified.
