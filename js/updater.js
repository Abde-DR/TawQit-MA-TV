/* Tawkit-MA — Online Update Checker
 * Checks for updates from GitHub Raw version.json
 * Designed for Android TV / older WebView compatibility
 * Uses timeout and try/catch to never break the app
 */
(function () {
  'use strict';

  // Current app version - keep in sync with version.json "version" field
  const APP_VERSION = '1.1.0';
  const APP_BUILD = 2;

  // GitHub Raw URL for version manifest
  const VERSION_URL = 'https://raw.githubusercontent.com/Abde-DR/TawQit-MA-TV/main/version.json';

  // UI elements
  let updateBanner = null;
  let updateTitle = null;
  let updateNotes = null;
  let btnUpdate = null;
  let btnSkip = null;

  /**
   * Show update notification on TV screen (D-Pad compatible)
   * @param {string} version - New version string (e.g. "1.1.1")
   * @param {string} notes - Update notes in Arabic
   */
  function showUpdateNotification(version, notes) {
    // Remove existing banner if present
    if (updateBanner) {
      updateBanner.remove();
      updateBanner = null;
    }

    // Create banner container
    updateBanner = document.createElement('div');
    updateBanner.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2000;
      background: var(--accent);
      color: var(--accent-text);
      padding: 14px 24px;
      border-radius: var(--radius-sm);
      font-size: clamp(0.85rem, 2vw, 1rem);
      font-weight: 700;
      box-shadow: 0 8px 24px rgba(0,0,0,0.4);
      text-align: center;
      min-width: 260px;
      word-wrap: break-word;
    `;
    updateBanner.setAttribute('role', 'alert');
    updateBanner.setAttribute('aria-live', 'polite');

    updateBanner.innerHTML = `
      <strong>يوجد تحديث جديد متاح (الإصدار ${version})</strong><br>
      ${notes}<br>
      <button id="updateBtnOK" style="margin:6px 8px 6px auto; padding:6px 12px; font-size:0.88rem; font-weight:700;">موافق (OK)</button>
      <button id="updateBtnBack" style="padding:6px 12px; font-size:0.88rem; font-weight:700;">خلف (Back)</button>
    `;

    document.body.appendChild(updateBanner);

    // Attach event listeners for D-Pad buttons
    const btnOK = updateBanner.querySelector('#updateBtnOK');
    const btnBack = updateBanner.querySelector('#updateBtnBack');

    if (btnOK) {
      btnOK.addEventListener('click', () => {
        // Open GitHub releases page for update
        window.open(VERSION_URL, '_blank');
        // Also try to reload after a delay to simulate update check completion
        setTimeout(() => {
          if (updateBanner && updateBanner.parentNode) {
            updateBanner.parentNode.removeChild(updateBanner);
            updateBanner = null;
          }
        }, 2000);
      });
    }

    if (btnBack) {
      btnBack.addEventListener('click', () => {
        if (updateBanner && updateBanner.parentNode) {
          updateBanner.parentNode.removeChild(updateBanner);
          updateBanner = null;
        }
      });
    }
  }

  /**
   * Hide the update notification banner
   */
  function hideUpdateNotification() {
    if (updateBanner && updateBanner.parentNode) {
      updateBanner.parentNode.removeChild(updateBanner);
      updateBanner = null;
    }
  }

  /**
   * Fetch version.json from GitHub with short timeout
   * @returns {Promise<Object|null>} Parsed version data or null on failure
   */
  async function fetchVersionData() {
    return new Promise((resolve) => {
      const xhr = new XMLHttpRequest();
      xhr.timeout = 5000; // 5 seconds timeout
      xhr.ontimeout = () => resolve(null);
      xhr.onerror = () => resolve(null);
      xhr.onload = () => {
        try {
          const data = JSON.parse(xhr.responseText);
          resolve(data);
        } catch (e) {
          resolve(null);
        }
      };
      xhr.open('GET', VERSION_URL);
      xhr.send();
    });
  }

  /**
   * Compare current app version with remote version
   * @param {Object} remote - Remote version data from version.json
   * @returns {boolean} true if remote is newer
   */
  function isUpdateAvailable(remote) {
    if (!remote || !remote.version || !remote.build) return false;

    // Compare version strings (semantic versioning)
    const remoteParts = remote.version.split('.').map(Number);
    const currentParts = APP_VERSION.split('.').map(Number);

    // Compare major.minor.patch
    for (let i = 0; i < 3; i++) {
      const remoteVal = remoteParts[i] || 0;
      const currentVal = currentParts[i] || 0;
      if (remoteVal > currentVal) return true;
      if (remoteVal < currentVal) return false;
    }

    // If version numbers are equal, compare build numbers
    return (remote.build || 0) > (APP_BUILD || 0);
  }

  /**
   * Main update check function - call on app start or when user requests
   * Shows notification only if update is available and internet is present
   */
  async function checkForUpdates() {
    // Skip check if already showing notification
    if (updateBanner) return;

    try {
      const remoteData = await fetchVersionData();

      if (!remoteData) {
        // Failed to fetch - silently continue, don't break anything
        return;
      }

      if (isUpdateAvailable(remoteData)) {
        showUpdateNotification(remoteData.version, remoteData.notes || '');
      }
      // If no update available, do nothing (silent)
    } catch (e) {
      // Any error - silently continue, never break the TV app
      // console.log('Update check skipped:', e.message);
    }
  }

  /**
   * Manual update check trigger from settings
   */
  function checkNow() {
    checkForUpdates();
  }

  /**
   * Get current app version info
   * @returns {{version: string, build: number, url: string}}
   */
  function getCurrentVersion() {
    return {
      version: APP_VERSION,
      build: APP_BUILD,
      url: VERSION_URL
    };
  }

  // Expose public methods for external calling
  window.TawkitUpdater = {
    checkForUpdates,
    checkNow,
    getCurrentVersion
  };

  // Auto-check on DOMContentLoaded if network seems available
  // We use a simple check - if online flag is set, try the check
  // But we wrap it so failure doesn't affect anything
  if (navigator.onLine) {
    // Small delay to let network stabilize
    setTimeout(() => {
      try {
        checkForUpdates();
      } catch (e) {
        // Ignore errors during auto-check
      }
    }, 1000);
  }

  // Handle online/offline status changes - retry check if back online
  window.addEventListener('online', () => {
    setTimeout(() => {
      try {
        checkForUpdates();
      } catch (e) {
        // Ignore
      }
    }, 2000);
  }

})();