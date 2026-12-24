# دليل بناء ملف APK لتطبيق Tawkit-MA

يدعم هذا الإعداد توليد ملفات APK متوافقة مع:
- **Android 5.0 إلى 14** (`minSdkVersion 21`, `armeabi-v7a` و `arm64-v8a` و `universalApk`)
- **Android 15 / 16** (`targetSdkVersion 35/36`, `arm64-v8a` مع توافق صفحات الذاكرة 16KB)
- **Android TV / TV Box** (عبر `LEANBACK_LAUNCHER` وإبقاء الشاشة مضاءة `WAKE_LOCK`)

## الخطوات
1. تأكد من تثبيت Node.js (v18+) و Android Studio (مع Android SDK 35 أو 36).
2. جهّز مجلد الويب النظيف داخل `www/`:
   ```bash
   node packaging/copy-web.js
   ```
3. ثبّت أدوات Capacitor وأضف منصة أندرويد (يتم ذلك مرة واحدة فقط):
   ```bash
   npm install --save-dev @capacitor/core @capacitor/cli @capacitor/android
   npx cap add android
   npx cap sync android
   ```
4. انسخ إعدادات ملف [AndroidManifest.xml](./android/AndroidManifest.xml) إلى `android/app/src/main/AndroidManifest.xml` (أو أضف `LEANBACK_LAUNCHER` و `WAKE_LOCK` و `android:screenOrientation="sensorLandscape"`).
5. طبّق قيم [build.gradle.template](./android/build.gradle.template) داخل `android/app/build.gradle` و `android/variables.gradle`.
6. لمنع إطفاء الشاشة نهائياً على أجهزة Android TV القديمة (أندرويد 5 إلى 9)، أضف السطر التالي داخل `onCreate()` في `MainActivity.java`:
   ```java
   getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
   ```
7. افتح المشروع في Android Studio لبناء APK موقّع:
   ```bash
   npx cap open android
   ```
   ثم اختر: **Build → Generate Signed Bundle / APK → APK**.
   ستحصل على:
   - `app-universal-release.apk` (يعمل على جميع الأجهزة 5–16)
   - `app-arm64-v8a-release.apk` (مخصص للأجهزة الحديثة وأندرويد 15/16)
   - `app-armeabi-v7a-release.apk` (خفيف لأجهزة TV Box القديمة 2GB RAM)
