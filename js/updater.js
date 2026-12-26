/* Tawkit-MA — Online Update Checker */
(function () {
  'use strict';

  const APP_VERSION = '1.1.0';
  const VERSION_URL = 'https://raw.githubusercontent.com/Abde-DR/TawQit-MA-TV/main/version.json';

  let updateBanner = null;

  function showNotification(version) {
    const banner = document.createElement('div');
    banner.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:2000;background:#e05a5a;color:#fff;padding:10px 20px;border-radius:5px;';
    banner.innerHTML = 'تطبيق TawQit-MA: يوجد تحديث جديد (الإصدار ' + version + ')';
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 5000);
  }

  async function check() {
    try {
      const xhr = new XMLHttpRequest();
      xhr.timeout = 5000;
      xhr.onload = () => {
        try {
          let data;
          try {
            data = JSON.parse(xhr.responseText);
          } catch (e) {
            // Invalid JSON response - ignore
            console.error('Step 3 ERROR: Failed to parse JSON response:', e.message);
            return;
          }
          if (data && data.version) {
            showNotification(data.version);
          }
        } catch (e) { /* ignore */ }
      };
      xhr.ontimeout = () => { /* ignore */ };
      xhr.onerror = () => { /* ignore */ };
      xhr.open('GET', VERSION_URL);
      xhr.send();
    } catch (e) { /* ignore */ }
  }

  window.TawkitUpdater = { checkForUpdates: check };

  if (navigator.onLine) {
    setTimeout(() => { check(); }, 1000);
  }
  window.addEventListener('online', () => { setTimeout(() => { check(); }, 2000); }
  );
})();