# Troubleshooting

## The mod is installed but nothing moves

- Confirm the mod is enabled in Sine Mods.
- Confirm **Enable installing JS from unofficial sources** is enabled in Sine.
- Restart Zen after changing either setting.
- Confirm both compact mode and single-toolbar mode are active.
- Open the Browser Console and look for messages beginning `[Compact Topbar Navigation]` or errors from `nav-controls.uc.js`.

## Controls stay in the sidebar

Zen may have changed a widget ID or delayed its layout update. Check that the controls still exist as `#back-button`, `#forward-button`, and `#stop-reload-button`, and that the top strip still uses `#zen-appcontent-navbar-container`. Record the Zen version before changing the script.

## Controls move but cannot be clicked

The mod's stylesheet raises the controls above the top-edge hitbox used by the user's current `userChrome.css`. Check that the mod's `styles.css` is enabled. For diagnosis, temporarily disable the user's topbar `::after` hitbox rule, restart, and test again; restore the rule afterward.

## A control is missing

The Reload/Stop control uses a combined widget in current Zen builds. If Zen changes that widget or omits one of the three expected IDs, the script moves only the controls it finds. Do not substitute cloned buttons; update the ID mapping to the current native widget instead.

## Layout changes leave controls in the wrong place

Turn compact mode off, disable the mod in Sine, and restart Zen. If the wrong placement persists, restore the original userChrome stylesheet and send the test details listed in [Manual test and rollback](TESTING.md).

## Sine does not load the JavaScript

This is an unpublished custom mod. Verify the global Sine option for JavaScript from unofficial sources, then restart. The mod's CSS may load even when its script is blocked, so CSS-only visibility is not proof that the relocation code is running.
