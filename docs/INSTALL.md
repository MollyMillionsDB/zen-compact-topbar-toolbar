# Installation and security notes

## Supported setup

The mod is a Sine package, not a compiled application. Sine manages the same repository on Windows and Linux; the mod has no OS-specific paths and ships no executable or AppImage.

Required:

- Zen Browser with compact mode and single-toolbar mode.
- Sine installed in the Zen profile where the mod will be used.
- Sine's **Enable installing JS from unofficial sources** option enabled. This repository is not in Sine's reviewed store, so its JavaScript will otherwise not run.

The Sine option is global for unofficial JavaScript mods. It is not scoped to this mod. The mod only reads and rearranges browser UI elements in the open Zen window; it does not make network requests, read website content, or access personal files. Review `nav-controls.uc.js` before enabling the setting.

## Mother (Windows) and Carcosa (Linux)

Repeat these steps separately in each device's Zen profile:

1. Check whether **Sine Mods** appears in Zen Settings. If it does, Sine is already installed for that profile.
2. If Sine is absent, use [Sine's current installation guide](https://github.com/sineorg/docs/blob/main/src/installation.md). Its installer is separate from this project; this repository neither bundles nor runs it. If you want to avoid downloaded binaries altogether, use the manual setup option described there, which is more involved.
3. Open Zen Settings → **Sine Mods**.
4. Enable **Enable installing JS from unofficial sources**.
5. Add `https://github.com/MollyMillionsDB/zen-compact-topbar-toolbar` as a custom mod.
6. Enable **Compact Topbar Navigation**, then restart Zen.
7. Confirm Zen is using compact mode and single-toolbar mode.

No user profile path needs to be edited manually. Sine handles mod files and updates on both operating systems.

## Updating

Use Sine's update action for the mod, then restart Zen. If a changed version does not appear, use Sine's reload/update control and restart the browser once more.

## Removing

Disable or remove the mod in Sine Mods and restart Zen. Zen reconstructs its native toolbar widgets on startup. If controls are temporarily in an unexpected position before restart, turn compact mode off; the mod returns the widgets to Zen's toolbar area when its layout observer runs.
