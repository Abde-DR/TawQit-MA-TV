/* Tawkit-MA — TV Remote / D-Pad & Keyboard Navigation Manager
 * Handles ArrowUp / ArrowDown / ArrowLeft / ArrowRight, Enter/OK, Escape/Back.
 * Also handles Android TV keyCode mappings: 19=DPAD_UP, 20=DPAD_DOWN, 21=DPAD_LEFT, 22=DPAD_RIGHT,
 * 23=BACK, 66=ENTER, 4=NAVIGATION_HOME.
 * Keeps focus neatly trapped inside open modals for Android TV 10-foot UX.
 */
(function (global) {
  'use strict';

  const FOCUSABLE_SELECTOR = [
    'button:not([disabled])',
    'select:not([disabled])',
    'input:not([disabled]):not([type= hidden])',
    '[tabindex=0]'
  ].join(',');

  function isVisible(el) {
    if (!el) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function getScopeContainer() {
    const adhanOverlay = document.getElementById('adhanOverlay');
    if (adhanOverlay && !adhanOverlay.hidden) return adhanOverlay;

    const modal = document.getElementById('settingsModal');
    if (modal && !modal.hidden) return modal;

    return document.body;
  }

  function getFocusableItems(scope) {
    return Array.from(scope.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isVisible);
  }

  function moveFocusDirectional(current, key, items) {
    if (!current || items.length === 0) {
      if (items[0]) items[0].focus();
      return;
    }

    const curRect = current.getBoundingClientRect();
    const curX = curRect.left + curRect.width / 2;
    const curY = curRect.top + curRect.height / 2;

    let best = null;
    let bestScore = Infinity;

    for (let i = 0; i < items.length; i++) {
      const el = items[i];
      if (el === current) continue;
      const r = el.getBoundingClientRect();
      const ex = r.left + r.width / 2;
      const ey = r.top + r.height / 2;
      const dx = ex - curX;
      const dy = ey - curY;

      let primary = 0;
      let ortho = 0;

      // Map both Arrow keys AND Android keyCodes
      if (key === 'ArrowRight' || key === '22') {
        if (dx <= 6) continue;
        primary = dx;
        ortho = Math.abs(dy);
      } else if (key === 'ArrowLeft' || key === '21') {
        if (dx >= -6) continue;
        primary = -dx;
        ortho = Math.abs(dy);
      } else if (key === 'ArrowDown' || key === '20') {
        if (dy <= 6) continue;
        primary = dy;
        ortho = Math.abs(dx);
      } else if (key === 'ArrowUp' || key === '19') {
        if (dy >= -6) continue;
        primary = -dy;
        ortho = Math.abs(dx);
      }

      // Strongly prefer elements aligned on the same row/column
      const score = primary + ortho * 2.4;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }

    if (best) {
      best.focus({ preventScroll: false });
      try {
        best.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      } catch (e) {
        // ignore old browsers
      }
      return;
    }

    // Fallback sequential wrap inside modal tabs/rows for ArrowLeft/Right or Up/Down
    const idx = items.indexOf(current);
    if (idx === -1) {
      items[0].focus();
      return;
    }
    const dir = (key === 'ArrowDown' || key === 'ArrowRight' || key === '20' || key === '22') ? 1 : -1;
    const nextIdx = (idx + dir + items.length) % items.length;
    items[nextIdx].focus();
    }
  }

  function init(callbacks) {
    const cb = callbacks || {};

    document.addEventListener('keydown', (event) => {
      const key = event.key;
      const code = event.keyCode;
      const active = document.activeElement;
      const tag = active ? active.tagName.toUpperCase() : '';
      const inputType = active && active.type ? active.type.toLowerCase() : '';
      const isTextEditing = (tag === 'INPUT' && (inputType === 'text' || inputType === 'search')) || tag === 'TEXTAREA';
      const isNumberInput = tag === 'INPUT' && inputType === 'number';
      const isSelect = tag === 'SELECT';

      // Shortcut: S opens settings from dashboard
      if ((key === 's' || key === 'S') && !isTextEditing && getScopeContainer() === document.body) {
        event.preventDefault();
        if (typeof cb.onOpenSettings === 'function') cb.onOpenSettings();
        return;
      }

      // Shortcut: F toggles fullscreen from dashboard
      if ((key === 'f' || key === 'F') && !isTextEditing && getScopeContainer() === document.body) {
        event.preventDefault();
        if (typeof cb.onToggleFullscreen === 'function') cb.onToggleFullscreen();
        return;
      }

      // Back / Escape handling (TV remote back button sends Escape or Backspace or BrowserBack)
      if (key === 'Escape' || key === 'BrowserBack' || (key === 'Backspace' && !isTextEditing && !isNumberInput) || code === 23) {
        const handled = typeof cb.onBack === 'function' ? cb.onBack() : false;
        if (handled) {
          event.preventDefault();
          return;
        }
      }

      // Arrow keys handling (including Android keyCodes 19-22)
      if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight' ||
          code === 19 || code === 20 || code === 21 || code === 22) {
        // Allow native editing on text cursor movement
        if (isTextEditing && (key === 'ArrowLeft' || key === 'ArrowRight')) {
          return;
        }
        // Allow native Up/Down value increment inside number inputs
        if (isNumberInput && (key === 'ArrowUp' || key === 'ArrowDown')) {
          return;
        }

        const scope = getScopeContainer();
        const items = getFocusableItems(scope);
        if (items.length === 0) return;

        event.preventDefault();
        if (!scope.contains(active) || active === document.body) {
          items[0].focus();
          return;
        }
        moveFocusDirectional(active, key, items);
        return;
      }

      // Enter/OK activation for custom focusable buttons/cards
      if (key === 'Enter' || key === 'OK' || key === 'Select' || code === 66) {
        if (active && active.getAttribute('role') === 'tab') {
          event.preventDefault();
          active.click();
        } else if (active && active.getAttribute('data-action') === 'stepper') {
          event.preventDefault();
          active.click();
        }
      }
    });
  }

  global.TawkitDPad = {
    init,
    getFocusableItems
  };
})(window);

