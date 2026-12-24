/* Tawkit-MA — Moroccan Prayer Times & Hijri Engine
 * Compatible with Morocco Ministry of Habous and Islamic Affairs defaults:
 * Fajr = 19°, Isha = 17°, Asr = Maliki/Shafi'i (factor = 1)
 * Supports GMT / GMT+1 DST modes, per-prayer manual minute offsets,
 * RTC clock offsets, and optional fixed daily JSON schedules.
 */
(function (global) {
  'use strict';

  const D2R = Math.PI / 180;
  const R2D = 180 / Math.PI;

  function fixAngle(a) {
    return a - 360 * Math.floor(a / 360);
  }

  function fixHour(a) {
    return a - 24 * Math.floor(a / 24);
  }

  function sinD(d) { return Math.sin(d * D2R); }
  function cosD(d) { return Math.cos(d * D2R); }
  function tanD(d) { return Math.tan(d * D2R); }
  function asinD(x) { return Math.asin(Math.max(-1, Math.min(1, x))) * R2D; }
  function acosD(x) { return Math.acos(Math.max(-1, Math.min(1, x))) * R2D; }
  function atan2D(y, x) { return Math.atan2(y, x) * R2D; }
  function acotD(x) { return Math.atan(1 / x) * R2D; }

  function julianDate(year, month, day) {
    let y = year;
    let m = month;
    if (m <= 2) {
      y -= 1;
      m += 12;
    }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
  }

  function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * sinD(g) + 0.020 * sinD(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const RA = atan2D(cosD(e) * sinD(L), cosD(L)) / 15;
    const eqT = q / 15 - fixHour(RA);
    const decl = asinD(sinD(e) * sinD(L));
    return { decl, eqT };
  }

  function midDay(jd, lng, tzHours) {
    const sp = sunPosition(jd);
    return fixHour(12 - sp.eqT) - lng / 15 + tzHours;
  }

  function sunAngleTime(jd, lat, lng, tzHours, angle, ccw) {
    const sp = sunPosition(jd);
    const noon = midDay(jd, lng, tzHours);
    const numerator = -sinD(angle) - sinD(sp.decl) * sinD(lat);
    const denominator = cosD(sp.decl) * cosD(lat);
    const cosH = numerator / denominator;
    if (cosH > 1 || cosH < -1) return null;
    const t = acosD(cosH) / 15;
    return noon + (ccw ? -t : t);
  }

  function asrTime(jd, lat, lng, tzHours, factor) {
    const sp = sunPosition(jd);
    const angle = -acotD(factor + tanD(Math.abs(lat - sp.decl)));
    return sunAngleTime(jd, lat, lng, tzHours, angle, false);
  }

  function parseTimeStrToMinutes(str) {
    if (!str || typeof str !== 'string') return null;
    const m = str.trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  }

  function hoursToMinutes(hours) {
    if (hours === null || Number.isNaN(hours)) return 0;
    const total = Math.round(hours * 60);
    return ((total % 1440) + 1440) % 1440;
  }

  function formatMinutes(totalMin, use24h) {
    const wrapped = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    let h = Math.floor(wrapped / 60);
    const m = wrapped % 60;
    if (use24h) {
      return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    }
    const suffix = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    if (h === 0) h = 12;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ' ' + suffix;
  }

  function getTimezoneOffsetMinutes(tzMode) {
    if (tzMode === 'gmt') return 0;
    if (tzMode === 'gmt1') return 60;
    // device local timezone offset (note JS getTimezoneOffset is inverted)
    return -new Date().getTimezoneOffset();
  }

  /**
   * Computes a "shifted Date" whose UTC getters (getUTCFullYear, getUTCHours, etc.)
   * reflect the selected Moroccan timezone + manual RTC correction.
   */
  function getEffectiveClock(settings) {
    const tzOffsetMin = getTimezoneOffsetMinutes(settings.tzMode);
    const rtcOffsetMs = ((settings.clockOffsetMinutes || 0) * 60 + (settings.clockOffsetSeconds || 0)) * 1000;
    const shiftedEpoch = Date.now() + tzOffsetMin * 60000 + rtcOffsetMs;
    const d = new Date(shiftedEpoch);
    const hours = d.getUTCHours();
    const minutes = d.getUTCMinutes();
    const seconds = d.getUTCSeconds();
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1, // 1..12
      day: d.getUTCDate(),
      weekday: d.getUTCDay(), // 0=Sun..6=Sat
      hours,
      minutes,
      seconds,
      secondsOfDay: hours * 3600 + minutes * 60 + seconds,
      tzOffsetMin
    };
  }

  /**
   * Calculate prayer times in minutes-since-midnight for a given date and city.
   */
  function calculateDayTimes(year, month, day, city, settings, metadata) {
    const tzOffsetMin = getTimezoneOffsetMinutes(settings.tzMode);
    const tzHours = tzOffsetMin / 60;
    const fajrAngle = (metadata && metadata.fajrAngle) || 19.0;
    const ishaAngle = (metadata && metadata.ishaAngle) || 17.0;
    const asrFactor = (metadata && metadata.asrFactor) || 1;
    const elev = city.elev || 0;
    const sunriseAngle = 0.833 + 0.0347 * Math.sqrt(Math.max(0, elev));

    const mmdd = String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
    const customDay = city.customSchedule && city.customSchedule[mmdd];
    const sampleDay = (settings && settings.useSampleTimes && city.sample_times) ? city.sample_times : null;
    const fixedDay = customDay || sampleDay;

    let mins;
    if (fixedDay) {
      mins = {
        fajr: parseTimeStrToMinutes(fixedDay.fajr),
        sunrise: parseTimeStrToMinutes(fixedDay.sunrise),
        dhuhr: parseTimeStrToMinutes(fixedDay.dhuhr),
        asr: parseTimeStrToMinutes(fixedDay.asr),
        maghrib: parseTimeStrToMinutes(fixedDay.maghrib),
        isha: parseTimeStrToMinutes(fixedDay.isha)
      };
    } else {
      const jdBase = julianDate(year, month, day) - city.lng / (15 * 24);
      const fajrH = sunAngleTime(jdBase + 5 / 24, city.lat, city.lng, tzHours, fajrAngle, true);
      const sunriseH = sunAngleTime(jdBase + 6 / 24, city.lat, city.lng, tzHours, sunriseAngle, true);
      const dhuhrH = midDay(jdBase + 12 / 24, city.lng, tzHours);
      const asrH = asrTime(jdBase + 15 / 24, city.lat, city.lng, tzHours, asrFactor);
      const sunsetH = sunAngleTime(jdBase + 18 / 24, city.lat, city.lng, tzHours, sunriseAngle, false);
      const ishaH = sunAngleTime(jdBase + 19 / 24, city.lat, city.lng, tzHours, ishaAngle, false);

      mins = {
        fajr: fajrH != null ? hoursToMinutes(fajrH) : (city.sample_times ? parseTimeStrToMinutes(city.sample_times.fajr) : 0),
        sunrise: sunriseH != null ? hoursToMinutes(sunriseH) : (city.sample_times ? parseTimeStrToMinutes(city.sample_times.sunrise) : 0),
        dhuhr: dhuhrH != null ? hoursToMinutes(dhuhrH) : (city.sample_times ? parseTimeStrToMinutes(city.sample_times.dhuhr) : 0),
        asr: asrH != null ? hoursToMinutes(asrH) : (city.sample_times ? parseTimeStrToMinutes(city.sample_times.asr) : 0),
        maghrib: sunsetH != null ? hoursToMinutes(sunsetH) : (city.sample_times ? parseTimeStrToMinutes(city.sample_times.maghrib) : 0),
        isha: ishaH != null ? hoursToMinutes(ishaH) : (city.sample_times ? parseTimeStrToMinutes(city.sample_times.isha) : 0)
      };
    }

    const cityAdj = city.adjustments || {};
    const userAdj = (settings && settings.prayerOffsets) || {};
    ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach((k) => {
      const base = mins[k] == null ? 0 : mins[k];
      const delta = (cityAdj[k] || 0) + (userAdj[k] || 0);
      mins[k] = ((base + delta) % 1440 + 1440) % 1440;
    });

    return mins;
  }

  /**
   * Determine active state:
   * - If currently between Adhan and Iqama of a prayer => mode: 'iqama'
   * - If within first adhanAlertSeconds => isAdhanNow: true
   * - Otherwise countdown to next prayer => mode: 'next'
   */
  function getCountdownState(nowClock, todayMins, settings) {
    const fardKeys = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const secNow = nowClock.secondsOfDay;
    const iqamaCfg = settings.iqamaMinutes || {};
    const adhanAlertSec = settings.adhanAlertSeconds || 120;

    for (let i = 0; i < fardKeys.length; i++) {
      const key = fardKeys[i];
      const startSec = todayMins[key] * 60;
      const iqamaWaitSec = (iqamaCfg[key] || 15) * 60;
      const elapsed = secNow - startSec;
      if (elapsed >= 0 && elapsed < iqamaWaitSec) {
        return {
          mode: 'iqama',
          prayerKey: key,
          nextPrayerKey: i + 1 < fardKeys.length ? fardKeys[i + 1] : 'fajr',
          remainingSeconds: iqamaWaitSec - elapsed,
          totalWindowSeconds: iqamaWaitSec,
          elapsedSeconds: elapsed,
          isAdhanWindow: elapsed < adhanAlertSec,
          isTomorrow: false
        };
      }
    }

    // Find next fard prayer today
    for (let i = 0; i < fardKeys.length; i++) {
      const key = fardKeys[i];
      const startSec = todayMins[key] * 60;
      if (startSec > secNow) {
        const prevSec = i > 0 ? todayMins[fardKeys[i - 1]] * 60 : 0;
        return {
          mode: 'next',
          prayerKey: key,
          nextPrayerKey: key,
          remainingSeconds: startSec - secNow,
          totalWindowSeconds: Math.max(60, startSec - prevSec),
          elapsedSeconds: Math.max(0, secNow - prevSec),
          isAdhanWindow: false,
          isTomorrow: false
        };
      }
    }

    // After Isha => countdown to Fajr tomorrow
    const fajrTomorrowSec = todayMins.fajr * 60 + 86400;
    const ishaSec = todayMins.isha * 60;
    return {
      mode: 'next',
      prayerKey: 'fajr',
      nextPrayerKey: 'fajr',
      remainingSeconds: fajrTomorrowSec - secNow,
      totalWindowSeconds: Math.max(60, fajrTomorrowSec - ishaSec),
      elapsedSeconds: Math.max(0, secNow - ishaSec),
      isAdhanWindow: false,
      isTomorrow: true
    };
  }

  /**
   * Reliable offline Gregorian -> Hijri converter (Kuwaiti tabular algorithm)
   * with adjustable moon sighting offset (-2..+2 days) for Morocco.
   */
  function gregorianToHijri(year, month, day, adjustDays) {
    const dt = new Date(Date.UTC(year, month - 1, day + (adjustDays || 0)));
    const y = dt.getUTCFullYear();
    const m = dt.getUTCMonth() + 1;
    const d = dt.getUTCDate();

    let jd;
    if (y > 1582 || (y === 1582 && m > 10) || (y === 1582 && m === 10 && d > 14)) {
      jd = Math.floor((1461 * (y + 4800 + Math.floor((m - 14) / 12))) / 4)
        + Math.floor((367 * (m - 2 - 12 * Math.floor((m - 14) / 12))) / 12)
        - Math.floor((3 * Math.floor((y + 4900 + Math.floor((m - 14) / 12)) / 100)) / 4)
        + d - 32075;
    } else {
      jd = 367 * y - Math.floor((7 * (y + 5001 + Math.floor((m - 9) / 7))) / 4)
        + Math.floor((275 * m) / 9) + d + 1729777;
    }

    let l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719)
      + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)
      - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const hMonth = Math.floor((24 * l) / 709);
    const hDay = l - Math.floor((709 * hMonth) / 24);
    const hYear = 30 * n + j - 30;

    return {
      day: hDay,
      month: Math.min(12, Math.max(1, hMonth)),
      year: hYear
    };
  }

  function formatCountdown(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return (
      String(hh).padStart(2, '0') + ':' +
      String(mm).padStart(2, '0') + ':' +
      String(ss).padStart(2, '0')
    );
  }

  global.TawkitPrayer = {
    getTimezoneOffsetMinutes,
    getEffectiveClock,
    calculateDayTimes,
    getCountdownState,
    gregorianToHijri,
    formatMinutes,
    formatCountdown
  };
})(window);
