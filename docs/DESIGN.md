# Behavior and implementation

## User goal

In compact single-toolbar mode, move only Back, Forward, and Reload/Stop from the sidebar strip into the upper strip. Keep the URL bar in its existing location, keep the remaining sidebar controls untouched, and let Zen's top-edge hover behavior show and hide the upper strip.

## Relevant Zen structure

Zen's single-toolbar layout normally routes ordinary navigation widgets into `#zen-sidebar-top-buttons-customization-target`. The top edge strip is `#zen-appcontent-navbar-wrapper`, with `#zen-appcontent-navbar-container` as its inner container. Zen's compact-mode manager already tracks the wrapper as a top-edge hoverable element.

This mod uses the following three existing widget IDs:

- `#back-button`
- `#forward-button`
- `#stop-reload-button`

It moves those native nodes into a small HTML wrapper inside `#zen-appcontent-navbar-container`. It does not create replacement buttons. Their native command handlers, state, tooltips, and context menus therefore remain attached.

The address bar (`#urlbar-container`) is deliberately not selected or moved.

## Activation and restoration

The mod is active only when the document root has both:

- `zen-compact-mode="true"`
- `zen-single-toolbar="true"`

When that condition ends, the controls are returned to Zen's sidebar top-button customization target if single-toolbar mode remains active, or to the regular nav-bar customization target otherwise. Before the toolbar customization UI opens, the mod restores the controls so Zen can manage them normally; it retries after customization closes.

A narrow MutationObserver watches the two native customization targets, the topbar container, and the two layout attributes. It does not observe page content. This allows the mod to reapply its placement after Zen itself reparents toolbar widgets.

## CSS relationship

`styles.css` only makes the wrapper and buttons clickable above the user's existing top-edge activation hitbox. It does not position the controls with transforms or fixed coordinates. Zen's own topbar wrapper remains responsible for reveal, animation, and collapse.

## Compatibility boundary

Zen's browser UI is internal and can change between releases. If Zen changes any of these IDs, the target container, or its layout update sequence, the script may need adjustment. The project is experimental until manually tested on the user's current Zen release on Mother and then mirrored to Carcosa.
