/* Tawkit-MA — Wake Lock / Keep Screen On Helper */
(function (global) {
  'use strict';

  let wakeLockSentinel = null;
  let enabled = true;
  let statusCallback = null;

  function notify(active) {
    if (typeof statusCallback === 'function') {
      statusCallback(Boolean(active));
    }
  }

  async function requestWakeLock() {
    if (!enabled) {
      await releaseWakeLock();
      return false;
    }
    if (!('wakeLock' in navigator) || !navigator.wakeLock.request) {
      notify(false);
      return false;
    }
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        if (document.visibilityState === 'visible' && enabled) {
          notify(false);
        }
      });
      notify(true);
      return true;
    } catch (e) {
      notify(false);
      return false;
    }
  }

  async function releaseWakeLock() {
    if (wakeLockSentinel) {
      try {
        await wakeLockSentinel.release();
      } catch (e) {
        // ignore
      }
      wakeLockSentinel = null;
    }
    notify(false);
  }

  function setEnabled(nextEnabled) {
    enabled = Boolean(nextEnabled);
    if (enabled) {
      requestWakeLock();
    } else {
      releaseWakeLock();
    }
  }

  function init(initialEnabled, onStatusChange) {
    statusCallback = onStatusChange;
    enabled = Boolean(initialEnabled);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && enabled && !wakeLockSentinel) {
        requestWakeLock();
      }
    });

    // Some WebViews require a user gesture before granting wake lock
    const retryOnGesture = () => {
      if (enabled && !wakeLockSentinel) {
        requestWakeLock();
      }
    };
    window.addEventListener('click', retryOnGesture, { passive: true });
    window.addEventListener('keydown', retryOnGesture, { passive: true });

    if (enabled) {
      requestWakeLock();
    } else {
      notify(false);
    }
  }

  global.TawkitWakeLock = {
    init,
    setEnabled,
    requestWakeLock,
    releaseWakeLock,
    isActive: () => Boolean(wakeLockSentinel)
  };
})(window);
