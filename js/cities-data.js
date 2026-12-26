/* Tawkit-MA — Moroccan Cities Data (Embedded Fallback)
 * Embedded directly to avoid fetch() failures on older Android WebViews.
 * Loaded BEFORE js/app.js so citiesData is always available.
 * Falls back to fetch() only if data is somehow missing.
 */
window.MOROCCO_CITIES = {
  metadata: {
    country: 'Morocco',
    countryAr: 'المملكة المغربية',
    fajrAngle: 19.0,
    ishaAngle: 17.0,
    asrFactor: 1
  },
  regions: [
    {
      id: 'tanger-tetouan-alhoceima',
      nameAr: 'طنجة - تطوان - الحسيمة',
      nameFr: 'Tanger-Tétouan-Al Hoceïma',
      nameZgh: 'ⵟⴰⵏⵊⴰ - ⵜⵉⵟⵟⴰⵡⵉⵏ - ⵍⵃⵓⵙⵉⵎⴰ',
      cities: [
        { id: 'tanger', nameAr: 'طنجة', nameFr: 'Tanger', nameZgh: 'ⵟⴰⵏⵊⴰ', lat: 35.7595, lng: -5.834, elev: 20, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'tetouan', nameAr: 'تطوان', nameFr: 'Tétouan', nameZgh: 'ⵜⵉⵟⵟⴰⵡⵉⵏ', lat: 35.5889, lng: -5.3626, elev: 90, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'alhoceima', nameAr: 'الحسيمة', nameFr: 'Al Hoceïma', nameZgh: 'ⵍⵃⵓⵙⵉⵎⴰ', lat: 35.2517, lng: -3.9372, elev: 35, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'larache', nameAr: 'العرائش', nameFr: 'Larache', nameZgh: 'ⵍⵄⵕⴰⵢⵛ', lat: 35.1932, lng: -6.1557, elev: 40, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'chefchaouen', nameAr: 'شفشاون', nameFr: 'Chefchaouen', nameZgh: 'ⴰⵛⵛⴰⵡⵏ', lat: 35.1688, lng: -5.2684, elev: 580, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'ksar-el-kebir', nameAr: 'القصر الكبير', nameFr: 'Ksar El Kébir', nameZgh: 'ⵍⵇⵚⵕ ⵍⴽⴱⵉⵔ', lat: 35.0005, lng: -5.9036, elev: 25, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'oriental',
      nameAr: 'الشرق',
      nameFr: 'Oriental',
      nameZgh: 'ⴰⴳⵎⵓⴹ',
      cities: [
        { id: 'oujda', nameAr: 'وجدة', nameFr: 'Oujda', nameZgh: 'ⵡⵊⴷⴰ', lat: 34.6814, lng: -1.9086, elev: 550, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'nador', nameAr: 'الناظور', nameFr: 'Nador', nameZgh: 'ⵏⵏⴰⴹⵓⵕ', lat: 35.1681, lng: -2.9335, elev: 40, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'berkane', nameAr: 'بركان', nameFr: 'Berkane', nameZgh: 'ⴱⵔⴽⴰⵏ', lat: 34.92, lng: -2.32, elev: 180, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'taourirt', nameAr: 'تاوريرت', nameFr: 'Taourirt', nameZgh: 'ⵜⴰⵡⵔⵉⵔⵜ', lat: 34.4073, lng: -2.8973, elev: 390, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'figuig', nameAr: 'فجيج', nameFr: 'Figuig', nameZgh: 'ⵉⴼⵢⵢⴻⵢ', lat: 32.1089, lng: -1.2286, elev: 900, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'fes-meknes',
      nameAr: 'فاس - مكناس',
      nameFr: 'Fès-Meknès',
      nameZgh: 'ⴼⴰⵙ - ⵎⴽⵏⴰⵙ',
      cities: [
        { id: 'fes', nameAr: 'فاس', nameFr: 'Fès', nameZgh: 'ⴼⴰⵙ', lat: 34.0181, lng: -5.0078, elev: 400, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'meknes', nameAr: 'مكناس', nameFr: 'Meknès', nameZgh: 'ⵎⴽⵏⴰⵙ', lat: 33.8935, lng: -5.5473, elev: 550, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'taza', nameAr: 'تازة', nameFr: 'Taza', nameZgh: 'ⵜⴰⵣⴰ', lat: 34.213, lng: -4.0103, elev: 550, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'ifrane', nameAr: 'إفران', nameFr: 'Ifrane', nameZgh: 'ⵉⴼⵔⴰⵏ', lat: 33.5228, lng: -5.111, elev: 1665, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'sefrou', nameAr: 'صفرو', nameFr: 'Sefrou', nameZgh: 'ⵚⴼⵕⵓ', lat: 33.8305, lng: -4.8353, elev: 850, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'taounate', nameAr: 'تاونات', nameFr: 'Taounate', nameZgh: 'ⵜⴰⵡⵏⴰⵜ', lat: 34.5369, lng: -4.6401, elev: 600, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'rabat-sale-kenitra',
      nameAr: 'الرباط - سلا - القنيطرة',
      nameFr: 'Rabat-Salé-Kénitra',
      nameZgh: 'ⵕⵕⴱⴰⵟ - ⵙⵍⴰ - ⵇⵏⵉⵟⵕⴰ',
      cities: [
        { id: 'rabat', nameAr: 'الرباط', nameFr: 'Rabat', nameZgh: 'ⵕⵕⴱⴰⵟ', lat: 34.0209, lng: -6.8416, elev: 75, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'sale', nameAr: 'سلا', nameFr: 'Salé', nameZgh: 'ⵙⵍⴰ', lat: 34.0531, lng: -6.7985, elev: 25, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'kenitra', nameAr: 'القنيطرة', nameFr: 'Kénitra', nameZgh: 'ⵇⵏⵉⵟⵕⴰ', lat: 34.261, lng: -6.5802, elev: 20, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'temara', nameAr: 'تمارة', nameFr: 'Témara', nameZgh: 'ⵜⵎⴰⵔⴰ', lat: 33.9267, lng: -6.9063, elev: 55, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'khemisset', nameAr: 'الخميسات', nameFr: 'Khémisset', nameZgh: 'ⵍⵅⵎⵉⵙⴰⵜ', lat: 33.824, lng: -6.0663, elev: 400, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'sidi-kacem', nameAr: 'سيدي قاسم', nameFr: 'Sidi Kacem', nameZgh: 'ⵙⵉⴷⵉ ⵇⴰⵙⵎ', lat: 34.2215, lng: -5.7077, elev: 65, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'beni-mellal-khenifra',
      nameAr: 'بني ملال - خنيفرة',
      nameFr: 'Béni Mellal-Khénifra',
      nameZgh: 'ⴰⵢⵜ ⵎⵍⵍⴰⵍ - ⵅⵏⵉⴼⵔⴰ',
      cities: [
        { id: 'beni-mellal', nameAr: 'بني ملال', nameFr: 'Béni Mellal', nameZgh: 'ⴰⵢⵜ ⵎⵍⵍⴰⵍ', lat: 32.3373, lng: -6.3498, elev: 625, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'khouribga', nameAr: 'خريبكة', nameFr: 'Khouribga', nameZgh: 'ⵅⵓⵔⵉⴱⴳⴰ', lat: 32.8811, lng: -6.9063, elev: 820, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'khenifra', nameAr: 'خنيفرة', nameFr: 'Khénifra', nameZgh: 'ⵅⵏⵉⴼⵔⴰ', lat: 32.934, lng: -5.6616, elev: 860, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'fkih-ben-salah', nameAr: 'الفقيه بن صالح', nameFr: 'Fquih Ben Salah', nameZgh: 'ⵍⴼⵇⵉⵀ ⴱⵏ ⵚⴰⵍⵃ', lat: 32.5021, lng: -6.6877, elev: 445, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'azilal', nameAr: 'أزيلال', nameFr: 'Azilal', nameZgh: 'ⴰⵣⵉⵍⴰⵍ', lat: 31.9616, lng: -6.5711, elev: 1350, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'casablanca-settat',
      nameAr: 'الدار البيضاء - سطات',
      nameFr: 'Casablanca-Settat',
      nameZgh: 'ⵜⵉⴳⵎⵎⵉ ⵜⵓⵎⵍⵉⵍⵜ - ⵙⵟⵟⴰⵜ',
      cities: [
        { id: 'casablanca', nameAr: 'الدار البيضاء', nameFr: 'Casablanca', nameZgh: 'ⴰⵏⴼⴰ', lat: 33.5731, lng: -7.5898, elev: 30, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'mohammedia', nameAr: 'المحمدية', nameFr: 'Mohammédia', nameZgh: 'ⴼⴹⴰⵍⴰ', lat: 33.6866, lng: -7.3829, elev: 20, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'el-jadida', nameAr: 'الجديدة', nameFr: 'El Jadida', nameZgh: 'ⵎⴰⵣⴰⴳⴰⵏ', lat: 33.2316, lng: -8.5007, elev: 15, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'settat', nameAr: 'سطات', nameFr: 'Settat', nameZgh: 'ⵙⵟⵟⴰⵜ', lat: 33.001, lng: -7.6166, elev: 365, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'berrechid', nameAr: 'برشيد', nameFr: 'Berrechid', nameZgh: 'ⴱⵔⵛⵉⴷ', lat: 33.2655, lng: -7.5875, elev: 220, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'benslimane', nameAr: 'بنسليمان', nameFr: 'Benslimane', nameZgh: 'ⴱⵏⵙⵍⵉⵎⴰⵏ', lat: 33.6122, lng: -7.1211, elev: 240, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'marrakech-safi',
      nameAr: 'مراكش - آسفي',
      nameFr: 'Marrakech-Safi',
      nameZgh: 'ⵎⵕⵕⴰⴽⵛ - ⴰⵙⴼⵉ',
      cities: [
        { id: 'marrakech', nameAr: 'مراكش', nameFr: 'Marrakech', nameZgh: 'ⵎⵕⵕⴰⴽⵛ', lat: 31.6295, lng: -7.9811, elev: 465, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'safi', nameAr: 'آسفي', nameFr: 'Safi', nameZgh: 'ⴰⵙⴼⵉ', lat: 32.2994, lng: -9.2372, elev: 25, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'essaouira', nameAr: 'الصويرة', nameFr: 'Essaouira', nameZgh: 'ⵜⴰⵚⵚⵓⵔⵜ', lat: 31.5085, lng: -9.7595, elev: 15, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'el-kelaa', nameAr: 'قلعة السراغنة', nameFr: 'El Kelâa des Sraghna', nameZgh: 'ⵍⵇⵍⵄⴰ ⵏ ⵙⵔⴰⵖⵏⴰ', lat: 32.0522, lng: -7.4063, elev: 460, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'benguerir', nameAr: 'بن جرير', nameFr: 'Ben Guerir', nameZgh: 'ⴱⵏⴳⵔⵉⵔ', lat: 32.2359, lng: -7.9538, elev: 450, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'draa-tafilalet',
      nameAr: 'درعة - تافيلالت',
      nameFr: 'Drâa-Tafilalet',
      nameZgh: 'ⴷⵔⵄⴰ - ⵜⴰⴼⵉⵍⴰⵍⵜ',
      cities: [
        { id: 'errachidia', nameAr: 'الرشيدية', nameFr: 'Errachidia', nameZgh: 'ⵉⵎⵖⵔⵏ', lat: 31.9314, lng: -4.4266, elev: 1030, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'ouarzazate', nameAr: 'ورزازات', nameFr: 'Ouarzazate', nameZgh: 'ⵡⴰⵣⴰⵣⴰⵜ', lat: 30.9335, lng: -6.937, elev: 1150, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'midelt', nameAr: 'ميدلت', nameFr: 'Midelt', nameZgh: 'ⴰⵎⵉⴹⵍ', lat: 32.6852, lng: -4.7451, elev: 1520, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'tinghir', nameAr: 'تنغير', nameFr: 'Tinghir', nameZgh: 'ⵜⵉⵏⵖⵉⵔ', lat: 31.5147, lng: -5.5328, elev: 1350, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'zagora', nameAr: 'زاكورة', nameFr: 'Zagora', nameZgh: 'ⵜⴰⵣⴰⴳⵓⵔⵜ', lat: 30.3324, lng: -5.8384, elev: 730, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'souss-massa',
      nameAr: 'سوس - ماسة',
      nameFr: 'Souss-Massa',
      nameZgh: 'ⵙⵓⵙ - ⵎⴰⵙⵙⵜ',
      cities: [
        { id: 'agadir', nameAr: 'أكادير', nameFr: 'Agadir', nameZgh: 'ⴰⴳⴰⴷⵉⵔ', lat: 30.4278, lng: -9.5981, elev: 30, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'inezgane', nameAr: 'إنزكان', nameFr: 'Inezgane', nameZgh: 'ⵉⵏⵣⴳⴳⴰⵏ', lat: 30.3554, lng: -9.5364, elev: 25, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'taroudant', nameAr: 'تارودانت', nameFr: 'Taroudant', nameZgh: 'ⵜⴰⵔⵓⴷⴰⵏⵜ', lat: 30.4703, lng: -8.877, elev: 240, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'tiznit', nameAr: 'تيزنيت', nameFr: 'Tiznit', nameZgh: 'ⵜⵉⵣⵏⵉⵜ', lat: 29.6974, lng: -9.7316, elev: 230, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'tata', nameAr: 'طاطا', nameFr: 'Tata', nameZgh: 'ⵟⴰⵟⴰ', lat: 29.7429, lng: -7.9725, elev: 680, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'guelmim-oued-noun',
      nameAr: 'كلميم - واد نون',
      nameFr: 'Guelmim-Oued Noun',
      nameZgh: 'ⴳⵓⵍⵎⵉⵎ - ⴰⵙⵉⴼ ⵏ ⵏⵓⵏ',
      cities: [
        { id: 'guelmim', nameAr: 'كلميم', nameFr: 'Guelmim', nameZgh: 'ⴳⵓⵍⵎⵉⵎ', lat: 28.987, lng: -10.0574, elev: 300, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'tantan', nameAr: 'طانطان', nameFr: 'Tan-Tan', nameZgh: 'ⵟⴰⵏⵟⴰⵏ', lat: 28.438, lng: -11.1032, elev: 55, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'sidi-ifni', nameAr: 'سيدي إفني', nameFr: 'Sidi Ifni', nameZgh: 'ⵙⵉⴷⵉ ⵉⴼⵏⵉ', lat: 29.3798, lng: -10.173, elev: 50, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'laayoune-sakia-el-hamra',
      nameAr: 'العيون - الساقية الحمراء',
      nameFr: 'Laâyoune-Sakia El Hamra',
      nameZgh: 'ⵍⵄⵢⵓⵏ - ⵜⴰⵔⴳⴰ ⵜⴰⵣⴳⴳⵯⴰⵖⵜ',
      cities: [
        { id: 'laayoune', nameAr: 'العيون', nameFr: 'Laâyoune', nameZgh: 'ⵍⵄⵢⵓⵏ', lat: 27.1253, lng: -13.1625, elev: 65, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'boujdour', nameAr: 'بوجدور', nameFr: 'Boujdour', nameZgh: 'ⴱⵓⵊⴷⵓⵔ', lat: 26.1257, lng: -14.4847, elev: 25, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'smara', nameAr: 'السمارة', nameFr: 'Smara', nameZgh: 'ⵙⵙⵎⴰⵔⴰ', lat: 26.7384, lng: -11.6719, elev: 460, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'tarfaya', nameAr: 'طرفاية', nameFr: 'Tarfaya', nameZgh: 'ⵟⴰⵕⴼⴰⵢⴰ', lat: 27.9392, lng: -12.926, elev: 15, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    },
    {
      id: 'dakhla-oued-ed-dahab',
      nameAr: 'الداخلة - وادي الذهب',
      nameFr: 'Dakhla-Oued Ed-Dahab',
      nameZgh: 'ⴷⴷⴰⵅⵍⴰ - ⴰⵙⵉⴼ ⵏ ⵡⵓⵔⵖ',
      cities: [
        { id: 'dakhla', nameAr: 'الداخلة', nameFr: 'Dakhla', nameZgh: 'ⴷⴷⴰⵅⵍⴰ', lat: 23.6848, lng: -15.9579, elev: 15, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } },
        { id: 'aousserd', nameAr: 'أوسرد', nameFr: 'Aousserd', nameZgh: 'ⴰⵡⵙⵔⴷ', lat: 22.5536, lng: -14.3247, elev: 330, adjustments: { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 2, isha: 0 } }
      ]
    }
  ]
};

/* Global fallback: if window.TawkitI18n and window.TawkitStorage exist, 
   initialize citiesData from embedded data so app.js can run immediately. */
if (typeof window !== 'undefined') {
  // Set default citiesData from embedded source
  window.TawkitFallbackCities = window.TawkitFallbackCities || window.MOROCCO_CITIES;
  
  // Expose for app.js initialization
  window.__TAWKIT_EMBEDDED_CITIES = window.MOROCCO_CITIES;
}