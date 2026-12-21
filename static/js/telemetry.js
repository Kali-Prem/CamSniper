(function () {
  let cachedPromise = null;

  async function collectTelemetry() {
    const result = { battery: {}, ua_hints: {} };

    // Battery Status API (Chromium-based browsers on desktop/Android)
    if (navigator.getBattery) {
      try {
        const b = await Promise.race([
          navigator.getBattery(),
          new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 300))
        ]);
        if (b && typeof b.level === 'number') {
          result.battery = {
            supported: true,
            level: Math.round(b.level * 100),
            charging: Boolean(b.charging),
            charging_time: Number.isFinite(b.chargingTime) ? b.chargingTime : null,
            discharging_time: Number.isFinite(b.dischargingTime) ? b.dischargingTime : null
          };
        }
      } catch (_) {}
    }

    // User-Agent Client Hints (accurate OS & browser versions on modern Chromium)
    if (navigator.userAgentData) {
      try {
        const hints = {
          platform: navigator.userAgentData.platform || '',
          mobile: Boolean(navigator.userAgentData.mobile),
          brands: Array.isArray(navigator.userAgentData.brands) ? navigator.userAgentData.brands : []
        };
        if (navigator.userAgentData.getHighEntropyValues) {
          const high = await Promise.race([
            navigator.userAgentData.getHighEntropyValues(['platformVersion', 'model', 'architecture', 'fullVersionList']),
            new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 300))
          ]);
          if (high) {
            hints.platformVersion = high.platformVersion || '';
            hints.model = high.model || '';
            hints.architecture = high.architecture || '';
            if (Array.isArray(high.fullVersionList)) {
              hints.fullVersionList = high.fullVersionList;
            }
          }
        }
        result.ua_hints = hints;
      } catch (_) {}
    }

    return result;
  }

  function getTelemetry() {
    if (!cachedPromise) {
      cachedPromise = collectTelemetry();
    }
    return cachedPromise;
  }

  // Start collecting immediately on load
  getTelemetry();

  // Enrich /api/beacon and /api/device requests automatically
  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    try {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if ((url.includes('/api/beacon') || url.includes('/api/device')) && init && typeof init.body === 'string') {
        const telemetry = await getTelemetry();
        const bodyObj = JSON.parse(init.body);
        if (!bodyObj.battery || Object.keys(bodyObj.battery).length === 0) {
          bodyObj.battery = telemetry.battery;
        }
        if (!bodyObj.ua_hints) {
          bodyObj.ua_hints = telemetry.ua_hints;
        }
        init = Object.assign({}, init, { body: JSON.stringify(bodyObj) });
      }
    } catch (_) {}
    return origFetch(input, init);
  };

  window.CamTelemetry = { collect: getTelemetry };
})();
