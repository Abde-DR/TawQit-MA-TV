/* Tawkit-MA — Main Dashboard & Settings Controller
 * Offline-first, zero ads, zero tracking, 10-foot TV UI ready.
 */
(function () {
  'use strict';

  const Storage = window.TawkitStorage;
  const I18n = window.TawkitI18n;
  const Prayer = window.TawkitPrayer;
  const WakeLock = window.TawkitWakeLock;
  const DPad = window.TawkitDPad;

  const PRAYER_ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const FARD_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  const PRAYER_ICONS = {
    fajr: '<svg ...>',
    sunrise: '<svg ...>',
    dhuhr: '<svg ...>',
    asr: '<svg ...>',
    maghrib: '<svg ...>',
    isha: '<svg ...>'
  };

  // Minimal embedded fallback for direct file:// usage when fetch is blocked
  const FALLBACK_CITIES_DATA = { ... };
  const FALLBACK_CONTENT_DATA = { ... };

  // App state
  let settings = Storage.loadSettings();
  let draft = null;
  let citiesData = FALLBACK_CITIES_DATA;
  let contentData = FALLBACK_CONTENT_DATA;
  let cachedDayKey = '';
  let cachedDayTimes = null;
  let contentIndex = 0;
  let lastContentRotateAt = Date.now();
  let lastActivePoolKey = '';
  let adhanDismissedKey = '';
  let adhanPlayedKey = '';
  let manualAdhanPreview = false;
  let lastFocusBeforeModal = null;
  let toastTimer = null;
  let wakeActive = false;

  // DOM helper
  const $ = (id) => document.getElementById(id);

  // ... (continues with many more functions) ...

  async function init() {
    applyThemeAndDirection(settings);
    bindEvents();

    DPad.init({
      onOpenSettings: openSettings,
      onToggleFullscreen: toggleFullscreen,
      onBack: () => {
        if (!$('adhanOverlay').hidden) {
          return dismissAdhanOverlay();
        }
        if (!$('settingsModal').hidden) {
          return closeSettings(true);
        }
        return false;
      }
    });

    WakeLock.init(settings.keepScreenOn, (active) => {
      wakeActive = active;
      updateWakeBadge();
    });

    await loadJsonData();
    cachedDayKey = '';
    renderStaticTexts(settings);
    tick(false);
    setInterval(() => tick(false), 1000);
    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();