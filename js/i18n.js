/* Tawkit-MA — Localization (Arabic / French / Amazigh-Tifinagh) */
(function (global) {
  'use strict';

  const TRANSLATIONS = {
    ar: {
      dir: 'rtl',
      appName: 'توقيت المغرب',
      defaultMosque: 'شاشة المساجد والمنازل',
      country: 'المملكة المغربية',
      nextPrayerLabel: 'الصلاة القادمة',
      iqamaCountdownLabel: 'المتبقي للإقامة',
      adhanNowTitle: 'حان الآن وقت صلاة',
      iqamaSoonSubtitle: 'الدعاء بين الأذان والإقامة لا يُردّ',
      dismissAlert: 'إغلاق (Enter / Back)',
      iqamaAfter: 'الإقامة بعد',
      minuteShort: 'د',
      passed: 'مضت',
      upcoming: 'القادمة',
      current: 'الآن',
      settingsBtn: 'الإعدادات',
      fullscreenBtn: 'ملء الشاشة',
      offlineBadge: 'دون إنترنت',
      onlineBadge: 'جاهز محلياً',
      wakeActive: 'الشاشة مضاءة',
      wakeInactive: 'إضاءة تلقائية',
      prayers: {
        fajr: 'الفجر',
        sunrise: 'الشروق',
        dhuhr: 'الظهر',
        jummah: 'الجمعة',
        asr: 'العصر',
        maghrib: 'المغرب',
        isha: 'العشاء'
      },
      weekdays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
      gregMonths: ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'],
      hijriMonths: ['محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 'جمادى الأولى', 'جمادى الثانية', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'],
      hijriSuffix: 'هـ',
      contentTypes: {
        verses: 'آية قرآنية',
        hadiths: 'حديث شريف',
        adhkarMorning: 'أذكار الصباح',
        adhkarEvening: 'أذكار المساء',
        adhkarAfterPrayer: 'أذكار بعد الصلاة'
      },
      tzLabels: {
        gmt1: 'GMT+1 (القانوني)',
        gmt: 'GMT (رمضان / الشتوي)',
        device: 'توقيت الجهاز'
      },
      remoteHint: 'التنقل: الأسهم ↑↓←→  •  موافق: Enter  •  رجوع/إغلاق: Esc  •  الإعدادات: S',
      settingsTitle: 'إعدادات الشاشة',
      tabs: {
        general: 'عام والمدينة',
        iqama: 'الإقامة',
        adjust: 'تعديل المواقيت',
        clock: 'الساعة والتقويم',
        display: 'العرض والثيم'
      },
      labels: {
        region: 'الجهة',
        city: 'المدينة',
        mosqueName: 'اسم المسجد أو المنزل (اختياري)',
        mosquePlaceholder: 'مثال: مسجد السنة',
        language: 'اللغة',
        timezone: 'التوقيت الزمني (المغرب)',
        theme: 'الثيم (الألوان)',
        themeDark: 'داكن (للمساجد ليلاً)',
        themeGreen: 'أخضر إسلامي (مغربي)',
        themeLight: 'نهاري (تباين عالٍ)',
        clock24h: 'نظام الساعة 24 ساعة',
        showSeconds: 'إظهار الثواني',
        hijriAdjust: 'تصحيح التاريخ الهجري (أيام الرؤية)',
        clockOffsetMin: 'تصحيح الساعة يدوياً RTC (دقائق)',
        clockOffsetSec: 'تصحيح الساعة الدقيق (ثوانٍ)',
        adhanAlertSec: 'مدة شاشة دخول الوقت (ثانية)',
        enableSound: 'تنبيه صوتي هادئ عند الأذان',
        keepScreenOn: 'منع إطفاء الشاشة (Wake Lock)',
        dimAtNight: 'تخفيف السطوع تلقائياً ليلاً',
        contentMode: 'المحتوى الإيماني المعروض',
        contentAuto: 'تلقائي حسب الوقت',
        contentVerses: 'آيات قرآنية',
        contentHadiths: 'أحاديث نبوية',
        contentAdhkar: 'أذكار',
        contentRotate: 'مدة تبديل الآية/الذكر (ثانية)',
        iqamaHint: 'حدد مدة الانتظار بالدقائق بين الأذان والإقامة لكل صلاة.',
        adjustHint: 'يمكنك إضافة أو إنقاص دقائق لكل صلاة لمطابقة جدول وزارة الأوقاف أو المسجد المحلي.'
      },
      buttons: {
        save: 'حفظ الإعدادات',
        cancel: 'إلغاء',
        reset: 'استعادة الافتراضي',
        testAdhan: 'تجربة تنبيه الأذان',
        syncNow: 'تصفير تصحيح الساعة'
      },
      messages: {
        saved: 'تم حفظ الإعدادات بنجاح',
        resetDone: 'تمت استعادة الإعدادات الافتراضية',
        methodNote: 'حساب متوافق مع وزارة الأوقاف المغربية (فجر 19° • عشاء 17° • مالكي)',
        freeWaqt: 'مجاني وخالٍ تماماً من الإعلانات والتتبع — لوجه الله تعالى'
      }
    },
    fr: {
      dir: 'ltr',
      appName: 'Tawkit Maroc',
      defaultMosque: 'Écran Mosquée & Maison',
      country: 'Royaume du Maroc',
      nextPrayerLabel: 'Prochaine prière',
      iqamaCountdownLabel: 'Iqama dans',
      adhanNowTitle: "C'est l'heure de la prière",
      iqamaSoonSubtitle: "L'invocation entre l'Adhan et l'Iqama est exaucée",
      dismissAlert: 'Fermer (Enter / Back)',
      iqamaAfter: 'Iqama après',
      minuteShort: 'min',
      passed: 'Passée',
      upcoming: 'Suivante',
      current: 'En cours',
      settingsBtn: 'Paramètres',
      fullscreenBtn: 'Plein écran',
      offlineBadge: 'Hors ligne',
      onlineBadge: 'Prêt localement',
      wakeActive: 'Écran actif',
      wakeInactive: 'Veille auto',
      prayers: {
        fajr: 'Fajr',
        sunrise: 'Chourouk',
        dhuhr: 'Dhouhr',
        jummah: 'Joumouaa',
        asr: 'Asr',
        maghrib: 'Maghrib',
        isha: 'Icha'
      },
      weekdays: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
      gregMonths: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
      hijriMonths: ['Mouharram', 'Safar', 'Rabi al-awal', 'Rabi ath-thani', 'Joumada al-oula', 'Joumada ath-thaniya', 'Rajab', 'Chaabane', 'Ramadan', 'Chawwal', 'Dhou al-qaada', 'Dhou al-hijja'],
      hijriSuffix: 'H',
      contentTypes: {
        verses: 'Verset coranique',
        hadiths: 'Hadith',
        adhkarMorning: 'Invocations du matin',
        adhkarEvening: 'Invocations du soir',
        adhkarAfterPrayer: 'Après la prière'
      },
      tzLabels: {
        gmt1: 'GMT+1 (Heure légale)',
        gmt: 'GMT (Ramadan / Hiver)',
        device: "Heure de l'appareil"
      },
      remoteHint: 'Navigation : Flèches ↑↓←→  •  OK : Enter  •  Retour : Esc  •  Réglages : S',
      settingsTitle: "Paramètres de l'écran",
      tabs: {
        general: 'Ville & Langue',
        iqama: 'Iqama',
        adjust: 'Ajustements',
        clock: 'Horloge & RTC',
        display: 'Affichage & Thème'
      },
      labels: {
        region: 'Région',
        city: 'Ville',
        mosqueName: 'Nom de la mosquée / foyer',
        mosquePlaceholder: 'Ex: Mosquée As-Sunnah',
        language: 'Langue',
        timezone: 'Fuseau horaire (Maroc)',
        theme: 'Thème',
        themeDark: 'Sombre (Mosquée)',
        themeGreen: 'Vert Islamique (Maroc)',
        themeLight: 'Clair (Haute lisibilité)',
        clock24h: 'Format 24 heures',
        showSeconds: 'Afficher les secondes',
        hijriAdjust: 'Ajustement Hégirien (jours)',
        clockOffsetMin: 'Correction manuelle RTC (minutes)',
        clockOffsetSec: 'Correction fine (secondes)',
        adhanAlertSec: "Durée d'alerte Adhan (sec)",
        enableSound: 'Bip discret à l’Adhan',
        keepScreenOn: 'Garder l’écran allumé',
        dimAtNight: 'Assombrir la nuit',
        contentMode: 'Contenu affiché',
        contentAuto: 'Automatique selon l’heure',
        contentVerses: 'Versets du Coran',
        contentHadiths: 'Hadiths',
        contentAdhkar: 'Invocations (Adhkar)',
        contentRotate: 'Rotation du contenu (sec)',
        iqamaHint: "Définissez le délai en minutes entre l'Adhan et l'Iqama.",
        adjustHint: 'Ajustez chaque prière en minutes selon le calendrier officiel du ministère.'
      },
      buttons: {
        save: 'Enregistrer',
        cancel: 'Annuler',
        reset: 'Réinitialiser',
        testAdhan: "Tester l'alerte Adhan",
        syncNow: 'Remettre à zéro RTC'
      },
      messages: {
        saved: 'Paramètres enregistrés avec succès',
        resetDone: 'Paramètres par défaut restaurés',
        methodNote: 'Méthode Habous Maroc (Fajr 19° • Icha 17° • Malékite)',
        freeWaqt: 'Gratuit, sans publicité ni suivi — Waqf / Fi Sabilillah'
      }
    },
    zgh: {
      dir: 'rtl',
      appName: 'ⵜⴰⵡⵇⵉⵜ ⵏ ⵍⵎⵖⵔⵉⴱ',
      defaultMosque: 'ⴰⵙⵉⴼⴹ ⵏ ⵜⵎⵣⴳⵉⴷⴰ ⴷ ⵜⴳⵎⵎⵉ',
      country: 'ⵜⴰⴳⵍⴷⵉⵜ ⵏ ⵍⵎⵖⵔⵉⴱ',
      nextPrayerLabel: 'ⵜⴰⵥⴰⵍⵍⵉⵜ ⴷ ⵢⵓⵛⴽⴰⵏ',
      iqamaCountdownLabel: 'ⴰⵙⵙⵉⴷⵏ ⵉ ⵍⵉⵇⴰⵎⴰ',
      adhanNowTitle: 'ⵢⵓⵡⴹ ⵓⴽⵓⴷ ⵏ ⵜⵥⴰⵍⵍⵉⵜ',
      iqamaSoonSubtitle: 'ⵜⴰⴷⵄⴰⵡⵜ ⴳⵔ ⵍⴰⴷⴰⵏ ⴷ ⵍⵉⵇⴰⵎⴰ ⵜⴻⵜⵜⵓⵇⴱⴰⵍ',
      dismissAlert: 'ⵇⵇⵏ (Enter / Back)',
      iqamaAfter: 'ⵍⵉⵇⴰⵎⴰ ⴷⴼⴼⵉⵔ',
      minuteShort: 'ⵜ',
      passed: 'ⵜⵣⵔⵉ',
      upcoming: 'ⵜⴰⵎⴰⵢⵏⵓⵜ',
      current: 'ⵖⵉⵍⴰⴷ',
      settingsBtn: 'ⵜⵉⵙⵖⴰⵍ',
      fullscreenBtn: 'ⴰⵙⵉⴼⴹ ⴰⵎⵇⵇⵔⴰⵏ',
      offlineBadge: 'ⴱⵍⴰ ⴰⵏⵜⵉⵔⵏⵉⵜ',
      onlineBadge: 'ⵉⵡⵊⴰⴷ ⵖ ⵓⴷⵖⴰⵔ',
      wakeActive: 'ⴰⵙⵉⴼⴹ ⵉⵅⴷⵎ',
      wakeInactive: 'ⴰⵙⴳⵯⵏ ⴰⵡⵓⵔⵎⴰⵏ',
      prayers: {
        fajr: 'ⵍⴼⵊⵔ',
        sunrise: 'ⴰⵙⵉⵏⴰⴳ',
        dhuhr: 'ⵜⵉⵣⵡⴰⵔⵏⵉⵏ',
        jummah: 'ⴰⵙⵉⵎⵡⴰⵙ',
        asr: 'ⵜⴰⴽⵯⵥⵉⵏ',
        maghrib: 'ⵜⵉⵏ ⵢⵉⵡⵓⵜⵛⵉ',
        isha: 'ⵜⵉⵏ ⵢⵉⴹⵙ'
      },
      weekdays: ['ⴰⵙⴰⵎⴰⵙ', 'ⴰⵢⵏⴰⵙ', 'ⴰⵙⵉⵏⴰⵙ', 'ⴰⴽⵕⴰⵙ', 'ⴰⴽⵡⴰⵙ', 'ⴰⵙⵉⵎⵡⴰⵙ', 'ⴰⵙⵉⴹⵢⴰⵙ'],
      gregMonths: ['ⵉⵏⵏⴰⵢⵔ', 'ⴱⵕⴰⵢⵕ', 'ⵎⴰⵕⵚ', 'ⵉⴱⵔⵉⵔ', 'ⵎⴰⵢⵢⵓ', 'ⵢⵓⵏⵢⵓ', 'ⵢⵓⵍⵢⵓⵣ', 'ⵖⵓⵛⵜ', 'ⵛⵓⵜⴰⵏⴱⵉⵔ', 'ⴽⵟⵓⴱⵕ', 'ⵏⵓⵡⴰⵏⴱⵉⵔ', 'ⴷⵓⵊⴰⵏⴱⵉⵔ'],
      hijriMonths: ['ⵎⵓⵃⵕⵕⴰⵎ', 'ⵚⴰⴼⴰⵕ', 'ⵕⴰⴱⵉⵄ 1', 'ⵕⴰⴱⵉⵄ 2', 'ⵊⵓⵎⴰⴷⴰ 1', 'ⵊⵓⵎⴰⴷⴰ 2', 'ⵕⴰⵊⴰⴱ', 'ⵛⴰⵄⴱⴰⵏ', 'ⵕⴰⵎⴰⴹⴰⵏ', 'ⵛⴰⵡⵡⴰⵍ', 'ⴷⵓ ⵍⵇⵉⵄⴷⴰ', 'ⴷⵓ ⵍⵃⵉⵊⵊⴰ'],
      hijriSuffix: 'ⵀ',
      contentTypes: {
        verses: 'ⴰⵢⴰⵜ ⵏ ⵍⵇⵓⵔⴰⵏ',
        hadiths: 'ⵍⵃⴰⴷⵉⵜ',
        adhkarMorning: 'ⵉⴹⴽⴰⵕⵏ ⵏ ⵜⵉⴼⴰⵡⵜ',
        adhkarEvening: 'ⵉⴹⴽⴰⵕⵏ ⵏ ⵜⴰⴷⴳⴳⵯⴰⵜ',
        adhkarAfterPrayer: 'ⵉⴹⴽⴰⵕⵏ ⴷⴼⴼⵉⵔ ⵜⵥⴰⵍⵍⵉⵜ'
      },
      tzLabels: {
        gmt1: 'GMT+1 (ⴰⴽⵓⴷ ⴰⵎⴰⴷⴷⵓⴷ)',
        gmt: 'GMT (ⵕⴰⵎⴰⴹⴰⵏ)',
        device: 'ⴰⴽⵓⴷ ⵏ ⵓⵍⴰⵍ'
      },
      remoteHint: 'ⵜⵉⵙⴰⵡⵔⵉⵏ: ↑↓←→  •  OK: Enter  •  ⵓⵖⵓⵍ: Esc  •  ⵜⵉⵙⵖⴰⵍ: S',
      settingsTitle: 'ⵜⵉⵙⵖⴰⵍ ⵏ ⵓⵙⵉⴼⴹ',
      tabs: {
        general: 'ⵜⴰⵎⴷⵉⵏⵜ',
        iqama: 'ⵍⵉⵇⴰⵎⴰ',
        adjust: 'ⴰⵙⵏⵎ',
        clock: 'ⵜⴰⵙⵔⴰⴳⵜ',
        display: 'ⴰⵙⵉⴼⴹ'
      },
      labels: {
        region: 'ⵜⴰⵎⵏⴰⴹⵜ',
        city: 'ⵜⴰⵎⴷⵉⵏⵜ',
        mosqueName: 'ⵉⵙⵎ ⵏ ⵜⵎⵣⴳⵉⴷⴰ',
        mosquePlaceholder: 'ⵜⴰⵎⵣⴳⵉⴷⴰ...',
        language: 'ⵜⵓⵜⵍⴰⵢⵜ',
        timezone: 'ⴰⴽⵓⴷ ⵏ ⵍⵎⵖⵔⵉⴱ',
        theme: 'ⴰⴽⵍⵓ',
        themeDark: 'ⵉⵎⵙⵍⵉ (ⵉⴹ)',
        themeGreen: 'ⴰⵣⴳⵣⴰⵡ ⵏ ⵍⵎⵖⵔⵉⴱ',
        themeLight: 'ⴰⵎⵍⵍⴰⵍ (ⴰⵣⴰⵍ)',
        clock24h: '24 ⵜⵙⵔⴰⴳⵉⵏ',
        showSeconds: 'ⵙⵙⴽⵏ ⵜⵉⵙⵉⵏⵉⵏ',
        hijriAdjust: 'ⴰⵙⵏⵎ ⵏ ⵓⵙⴳⴳⵯⴰⵙ ⴰⵀⵉⵊⵔⵉ',
        clockOffsetMin: 'ⴰⵙⵏⵎ ⵏ ⵜⵙⵔⴰⴳⵜ (ⵜⵉⵙⴷⴰⴷⵉⵏ)',
        clockOffsetSec: 'ⴰⵙⵏⵎ ⵏ ⵜⵙⵉⵏⵉⵏ',
        adhanAlertSec: 'ⴰⴽⵓⴷ ⵏ ⵍⴰⴷⴰⵏ',
        enableSound: 'ⴰⵎⵙⵍⵉ ⵏ ⵍⴰⴷⴰⵏ',
        keepScreenOn: 'ⴰⴷ ⵓⵔ ⵜⵅⵙⵉ ⵜⵙⵉⴼⴹⵜ',
        dimAtNight: 'ⴰⵙⵉⴼⴹ ⵉⵀⵡⵏ ⴳ ⵢⵉⴹ',
        contentMode: 'ⵜⵓⵎⴰⵢⵜ',
        contentAuto: 'ⴰⵡⵓⵔⵎⴰⵏ',
        contentVerses: 'ⵍⵇⵓⵔⴰⵏ',
        contentHadiths: 'ⵍⵃⴰⴷⵉⵜ',
        contentAdhkar: 'ⵉⴹⴽⴰⵕⵏ',
        contentRotate: 'ⴰⴽⵓⴷ ⵏ ⵓⵙⵏⴼⵍ (ⵙ)',
        iqamaHint: 'ⵙⵜⵉ ⵜⵉⵙⴷⴰⴷⵉⵏ ⴳⵔ ⵍⴰⴷⴰⵏ ⴷ ⵍⵉⵇⴰⵎⴰ.',
        adjustHint: 'ⵙⵏⵎ ⵜⵉⵙⴷⴰⴷⵉⵏ ⵏ ⴽⵓ ⵜⴰⵥⴰⵍⵍⵉⵜ.'
      },
      buttons: {
        save: 'ⵃⴹⵓ',
        cancel: 'ⵙⵔ',
        reset: 'ⵓⵖⵓⵍ ⵖⵔ ⵓⵎⵣⵡⴰⵔⵓ',
        testAdhan: 'ⴰⵔⵎ ⵍⴰⴷⴰⵏ',
        syncNow: 'ⵙⵙⵉⴼⴹ ⴰⵙⵏⵎ'
      },
      messages: {
        saved: 'ⵜⵜⵓⵃⴹⴰⵏⵜ ⵜⵙⵖⴰⵍ',
        resetDone: 'ⵓⵖⵓⵍⵏⵜ ⵜⵙⵖⴰⵍ',
        methodNote: 'ⵜⴰⵡⵇⵉⵜ ⵏ ⵍⵎⵖⵔⵉⴱ (19° / 17° / ⵎⴰⵍⵉⴽⵉ)',
        freeWaqt: 'ⴼⴰⴱⵓⵔ ⴱⵍⴰ ⵉⵙⵓⵙⵔⵏ — ⵉ ⵡⵓⴷⵎ ⵏ ⵕⴱⴱⵉ'
      }
    }
  };

  function getLang(code) {
    return TRANSLATIONS[code] || TRANSLATIONS.ar;
  }

  function cityName(city, lang) {
    if (!city) return '';
    if (lang === 'fr') return city.nameFr || city.nameAr;
    if (lang === 'zgh') return city.nameZgh || city.nameAr;
    return city.nameAr;
  }

  function regionName(region, lang) {
    if (!region) return '';
    if (lang === 'fr') return region.nameFr || region.nameAr;
    if (lang === 'zgh') return region.nameZgh || region.nameAr;
    return region.nameAr;
  }

  function contentSource(item, lang) {
    if (!item) return '';
    if (lang === 'fr') return item.sourceFr || item.source;
    if (lang === 'zgh') return item.sourceZgh || item.source;
    return item.source;
  }

  global.TawkitI18n = {
    TRANSLATIONS,
    getLang,
    cityName,
    regionName,
    contentSource
  };
})(window);
