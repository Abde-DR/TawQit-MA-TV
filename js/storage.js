/* Tawkit-MA — LocalStorage Settings Manager (Zero Tracking, Offline-Safe) */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'tawkit_ma_settings_v1';

  const DEFAULT_SETTINGS = {
    lang: 'ar',
    theme: 'dark', // 'dark' | 'green' | 'light'
    regionId: 'rabat-sale-kenitra',
    cityId: 'rabat',
    mosqueName: '',
    tzMode: 'gmt1', // 'gmt1' | 'gmt' | 'device'
    clock24h: true,
    showSeconds: true,
    hijriAdjust: 0, // -2 to +2 days
    clockOffsetMinutes: 0, // manual RTC correction (minutes)
    clockOffsetSeconds: 0, // fine RTC correction (seconds)
    iqamaMinutes: {
      fajr: 20,
      dhuhr: 15,
      asr: 15,
      maghrib: 5,
      isha: 15
    },
    prayerOffsets: {
      fajr: 0,
      sunrise: 0,
      dhuhr: 0,
      asr: 0,
      maghrib: 0,
      isha: 0
    },
    adhanAlertSeconds: 120,
    enableSoundAlert: false,
    contentRotateSeconds: 20,
    contentMode: 'auto', // 'auto' | 'verses' | 'hadiths' | 'adhkar'
    keepScreenOn: true,
    dimAtNight: false
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function clampInt(val, min, max, fallback) {
    const n = parseInt(val, 10);
    if (Number.isNaN(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function normalize(raw) {
    const base = deepClone(DEFAULT_SETTINGS);
    if (!raw || typeof raw !== 'object') return base;

    if (['ar', 'fr', 'zgh'].includes(raw.lang)) base.lang = raw.lang;
    if (['dark', 'green', 'light'].includes(raw.theme)) base.theme = raw.theme;
    if (typeof raw.regionId === 'string' && raw.regionId) base.regionId = raw.regionId;
    if (typeof raw.cityId === 'string' && raw.cityId) base.cityId = raw.cityId;
    if (typeof raw.mosqueName === 'string') base.mosqueName = raw.mosqueName.slice(0, 80);
    if (['gmt1', 'gmt', 'device'].includes(raw.tzMode)) base.tzMode = raw.tzMode;

    base.clock24h = raw.clock24h !== false;
    base.showSeconds = raw.showSeconds !== false;
    base.hijriAdjust = clampInt(raw.hijriAdjust, -2, 2, 0);
    base.clockOffsetMinutes = clampInt(raw.clockOffsetMinutes, -720, 720, 0);
    base.clockOffsetSeconds = clampInt(raw.clockOffsetSeconds, -59, 59, 0);
    base.adhanAlertSeconds = clampInt(raw.adhanAlertSeconds, 15, 600, 120);
    base.enableSoundAlert = Boolean(raw.enableSoundAlert);
    base.contentRotateSeconds = clampInt(raw.contentRotateSeconds, 8, 120, 20);
    if (['auto', 'verses', 'hadiths', 'adhkar'].includes(raw.contentMode)) {
      base.contentMode = raw.contentMode;
    }
    base.keepScreenOn = raw.keepScreenOn !== false;
    base.dimAtNight = Boolean(raw.dimAtNight);

    if (raw.iqamaMinutes && typeof raw.iqamaMinutes === 'object') {
      ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach((k) => {
        base.iqamaMinutes[k] = clampInt(raw.iqamaMinutes[k], 1, 60, DEFAULT_SETTINGS.iqamaMinutes[k]);
      });
    }

    if (raw.prayerOffsets && typeof raw.prayerOffsets === 'object') {
      ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach((k) => {
        base.prayerOffsets[k] = clampInt(raw.prayerOffsets[k], -30, 30, 0);
      });
    }

    return base;
  }

  function loadSettings() {
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY);
      if (!saved) return deepClone(DEFAULT_SETTINGS);
      let parsed;
      try {
        parsed = JSON.parse(saved);
      } catch (e) {
        // Corrupted localStorage data - reset to defaults
        console.error('Step 2.1 ERROR: Failed to parse localStorage data, resetting:', e.message);
        global.localStorage.removeItem(STORAGE_KEY);
        return deepClone(DEFAULT_SETTINGS);
      }
      return normalize(parsed);
    } catch (e) {
      console.error('Step 2.2 ERROR in normalize after parse:', e.stack);
      return deepClone(DEFAULT_SETTINGS);
    }
  }

  function saveSettings(settings) {
    const clean = normalize(settings);
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetSettings() {
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore storage errors
    }
    return deepClone(DEFAULT_SETTINGS);
  }

  global.TawkitStorage = {
    STORAGE_KEY,
    DEFAULT_SETTINGS: deepClone(DEFAULT_SETTINGS),
    loadSettings,
    saveSettings,
    resetSettings,
    normalize
  };
})(window);
