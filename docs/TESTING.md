# Manual test and rollback

**Reported target environment:** Mother is running Zen **1.26b** (Beta/stable channel), as reported by the user on 2026-12-14. This is a target for the first manual trial, not a verified compatibility result.

No browser automation or live-profile test has been performed. Use this checklist for the first manual trial on Mother.

## Before installing

- Save a copy of the active `userChrome.css`.
- Remove the earlier navigation-button offset/transform CSS block from the active stylesheet. That block only moved the controls within the sidebar and can conflict visually with this mod.
- Confirm the current Zen layout and version in **about:support** or Zen Settings.

## Expected behavior

1. Install and enable the mod in Sine, then restart Zen.
2. Enable compact mode and the single-toolbar layout.
3. Move the pointer to the top edge. Back, Forward, and Reload/Stop should appear in the upper strip.
4. Confirm the URL bar remains in its existing sidebar location.
5. Confirm the other sidebar controls and pinned items remain in place.
6. Visit two pages, use Back and Forward, and open the Back button's history menu. Verify the buttons behave like Zen's native controls.
7. Start a page load and confirm Reload changes to Stop as expected.
8. Move the pointer away and confirm the top strip collapses according to Zen's normal compact-mode timing.
9. Turn compact mode off. The three controls should return to Zen's native sidebar toolbar area.
10. Turn compact mode on again, then switch away from single-toolbar mode. The controls should return to the regular nav-bar area.
11. Restart Zen once and repeat steps 2–8 to verify startup placement.

## Rollback

1. Disable or remove the mod in Sine.
2. Restart Zen. Its own layout manager should rebuild the native control placement.
3. If the controls look misplaced before restarting, turn compact mode off and restart.
4. Restore the saved `userChrome.css` if you removed more than the earlier offset block.

Do not install on Carcosa until Mother passes the checks above. Once it does, add the same repository to Sine on Carcosa and repeat the expected-behavior checks there.

## Report back

If anything fails, report:

- Zen version and operating system.
- Which numbered step failed.
- Whether the three controls appeared in the sidebar, top strip, both, or neither.
- Whether the URL bar or any other sidebar controls moved.
- A screenshot of the browser UI; a Sine console error if one appears.
