/*
 * Compact Topbar Navigation for Zen
 *
 * Moves Zen's native Back, Forward, and Reload/Stop controls into the
 * app-content top strip only while compact mode and single-toolbar mode
 * are both active. The native controls are moved, never cloned.
 */
(() => {
  "use strict";

  const STATE_KEY = "__compactTopbarNavigation";
  if (window[STATE_KEY]) {
    return;
  }

  const BUTTON_IDS = ["back-button", "forward-button", "stop-reload-button"];
  const TOPBAR_GROUP_ID = "compact-topbar-navigation-controls";
  const root = document.documentElement;

  let observer = null;
  let queued = false;

  const isCompactSingleToolbar = () =>
    root.getAttribute("zen-compact-mode") === "true" &&
    root.getAttribute("zen-single-toolbar") === "true";

  const getButtons = () =>
    BUTTON_IDS.map(id => document.getElementById(id)).filter(Boolean);

  function makeTopbarGroup() {
    const host = document.getElementById("zen-appcontent-navbar-container");
    if (!host) {
      return null;
    }

    let group = document.getElementById(TOPBAR_GROUP_ID);
    if (!group || group.parentElement !== host) {
      group = document.createElementNS(
        "http://www.w3.org/1999/xhtml",
        "div"
      );
      group.id = TOPBAR_GROUP_ID;
      group.setAttribute("role", "toolbar");
      group.setAttribute("aria-label", "Navigation");
      host.prepend(group);
    }

    return group;
  }

  function moveToTopbar() {
    const buttons = getButtons();
    if (!buttons.length) {
      return;
    }

    const group = makeTopbarGroup();
    if (!group) {
      return;
    }

    const moved = [];
    for (const button of buttons) {
      if (button.parentElement !== group) {
        group.append(button);
        moved.push(button.id);
      }
    }

    if (moved.length) {
      console.debug(
        "[Compact Topbar Navigation] Moved native controls to the top strip:",
        moved.join(", ")
      );
    }
  }

  function restoreToZenArea() {
    const group = document.getElementById(TOPBAR_GROUP_ID);
    if (!group) {
      return;
    }

    const singleToolbar = root.getAttribute("zen-single-toolbar") === "true";
    const destination = document.getElementById(
      singleToolbar
        ? "zen-sidebar-top-buttons-customization-target"
        : "nav-bar-customization-target"
    );
    if (!destination) {
      return;
    }

    const anchor = document.getElementById(
      singleToolbar
        ? "zen-sidebar-top-buttons-separator"
        : "urlbar-container"
    );
    const insertBefore =
      anchor?.parentElement === destination ? anchor : null;

    for (const id of BUTTON_IDS) {
      const button = document.getElementById(id);
      if (button && button.parentElement !== destination) {
        destination.insertBefore(button, insertBefore);
      }
    }

    group.remove();
    console.debug(
      "[Compact Topbar Navigation] Returned native controls to Zen's toolbar area."
    );
  }

  function reconcile() {
    queued = false;

    // Let Zen's customization flow own widget placement while its editor is
    // open. aftercustomization schedules a fresh reconciliation.
    if (root.hasAttribute("customizing")) {
      return;
    }

    if (isCompactSingleToolbar()) {
      moveToTopbar();
    } else {
      restoreToZenArea();
    }
  }

  function scheduleReconcile() {
    if (queued) {
      return;
    }
    queued = true;
    window.requestAnimationFrame(reconcile);
  }

  function restoreBeforeCustomization() {
    restoreToZenArea();
  }

  function initialize() {
    observer = new MutationObserver(scheduleReconcile);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["zen-compact-mode", "zen-single-toolbar"],
    });

    // Zen reparents these widgets while changing toolbar layouts. Watching
    // only the native toolbar targets and topbar avoids observing page content.
    for (const id of [
      "zen-sidebar-top-buttons-customization-target",
      "nav-bar-customization-target",
      "zen-appcontent-navbar-container",
    ]) {
      const node = document.getElementById(id);
      if (node) {
        observer.observe(node, {
          childList: true,
          subtree: id === "zen-appcontent-navbar-container",
        });
      }
    }

    window.addEventListener(
      "customizationstarting",
      restoreBeforeCustomization
    );
    window.addEventListener("aftercustomization", scheduleReconcile);
    window.addEventListener("ZenCompactMode:LayoutUpdate", scheduleReconcile);
    window.addEventListener(
      "unload",
      () => {
        observer?.disconnect();
        delete window[STATE_KEY];
      },
      { once: true }
    );

    scheduleReconcile();
  }

  window[STATE_KEY] = { scheduleReconcile };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
