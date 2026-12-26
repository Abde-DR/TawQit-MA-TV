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

  // Ensure D-Pad initializes independently even if prayer calc fails
  // This guarantees remote navigation always responds on Android TV
  try {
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
  } catch (e) {
    // D-Pad init failed - still set up basic keyboard fallback
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' || event.key === 'Backspace') {
        event.preventDefault();
      }
    });
  }

  const PRAYER_ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const FARD_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  const PRAYER_ICONS = {
    fajr: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    sunrise: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M4.93 10.93l1.41 1.41M2 18h20M17.66 12.34l1.41-1.41M16 18a4 4 0 0 0-8 0"/></svg>',
    dhuhr: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    asr: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2M4.93 10.93l1.41 1.41M2 18h20M17.66 12.34l1.41-1.41M16 18a4 4 0 0 0-8 0"/><path d="M8 6l4 4 4-4"/></svg>',
    maghrib: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10v8M12 18l-3-3M12 18l3-3M2 22h20M16 14a4 4 0 0 0-8 0"/></svg>',
    isha: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4M21 5h-4"/></svg>'
  };

  // Minimal embedded fallback for direct file:// usage when fetch is blocked
  const FALLBACK_CITIES_DATA = window.__TAWKIT_EMBEDDED_CITIES || {
    metadata: {
      country: 'Morocco',
      countryAr: 'المملكة المغربية',
      fajrAngle: 19.0,
      ishaAngle: 17.0,
      asrFactor: 1
    },
    regions: [
      {
        id: 'rabat-sale-kenitra',
        nameAr: 'الرباط - سلا - القنيطرة',
        nameFr: 'Rabat-Salé-Kénitra',
        nameZgh: 'ⵕⵕⴱⴰⵟ - ⵙⵍⴰ - ⵇⵏⵉⵟⵕⴰ',
        cities: [
          { id: 'rabat', nameAr: 'الرباط', nameFr: 'Rabat', nameZgh: 'ⵕⵕⴱⴰⵟ', lat: 34.0209, lng: -6.8416, elev: 75, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
        ]
      },
      {
        id: 'casablanca-settat',
        nameAr: 'الدار البيضاء - سطات',
        nameFr: 'Casablanca-Settat',
        nameZgh: 'ⵜⵉⴳⵎⵎⵉ ⵜⵓⵎⵍⵉⵍⵜ - ⵙⵟⵟⴰⵜ',
        cities: [
          { id: 'casablanca', nameAr: 'الدار البيضاء', nameFr: 'Casablanca', nameZgh: 'ⴰⵏⴼⴰ', lat: 33.5731, lng: -7.5898, elev: 30, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
        ]
      }
    ]
  };

  const FALLBACK_CONTENT_DATA = {
    verses: [
      { text: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا', source: 'سورة النساء — الآية 103', sourceFr: 'Sourate An-Nisa — v. 103', sourceZgh: 'ⵜⴰⵙⵙⵓⵔⵜ ⵏ ⵜⵎⵖⴰⵔⵉⵏ — 103' },
      { text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', source: 'سورة الرعد — الآية 28', sourceFr: "Sourate Ar-Ra'd — v. 28", sourceZgh: 'ⵜⴰⵙⵙⵓⵔⵜ ⵏ ⵓⴳⴳⵉⴳ — 28' }
    ],
    hadiths: [
      { text: 'الدُّعَاءُ بَيْنَ الأَذَانِ وَالإِقَامَةِ لَا يُرَدُّ.', source: 'رواه أبو داود والترمذي', sourceFr: 'Abou Dawoud & At-Tirmidhi', sourceZgh: 'ⴰⴱⵓ ⴷⴰⵡⵓⴷ ⴷ ⵜⵜⵉⵔⵎⵉⴷⵉ' }
    ],
    adhkarMorning: [
      { text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.', source: 'أذكار الصباح', sourceFr: 'Invocations du matin', sourceZgh: 'ⵉⴹⴽⴰⵕⵏ ⵏ ⵜⵉⴼⴰⵡⵜ' }
    ],
    adhkarEvening: [
      { text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.', source: 'أذكار المساء', sourceFr: 'Invocations du soir', sourceZgh: 'ⵉⴹⴽⴰⵕⵏ ⵏ ⵜⴰⴷⴳⴳⵯⴰⵜ' }
    ],
    adhkarAfterPrayer: [
      { text: 'أَسْتَغْفِرُ اللَّهَ (ثَلَاثًا) — اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.', source: 'أذكار بعد الصلاة', sourceFr: 'Invocations après la prière', sourceZgh: 'ⵉⴹⴽⴰⵕⵏ ⴷⴼⴼⵉⵔ ⵜⵥⴰⵍⵍⵉⵜ' }
    ]
  };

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

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function findRegionAndCity(regionId, cityId) {
    const regions = citiesData.regions || [];
    let region = regions.find((r) => r.id === regionId);
    let city = region ? (region.cities || []).find((c) => c.id === cityId) : null;
    if (!city) {
      for (let i = 0; i < regions.length; i++) {
        const found = (regions[i].cities || []).find((c) => c.id === cityId);
        if (found) {
          region = regions[i];
          city = found;
          break;
        }
      }
    }
    if (!region && regions[0]) region = regions[0];
    if (!city && region && region.cities && region.cities[0]) city = region.cities[0];
    return { region, city };
  }

  function getPrayerLabel(key, weekday, langPack) {
    if (key === 'dhuhr' && weekday === 5) {
      return langPack.prayers.jummah || langPack.prayers.dhuhr;
    }
    return langPack.prayers[key] || key;
  }

  function applyThemeAndDirection(cfg) {
    const langPack = I18n.getLang(cfg.lang);
    document.documentElement.lang = cfg.lang;
    document.documentElement.dir = langPack.dir;
    document.documentElement.setAttribute('data-theme', cfg.theme || 'dark');

    const themeColors = {
      dark: '#061018',
      green: '#051c16',
      light: '#f2f5f3'
    };
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', themeColors[cfg.theme] || '#0f2c27');
  }

  function showToast(message) {
    const el = $('toastBanner');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function playGentleChime() {
    if (!settings.enableSoundAlert) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.28);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.28);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + idx * 0.28 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.28 + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.28);
        osc.stop(ctx.currentTime + idx * 0.28 + 0.7);
      });
    } catch (e) {
      // Audio blocked or unsupported
    }
  }

  function updateOfflineBadge() {
    const badge = $('offlineBadge');
    if (!badge) return;
    const t = I18n.getLang(settings.lang);
    const hasSW = Boolean(navigator.serviceWorker && navigator.serviceWorker.controller);
    if (!navigator.onLine) {
      badge.textContent = t.offlineBadge;
    } else if (hasSW) {
      badge.textContent = t.onlineBadge;
    } else {
      badge.textContent = t.offlineBadge;
    }
  }

  function updateWakeBadge() {
    const badge = $('wakeBadge');
    if (!badge) return;
    const t = I18n.getLang(settings.lang);
    if (settings.keepScreenOn && wakeActive) {
      badge.textContent = t.wakeActive;
      badge.classList.remove('is-inactive');
    } else if (settings.keepScreenOn) {
      badge.textContent = t.wakeActive;
      badge.classList.add('is-inactive');
    } else {
      badge.textContent = t.wakeInactive;
      badge.classList.add('is-inactive');
    }
  }

  function renderStaticTexts(cfg) {
    const t = I18n.getLang(cfg.lang);
    const { region, city } = findRegionAndCity(cfg.regionId, cfg.cityId);

    document.title = t.appName + ' - Tawkit-MA';
    $('mosqueTitle').textContent = (cfg.mosqueName && cfg.mosqueName.trim()) ? cfg.mosqueName.trim() : t.appName;
    $('locationSubtitle').textContent =
      I18n.cityName(city, cfg.lang) + ' • ' + I18n.regionName(region, cfg.lang);

    $('tzBadge').textContent = cfg.tzMode === 'gmt1' ? 'GMT+1' : cfg.tzMode === 'gmt' ? 'GMT' : t.tzLabels.device;
    $('fullscreenBtnLabel').textContent = t.fullscreenBtn;
    $('fullscreenBtn').setAttribute('aria-label', t.fullscreenBtn);
    $('settingsBtnLabel').textContent = t.settingsBtn;
    $('settingsBtn').setAttribute('aria-label', t.settingsBtn);
    $('methodLine').textContent = t.messages.methodNote;
    $('remoteHint').textContent = t.remoteHint;
    $('waqfNote').textContent = t.messages.freeWaqt;

    $('adhanTitle').textContent = t.adhanNowTitle;
    $('adhanIqamaLabel').textContent = t.iqamaCountdownLabel;
    $('adhanSubtitle').textContent = t.iqamaSoonSubtitle;
    $('dismissAdhanBtn').textContent = t.dismissAlert;

    updateOfflineBadge();
    updateWakeBadge();
  }

  function renderPrayerCards(todayMins, state, nowClock, cfg) {
    const grid = $('prayersGrid');
    if (!grid) return;
    const t = I18n.getLang(cfg.lang);

    // Ensure 6 cards exist once (avoid recreating DOM every second for TV performance)
    if (grid.children.length !== PRAYER_ORDER.length) {
      grid.innerHTML = '';
      PRAYER_ORDER.forEach((key) => {
        const card = document.createElement('article');
        card.className = 'prayer-card';
        card.setAttribute('data-prayer', key);
        card.innerHTML =
          '<div class="prayer-icon" aria-hidden="true">' + PRAYER_ICONS[key] + '</div>' +
          '<div class="prayer-name"></div>' +
          '<div class="prayer-time"></div>' +
          '<div class="prayer-iqama"></div>' +
          '<span class="prayer-status"></span>';
        grid.appendChild(card);
      });
    }

    const secNow = nowClock.secondsOfDay;
    Array.from(grid.children).forEach((card, idx) => {
      const key = PRAYER_ORDER[idx];
      const mins = todayMins[key];
      const startSec = mins * 60;
      const isFard = FARD_KEYS.includes(key);
      const iqamaMin = isFard ? (cfg.iqamaMinutes[key] || 15) : 0;

      const nameEl = card.querySelector('.prayer-name');
      const timeEl = card.querySelector('.prayer-time');
      const iqamaEl = card.querySelector('.prayer-iqama');
      const statusEl = card.querySelector('.prayer-status');

      nameEl.textContent = getPrayerLabel(key, nowClock.weekday, t);
      timeEl.textContent = Prayer.formatMinutes(mins, cfg.clock24h);

      if (isFard) {
        const iqamaFormatted = Prayer.formatMinutes(mins + iqamaMin, cfg.clock24h);
        iqamaEl.textContent = t.iqamaAfter + ' ' + iqamaMin + ' ' + t.minuteShort + ' • ' + iqamaFormatted;
      } else {
        iqamaEl.textContent = '—';
      }

      card.classList.remove('is-passed', 'is-next', 'is-current');
      if (state.mode === 'iqama' && state.prayerKey === key) {
        card.classList.add('is-current');
        statusEl.textContent = t.current;
      } else if (state.mode === 'next' && state.nextPrayerKey === key) {
        card.classList.add('is-next');
        statusEl.textContent = t.upcoming;
      } else if (startSec <= secNow) {
        card.classList.add('is-passed');
        statusEl.textContent = t.passed;
      } else {
        statusEl.textContent = '';
        statusEl.style.visibility = 'hidden';
        return;
      }
      statusEl.style.visibility = 'visible';
    });
  }

  function getActiveContentPool(nowClock, todayMins, state, cfg) {
    if (cfg.contentMode === 'verses') {
      return { key: 'verses', items: contentData.verses || [], labelKey: 'verses' };
    }
    if (cfg.contentMode === 'hadiths') {
      return { key: 'hadiths', items: contentData.hadiths || [], labelKey: 'hadiths' };
    }
    if (cfg.contentMode === 'adhkar') {
      const m = nowClock.hours * 60 + nowClock.minutes;
      if (state.mode === 'iqama') {
        return { key: 'adhkarAfterPrayer', items: contentData.adhkarAfterPrayer || [], labelKey: 'adhkarAfterPrayer' };
      }
      if (m >= todayMins.fajr && m < todayMins.dhuhr) {
        return { key: 'adhkarMorning', items: contentData.adhkarMorning || [], labelKey: 'adhkarMorning' };
      }
      return { key: 'adhkarEvening', items: contentData.adhkarEvening || [], labelKey: 'adhkarEvening' };
    }

    // Auto mode: contextual mix
    const list = [];
    if (state.mode === 'iqama' && (contentData.adhkarAfterPrayer || []).length) {
      contentData.adhkarAfterPrayer.forEach((item) => list.push({ item, labelKey: 'adhkarAfterPrayer' }));
      return { key: 'auto_after', mixed: true, items: list };
    }

    const m = nowClock.hours * 60 + nowClock.minutes;
    (contentData.verses || []).forEach((item) => list.push({ item, labelKey: 'verses' }));
    (contentData.hadiths || []).forEach((item) => list.push({ item, labelKey: 'hadiths' }));

    if (m >= todayMins.fajr && m < todayMins.dhuhr) {
      (contentData.adhkarMorning || []).forEach((item) => list.push({ item, labelKey: 'adhkarMorning' }));
      return { key: 'auto_morning', mixed: true, items: list };
    }
    if (m >= todayMins.asr && m <= todayMins.isha + 60) {
      (contentData.adhkarEvening || []).forEach((item) => list.push({ item, labelKey: 'adhkarEvening' }));
      return { key: 'auto_evening', mixed: true, items: list };
    }
    return { key: 'auto_general', mixed: true, items: list };
  }

  function renderContent(nowClock, todayMins, state, cfg, forceAdvance) {
    const t = I18n.getLang(cfg.lang);
    const pool = getActiveContentPool(nowClock, todayMins, state, cfg);
    if (!pool.items || pool.items.length === 0) return;

    if (pool.key !== lastActivePoolKey) {
      lastActivePoolKey = pool.key;
      contentIndex = 0;
      lastContentRotateAt = Date.now();
    } else if (forceAdvance) {
      contentIndex = (contentIndex + 1) % pool.items.length;
      lastContentRotateAt = Date.now();
    } else {
      const rotateMs = Math.max(8, cfg.contentRotateSeconds || 20) * 1000;
      if (Date.now() - lastContentRotateAt >= rotateMs) {
        contentIndex = (contentIndex + 1) % pool.items.length;
        lastContentRotateAt = Date.now();
      }
    }

    const entry = pool.items[contentIndex % pool.items.length];
    const item = pool.mixed ? entry.item : entry;
    const labelKey = pool.mixed ? entry.labelKey : pool.labelKey;

    $('contentTypeBadge').textContent = t.contentTypes[labelKey] || labelKey;
    $('contentText').textContent = item.text;
    $('contentSource').textContent = I18n.contentSource(item, cfg.lang);
    $('contentCounter').textContent = ((contentIndex % pool.items.length) + 1) + ' / ' + pool.items.length;
  }

  function updateNightDim(nowClock, todayMins, cfg) {
    const layer = $('nightDimLayer');
    if (!layer) return;
    if (!cfg.dimAtNight) {
      layer.classList.remove('is-dimmed');
      return;
    }
    const mins = nowClock.hours * 60 + nowClock.minutes;
    const isNight = mins >= todayMins.isha + 30 || mins < todayMins.fajr;
    layer.classList.toggle('is-dimmed', isNight);
  }

  function ensureDayTimes(nowClock, cfg) {
    const { city } = findRegionAndCity(cfg.regionId, cfg.cityId);
    const key = [
      nowClock.year,
      nowClock.month,
      nowClock.day,
      city.id,
      cfg.tzMode,
      JSON.stringify(cfg.prayerOffsets)
    ].join('|');

    if (key !== cachedDayKey || !cachedDayTimes) {
      cachedDayKey = key;
      cachedDayTimes = Prayer.calculateDayTimes(
        nowClock.year,
        nowClock.month,
        nowClock.day,
        city,
        cfg,
        citiesData.metadata
      );
    }
    return cachedDayTimes;
  }

  function tick(forceContent) {
    const cfg = settings;
    const t = I18n.getLang(cfg.lang);
    const nowClock = Prayer.getEffectiveClock(cfg);
    const todayMins = ensureDayTimes(nowClock, cfg);
    const state = Prayer.getCountdownState(nowClock, todayMins, cfg);

    // Digital Clock
    let hh = nowClock.hours;
    const mm = String(nowClock.minutes).padStart(2, '0');
    const ss = String(nowClock.seconds).padStart(2, '0');
    const periodEl = $('clockPeriod');
    if (cfg.clock24h) {
      $('clockTime').textContent = String(hh).padStart(2, '0') + ':' + mm;
      periodEl.hidden = true;
    } else {
      const suffix = hh >= 12 ? 'PM' : 'AM';
      hh = hh % 12 || 12;
      $('clockTime').textContent = String(hh).padStart(2, '0') + ':' + mm;
      periodEl.textContent = suffix;
      periodEl.hidden = false;
    }
    const secEl = $('clockSeconds');
    secEl.textContent = ':' + ss;
    secEl.hidden = !cfg.showSeconds;

    // RTC indicator badge
    const rtcBadge = $('rtcBadge');
    const offMin = cfg.clockOffsetMinutes || 0;
    const offSec = cfg.clockOffsetSeconds || 0;
    if (offMin !== 0 || offSec !== 0) {
      const signM = offMin >= 0 ? '+' : '';
      const signS = offSec >= 0 ? '+' : '';
      rtcBadge.textContent = 'RTC ' + signM + offMin + 'm ' + (offSec !== 0 ? signS + offSec + 's' : '');
      rtcBadge.hidden = false;
    } else {
      rtcBadge.hidden = true;
    }

    // Dual calendar (Hijri + Gregorian)
    const weekdayName = t.weekdays[nowClock.weekday];
    const gregMonthName = t.gregMonths[nowClock.month - 1];
    $('gregDate').textContent = weekdayName + ' ' + nowClock.day + ' ' + gregMonthName + ' ' + nowClock.year;

    const hijri = Prayer.gregorianToHijri(nowClock.year, nowClock.month, nowClock.day, cfg.hijriAdjust);
    const hijriMonthName = t.hijriMonths[hijri.month - 1];
    $('hijriDate').textContent = hijri.day + ' ' + hijriMonthName + ' ' + hijri.year + ' ' + t.hijriSuffix;

    // Countdown card
    const countdownCard = $('countdownCard');
    const activePrayerLabel = getPrayerLabel(state.prayerKey, nowClock.weekday, t);
    countdownCard.classList.toggle('is-iqama', state.mode === 'iqama');
    $('countdownLabel').textContent = state.mode === 'iqama' ? t.iqamaCountdownLabel : t.nextPrayerLabel;
    $('countdownPrayer').textContent = activePrayerLabel;
    $('countdownTimer').textContent = Prayer.formatCountdown(state.remainingSeconds);

    const pct = Math.min(100, Math.max(0, (state.elapsedSeconds / Math.max(1, state.totalWindowSeconds)) * 100));
    $('countdownProgress').style.width = pct.toFixed(1) + '%';

    if (state.mode === 'iqama') {
      const iqamaMin = cfg.iqamaMinutes[state.prayerKey] || 15;
      $('countdownMeta').textContent = t.iqamaAfter + ' ' + iqamaMin + ' ' + t.minuteShort + ' • ' + Prayer.formatMinutes(todayMins[state.prayerKey] + iqamaMin, cfg.clock24h);
    } else {
      $('countdownMeta').textContent = activePrayerLabel + ' • ' + Prayer.formatMinutes(todayMins[state.prayerKey], cfg.clock24h);
    }

    // Prayer cards strip
    renderPrayerCards(todayMins, state, nowClock, cfg);

    // Content carousel
    renderContent(nowClock, todayMins, state, cfg, forceContent);

    // Night dim
    updateNightDim(nowClock, todayMins, cfg);

    // Adhan overlay
    const overlay = $('adhanOverlay');
    const triggerKey = nowClock.year + '-' + nowClock.month + '-' + nowClock.day + ':' + state.prayerKey;
    const settingsOpen = !$('settingsModal').hidden;

    if (manualAdhanPreview) {
      $('adhanPrayerName').textContent = activePrayerLabel;
      $('adhanClockNow').textContent = $('clockTime').textContent + (cfg.showSeconds ? ':' + ss : '');
      $('adhanCountdown').textContent = Prayer.formatCountdown(state.remainingSeconds);
      overlay.hidden = false;
    } else if (state.mode === 'iqama' && state.isAdhanWindow && !settingsOpen && adhanDismissedKey !== triggerKey) {
      $('adhanPrayerName').textContent = activePrayerLabel;
      $('adhanClockNow').textContent = Prayer.formatMinutes(todayMins[state.prayerKey], cfg.clock24h);
      $('adhanCountdown').textContent = Prayer.formatCountdown(state.remainingSeconds);
      if (overlay.hidden) {
        overlay.hidden = false;
        setTimeout(() => $('dismissAdhanBtn').focus(), 40);
      }
      if (adhanPlayedKey !== triggerKey) {
        adhanPlayedKey = triggerKey;
        playGentleChime();
      }
    } else if (!manualAdhanPreview && !overlay.hidden) {
      overlay.hidden = true;
    }
  }

  function dismissAdhanOverlay() {
    const overlay = $('adhanOverlay');
    if (overlay.hidden) return false;
    manualAdhanPreview = false;
    const nowClock = Prayer.getEffectiveClock(settings);
    const todayMins = ensureDayTimes(nowClock, settings);
    const state = Prayer.getCountdownState(nowClock, todayMins, settings);
    adhanDismissedKey = nowClock.year + '-' + nowClock.month + '-' + nowClock.day + ':' + state.prayerKey;
    overlay.hidden = true;
    $('settingsBtn').focus();
    return true;
  }

  /* ==================== SETTINGS MODAL ==================== */
  function translateModalLabels(cfg) {
    const t = I18n.getLang(cfg.lang);
    $('settingsTitle').textContent = t.settingsTitle;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const k = btn.getAttribute('data-tab');
      if (t.tabs[k]) btn.textContent = t.tabs[k];
    });

    $('lblRegion').textContent = t.labels.region;
    $('lblCity').textContent = t.labels.city;
    $('lblMosqueName').textContent = t.labels.mosqueName;
    $('mosqueNameInput').placeholder = t.labels.mosquePlaceholder;
    $('lblLanguage').textContent = t.labels.language;
    $('lblTimezone').textContent = t.labels.timezone;
    $('methodNoteText').textContent = t.messages.methodNote;

    const tzSel = $('tzSelect');
    tzSel.options[0].textContent = t.tzLabels.gmt1;
    tzSel.options[1].textContent = t.tzLabels.gmt;
    tzSel.options[2].textContent = t.tzLabels.device;

    $('iqamaHintText').textContent = t.labels.iqamaHint;
    $('adjustHintText').textContent = t.labels.adjustHint;

    $('lblClock24h').textContent = t.labels.clock24h;
    $('lblShowSeconds').textContent = t.labels.showSeconds;
    $('syncClockBtn').textContent = t.buttons.syncNow;

    $('lblTheme').textContent = t.labels.theme;
    $('lblThemeDark').textContent = t.labels.themeDark;
    $('lblThemeGreen').textContent = t.labels.themeGreen;
    $('lblThemeLight').textContent = t.labels.themeLight;
    $('lblKeepScreenOn').textContent = t.labels.keepScreenOn;
    $('lblDimAtNight').textContent = t.labels.dimAtNight;
    $('lblEnableSound').textContent = t.labels.enableSound;
    $('lblContentMode').textContent = t.labels.contentMode;
    $('testAdhanBtn').textContent = t.buttons.testAdhan;

    const cmSel = $('contentModeSelect');
    cmSel.options[0].textContent = t.labels.contentAuto;
    cmSel.options[1].textContent = t.labels.contentVerses;
    cmSel.options[2].textContent = t.labels.contentHadiths;
    cmSel.options[3].textContent = t.labels.contentAdhkar;

    $('resetSettingsBtn').textContent = t.buttons.reset;
    $('cancelSettingsBtn').textContent = t.buttons.cancel;
    $('saveSettingsBtn').textContent = t.buttons.save;
  }

  function populateRegionsAndCities() {
    const regionSel = $('regionSelect');
    const citySel = $('citySelect');
    regionSel.innerHTML = '';

    (citiesData.regions || []).forEach((region) => {
      const opt = document.createElement('option');
      opt.value = region.id;
      opt.textContent = I18n.regionName(region, draft.lang);
      regionSel.appendChild(opt);
    });

    const found = findRegionAndCity(draft.regionId, draft.cityId);
    draft.regionId = found.region.id;
    draft.cityId = found.city.id;
    regionSel.value = draft.regionId;

    citySel.innerHTML = '';
    (found.region.cities || []).forEach((city) => {
      const opt = document.createElement('option');
      opt.value = city.id;
      opt.textContent = I18n.cityName(city, draft.lang);
      citySel.appendChild(opt);
    });
    citySel.value = draft.cityId;
  }

  function createStepperRow(label, value, min, max, step, unit, showPlus, onChange) {
    const row = document.createElement('div');
    row.className = 'stepper-row';

    const lbl = document.createElement('span');
    lbl.className = 'stepper-label';
    lbl.textContent = label;

    const controls = document.createElement('div');
    controls.className = 'stepper-controls';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'stepper-btn';
    minusBtn.setAttribute('data-action', 'stepper');
    minusBtn.setAttribute('aria-label', label + ' -');
    minusBtn.textContent = '−';

    const valSpan = document.createElement('span');
    valSpan.className = 'stepper-value';

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'stepper-btn';
    plusBtn.setAttribute('data-action', 'stepper');
    plusBtn.setAttribute('aria-label', label + ' +');
    plusBtn.textContent = '+';

    let current = value;
    function renderVal() {
      const prefix = showPlus && current > 0 ? '+' : '';
      valSpan.textContent = prefix + current + (unit ? ' ' + unit : '');
    }
    renderVal();

    minusBtn.addEventListener('click', () => {
      current = Math.max(min, current - step);
      renderVal();
      onChange(current);
    });
    plusBtn.addEventListener('click', () => {
      current = Math.min(max, current + step);
      renderVal();
      onChange(current);
    });

    controls.appendChild(minusBtn);
    controls.appendChild(valSpan);
    controls.appendChild(plusBtn);
    row.appendChild(lbl);
    row.appendChild(controls);
    return row;
  }

  function setToggleState(btn, checked, lang) {
    btn.setAttribute('aria-checked', checked ? 'true' : 'false');
    if (lang === 'fr') {
      btn.textContent = checked ? 'Activé' : 'Désactivé';
    } else if (lang === 'zgh') {
      btn.textContent = checked ? 'ⵉⵅⴷⵎ' : 'ⵉⵅⵙⵉ';
    } else {
      btn.textContent = checked ? 'مفعّل' : 'معطّل';
    }
  }

  function renderModalFields() {
    const t = I18n.getLang(draft.lang);
    translateModalLabels(draft);
    populateRegionsAndCities();

    $('mosqueNameInput').value = draft.mosqueName || '';
    $('tzSelect').value = draft.tzMode;
    $('contentModeSelect').value = draft.contentMode;

    document.querySelectorAll('#langChoices .choice-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === draft.lang);
    });
    document.querySelectorAll('#themeChoices .theme-card-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-theme') === draft.theme);
    });

    setToggleState($('toggleClock24h'), draft.clock24h, draft.lang);
    setToggleState($('toggleShowSeconds'), draft.showSeconds, draft.lang);
    setToggleState($('toggleKeepScreenOn'), draft.keepScreenOn, draft.lang);
    setToggleState($('toggleDimAtNight'), draft.dimAtNight, draft.lang);
    setToggleState($('toggleEnableSound'), draft.enableSoundAlert, draft.lang);

    // Iqama steppers
    const iqamaWrap = $('iqamaControls');
    iqamaWrap.innerHTML = '';
    FARD_KEYS.forEach((key) => {
      iqamaWrap.appendChild(
        createStepperRow(
          t.prayers[key],
          draft.iqamaMinutes[key],
          1,
          60,
          1,
          t.minuteShort,
          false,
          (v) => { draft.iqamaMinutes[key] = v; }
        )
      );
    });

    // Prayer offsets steppers
    const adjustWrap = $('adjustControls');
    adjustWrap.innerHTML = '';
    PRAYER_ORDER.forEach((key) => {
      adjustWrap.appendChild(
        createStepperRow(
          t.prayers[key],
          draft.prayerOffsets[key],
          -30,
          30,
          1,
          t.minuteShort,
          true,
          (v) => { draft.prayerOffsets[key] = v; }
        )
      );
    });

    // Clock & RTC steppers
    const clockWrap = $('clockSteppers');
    clockWrap.innerHTML = '';
    clockWrap.appendChild(
      createStepperRow(t.labels.hijriAdjust, draft.hijriAdjust, -2, 2, 1, '', true, (v) => {
        draft.hijriAdjust = v;
      })
    );
    clockWrap.appendChild(
      createStepperRow(t.labels.clockOffsetMin, draft.clockOffsetMinutes, -720, 720, 1, t.minuteShort, true, (v) => {
        draft.clockOffsetMinutes = v;
      })
    );
    clockWrap.appendChild(
      createStepperRow(t.labels.clockOffsetSec, draft.clockOffsetSeconds, -59, 59, 1, 's', true, (v) => {
        draft.clockOffsetSeconds = v;
      })
    );

    // Display steppers
    const displayWrap = $('displaySteppers');
    displayWrap.innerHTML = '';
    displayWrap.appendChild(
      createStepperRow(t.labels.adhanAlertSec, draft.adhanAlertSeconds, 15, 600, 15, 's', false, (v) => {
        draft.adhanAlertSeconds = v;
      })
    );
    displayWrap.appendChild(
      createStepperRow(t.labels.contentRotate, draft.contentRotateSeconds, 8, 120, 2, 's', false, (v) => {
        draft.contentRotateSeconds = v;
      })
    );
  }

  function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      const active = panel.getAttribute('data-panel') === tabId;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
  }

  function openSettings() {
    lastFocusBeforeModal = document.activeElement;
    draft = clone(settings);
    manualAdhanPreview = false;
    $('adhanOverlay').hidden = true;
    renderModalFields();
    switchTab('general');
    $('settingsModal').hidden = false;
    const firstTab = document.querySelector('.tab-btn.active');
    if (firstTab) firstTab.focus();
  }

  function closeSettings(revertPreview) {
    if ($('settingsModal').hidden) return false;
    $('settingsModal').hidden = true;
    if (revertPreview) {
      applyThemeAndDirection(settings);
      renderStaticTexts(settings);
    }
    draft = null;
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
      lastFocusBeforeModal.focus();
    } else {
      $('settingsBtn').focus();
    }
    return true;
  }

  function saveDraft() {
    if (!draft) return;
    draft.mosqueName = $('mosqueNameInput').value.trim();
    draft.tzMode = $('tzSelect').value;
    draft.contentMode = $('contentModeSelect').value;
    settings = Storage.normalize(draft);
    Storage.saveSettings(settings);
    cachedDayKey = '';
    lastActivePoolKey = '';
    applyThemeAndDirection(settings);
    renderStaticTexts(settings);
    WakeLock.setEnabled(settings.keepScreenOn);
    closeSettings(false);
    tick(true);
    showToast(I18n.getLang(settings.lang).messages.saved);
  }

  function bindEvents() {
    $('settingsBtn').addEventListener('click', openSettings);
    $('closeSettingsBtn').addEventListener('click', () => closeSettings(true));
    $('cancelSettingsBtn').addEventListener('click', () => closeSettings(true));
    $('saveSettingsBtn').addEventListener('click', saveDraft);

    $('settingsModal').addEventListener('click', (e) => {
      if (e.target === $('settingsModal')) closeSettings(true);
    });

    $('dismissAdhanBtn').addEventListener('click', dismissAdhanOverlay);

    $('fullscreenBtn').addEventListener('click', toggleFullscreen);

    $('nextContentBtn').addEventListener('click', () => {
      tick(true);
    });

    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    // Region / City selects
    $('regionSelect').addEventListener('change', (e) => {
      draft.regionId = e.target.value;
      const region = (citiesData.regions || []).find((r) => r.id === draft.regionId);
      if (region && region.cities && region.cities[0]) {
        draft.cityId = region.cities[0].id;
      }
      populateRegionsAndCities();
    });
    $('citySelect').addEventListener('change', (e) => {
      draft.cityId = e.target.value;
    });

    // Language buttons
    document.querySelectorAll('#langChoices .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        draft.lang = btn.getAttribute('data-lang');
        applyThemeAndDirection(draft);
        renderModalFields();
      });
    });

    // Theme preview buttons
    document.querySelectorAll('#themeChoices .theme-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        draft.theme = btn.getAttribute('data-theme');
        applyThemeAndDirection(draft);
        document.querySelectorAll('#themeChoices .theme-card-btn').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-theme') === draft.theme);
        });
      });
    });

    // Toggles
    function wireToggle(id, prop) {
      $(id).addEventListener('click', () => {
        draft[prop] = !draft[prop];
        setToggleState($(id), draft[prop], draft.lang);
      });
    }
    wireToggle('toggleClock24h', 'clock24h');
    wireToggle('toggleShowSeconds', 'showSeconds');
    wireToggle('toggleKeepScreenOn', 'keepScreenOn');
    wireToggle('toggleDimAtNight', 'dimAtNight');
    wireToggle('toggleEnableSound', 'enableSoundAlert');

    // Sync / reset RTC offset
    $('syncClockBtn').addEventListener('click', () => {
      draft.clockOffsetMinutes = 0;
      draft.clockOffsetSeconds = 0;
      draft.hijriAdjust = 0;
      renderModalFields();
    });

    // Test Adhan preview
    $('testAdhanBtn').addEventListener('click', () => {
      closeSettings(true);
      manualAdhanPreview = true;
      tick(false);
      playGentleChime();
      setTimeout(() => $('dismissAdhanBtn').focus(), 40);
    });

    // Reset defaults
    $('resetSettingsBtn').addEventListener('click', () => {
      settings = Storage.resetSettings();
      draft = clone(settings);
      cachedDayKey = '';
      applyThemeAndDirection(settings);
      renderStaticTexts(settings);
      renderModalFields();
      WakeLock.setEnabled(settings.keepScreenOn);
      showToast(I18n.getLang(settings.lang).messages.resetDone);
      tick(true);
    });

    window.addEventListener('online', updateOfflineBadge);
    window.addEventListener('offline', updateOfflineBadge);
  }

  function toggleFullscreen() {
    const doc = document;
    if (!doc.fullscreenElement && doc.documentElement.requestFullscreen) {
      doc.documentElement.requestFullscreen().catch(() => {});
    } else if (doc.fullscreenElement && doc.exitFullscreen) {
      doc.exitFullscreen().catch(() => {});
    }
  }

  async function loadJsonData() {
    // Embedded data from js/cities-data.js is already loaded into citiesData
    // Fetch is only used to optionally update/override with server data
    try {
      const [citiesRes, contentRes] = await Promise.all([
        fetch('./data/morocco-cities.json', { cache: 'no-cache' }),
        fetch('./data/islamic-content.json', { cache: 'no-cache' })
     ]);
      // Only update if fetch succeeded and data is valid
      if (citiesRes.ok && Array.isArray(citiesRes.json?.regions || [])) {
        const parsedCities = await citiesRes.json();
        if (parsedCities && Array.isArray(parsedCities.regions) && parsedCities.regions.length > 0) {
          citiesData = parsedCities;
        }
      }
      // Only update content if fetch succeeded and data is valid
      if (contentRes.ok && Array.isArray(contentRes.json?.verses || [])) {
        const parsedContent = await contentRes.json();
        if (parsedContent && Array.isArray(parsedContent.verses)) {
          contentData = parsedContent;
        }
      }
    } catch (e) {
      // Keep embedded data from js/cities-data.js - fetch failed gracefully
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.protocol !== 'http:') return;
    try {
      navigator.serviceWorker.register('./sw.js').then(() => {
        updateOfflineBadge();
      }).catch((e) => {
        console.error('SW register error:', e.stack || e);
      });
    } catch (e) {
      console.error('SW register catch error:', e.stack || e);
    }
    navigator.serviceWorker.addEventListener('controllerchange', updateOfflineBadge);
  }

  async function init() {
    // Step 1: Apply theme and direction
    try {
      applyThemeAndDirection(settings);
      console.log('Step 1 OK: applyThemeAndDirection');
    } catch (e) {
      console.error('Step 1 ERROR in applyThemeAndDirection:', e.stack);
    }

    // Step 2: Bind events
    try {
      bindEvents();
      console.log('Step 2 OK: bindEvents');
    } catch (e) {
      console.error('Step 2 ERROR in bindEvents:', e.stack);
    }

    // Ensure D-Pad initializes independently even if prayer calculation has issues
    try {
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
    } catch (e) {
      // D-Pad init failed - set up basic keyboard fallback
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' || event.key === 'Backspace') {
          event.preventDefault();
        }
      });
      console.error('Step 3 ERROR: DPad init failed:', e.stack);
    }
    console.log('Step 3 OK: DPad init completed');

    // Initialize WakeLock with error handling
    try {
      WakeLock.init(settings.keepScreenOn, (active) => {
        wakeActive = active;
        updateWakeBadge();
      });
    } catch (e) {
      console.error('Step 4 ERROR: WakeLock init failed:', e.stack);
      // Continue without wake lock - screen may turn off
      wakeActive = false;
      updateWakeBadge();
    }
    console.log('Step 4 OK: WakeLock init completed');

    // Step 5: Load JSON data (with embedded fallback)
    try {
      await loadJsonData();
      console.log('Step 5 OK: loadJsonData');
    } catch (e) {
      console.error('Step 5 ERROR: loadJsonData failed:', e.stack);
    }

    // Step 6: Reset cached data and render static texts
    try {
      cachedDayKey = '';
      renderStaticTexts(settings);
      console.log('Step 6 OK: renderStaticTexts');
    } catch (e) {
      console.error('Step 6 ERROR: renderStaticTexts failed:', e.stack);
    }

    // Step 7: Start the tick loop
    try {
      tick(false);
      console.log('Step 7 OK: tick started');
    } catch (e) {
      console.error('Step 7 ERROR: tick failed:', e.stack);
    }

    try {
      setInterval(() => tick(false), 1000);
      console.log('Step 8 OK: setInterval started');
    } catch (e) {
      console.error('Step 8 ERROR: setInterval failed:', e.stack);
    }

    // Step 9: Register service worker
    try {
      registerServiceWorker();
      console.log('Step 9 OK: registerServiceWorker');
    } catch (e) {
      console.error('Step 9 ERROR: registerServiceWorker failed:', e.stack);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
