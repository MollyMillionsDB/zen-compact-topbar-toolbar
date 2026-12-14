# Compact Topbar Navigation for Zen

A small Sine mod that moves Zen's native **Back**, **Forward**, and **Reload/Stop** controls from the sidebar strip into Zen's upper toolbar while compact mode is active.

The address bar stays where Zen currently places it. The controls remain Zen's original buttons, so their native commands, disabled state, tooltips, and history menus are retained.

> **Status: prototype.** This project has not yet been tested in the user's Zen profile. It is intentionally limited to the requested three controls and should be validated manually on Mother before installing the same mod on Carcosa.

## What it changes

When both Zen compact mode and single-toolbar mode are active, the mod moves:

- `#back-button`
- `#forward-button`
- `#stop-reload-button` (Zen's combined reload/stop control)

into `#zen-appcontent-navbar-container`, the top strip that Zen's compact-mode manager already expands on top-edge hover and collapses afterward.

It leaves the URL bar, sidebar buttons, window controls, and other toolbar items alone. When the relevant layout is turned off, it returns the three controls to Zen's native toolbar area.

## Requirements

- Zen Browser with compact mode and single-toolbar mode.
- Sine, because native Zen Mods support CSS only and this mod uses JavaScript to move existing browser UI widgets.
- Sine's **Enable installing JS from unofficial sources** setting, because this repository is not in Sine's reviewed store. This is a global Sine setting for unofficial JavaScript mods, not a permission limited to this project. Review `nav-controls.uc.js` before enabling it.

The mod itself contains source files only. It does not ship an `.exe`, AppImage, or other binary.

## Install

1. Install Sine for your Zen profile if it is not already present. See [Sine's installation guide](https://github.com/CosmoCreeper/Sine).
2. In Zen settings, open **Sine Mods** and enable **Enable installing JS from unofficial sources**.
3. Add this repository as a custom mod:
   `https://github.com/MollyMillionsDB/zen-compact-topbar-toolbar`
4. Enable **Compact Topbar Navigation** in Sine and restart Zen.
5. Turn on Zen's compact mode and single-toolbar layout. Hover the top edge: the three controls should appear in the upper strip and collapse with it.

For the first trial, install only on Mother. See [manual test and rollback](docs/TESTING.md). Once the layout is confirmed, add the same repository to Sine on Carcosa.

## Update

Use Sine's update control for the mod, then restart Zen. Sine fetches the source from this repository; no platform-specific package is needed.

## Uninstall

Disable or remove the mod in **Sine Mods**, then restart Zen. On the next startup, Zen will rebuild the controls in its normal location. If you need to restore immediately before restarting, toggle compact mode off and back on once after disabling the mod.

## Documentation

- [Installation and security notes](docs/INSTALL.md)
- [Behavior and implementation](docs/DESIGN.md)
- [Manual test and rollback](docs/TESTING.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Development notes](docs/DEVELOPMENT.md)
