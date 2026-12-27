const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

function makeElement(id = '') {
  const listeners = new Map();
  return {
    id,
    hidden: false,
    disabled: false,
    open: false,
    value: 0,
    max: 100,
    textContent: '',
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    click() {
      for (const fn of listeners.get('click') || []) fn();
    },
    showModal() { this.open = true; },
    close() {
      this.open = false;
      for (const fn of listeners.get('close') || []) fn();
    },
    removeAttribute(attr) { if (attr === 'value') this.value = undefined; }
  };
}

function setupUpdater({ native = true, platform = 'android', plugin = null, online = true } = {}) {
  const ids = [
    'update-dialog', 'update-toast', 'update-toast-text', 'update-toast-action', 'update-toast-close',
    'upd-app-version', 'upd-content-version', 'upd-content-msg', 'upd-apk-msg', 'upd-apk-notes',
    'upd-progress-wrap', 'upd-progress-bar', 'upd-progress-text',
    'upd-sync-content', 'upd-reload-content', 'upd-reset-content',
    'upd-check-apk', 'upd-download-apk', 'upd-install-apk', 'upd-browser-apk',
    'sheet-update-meta', 'checklist-app-version', 'checklist-open-update'
  ];
  const elements = new Map(ids.map(id => [id, makeElement(id)]));
  const androidOnly = [makeElement('android-card'), makeElement('android-sheet-btn')];
  androidOnly.forEach(el => { el.hidden = true; });
  elements.get('update-toast').hidden = true;

  const store = new Map();
  const timers = [];
  let reloaded = false;
  const pluginListeners = new Map();

  const appUpdater = plugin ? {
    ...plugin,
    addListener(event, fn) { pluginListeners.set(event, fn); }
  } : null;

  const window = {
    Capacitor: {
      isNativePlatform: () => native,
      getPlatform: () => platform,
      Plugins: appUpdater ? { AppUpdater: appUpdater } : {}
    }
  };
  const context = vm.createContext({
    window,
    console,
    Date,
    Number,
    navigator: { onLine: online },
    location: { reload: () => { reloaded = true; } },
    localStorage: {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v))
    },
    document: {
      readyState: 'complete',
      hidden: false,
      getElementById: id => elements.get(id) || null,
      querySelectorAll: sel => (sel === '[data-android-only]' ? androidOnly : []),
      addEventListener() {}
    },
    setTimeout: fn => { timers.push(fn); return timers.length; }
  });

  const src = fs.readFileSync('assets/js/app-updater.js', 'utf8');
  vm.runInContext(src, context);
  return {
    window, elements, androidOnly, timers, store,
    wasReloaded: () => reloaded,
    emitProgress: payload => pluginListeners.get('apkDownloadProgress')?.(payload)
  };
}

test('content manifest script indexes trip data, route stops, and offline maps', async () => {
  const { buildContentManifest, CONTENT_SCHEMA_VERSION } = await import('./generate-content-manifest.mjs');
  const rootDir = path.resolve(__dirname, '..');
  const manifest = buildContentManifest(rootDir);
  assert.equal(manifest.schemaVersion, CONTENT_SCHEMA_VERSION);
  assert.match(manifest.version, /^[0-9a-f]{12}$/);
  assert.ok(manifest.files['assets/js/trip-data.js']);
  assert.ok(manifest.files['assets/js/route-stops.js']);
  assert.ok(manifest.files['assets/images/daily-maps/day-24.png']);
  assert.ok(manifest.files['assets/images/scenic-maps/nanshan.jpg']);
  assert.match(manifest.files['assets/js/trip-data.js'].sha256, /^[0-9a-f]{64}$/);
  assert.equal(manifest.files['assets/js/app.js'], undefined);
});

test('non-Android web sessions keep Android updater UI hidden', () => {
  const env = setupUpdater({ native: false, platform: 'web' });
  assert.equal(env.window.openUpdateDialog, undefined);
  assert.ok(env.androidOnly.every(el => el.hidden === true));
});

test('startup silent content sync shows reload toast when updated', async () => {
  const env = setupUpdater({
    plugin: {
      getAppState: async () => ({
        versionName: '1.0.15', versionCode: 15,
        contentVersion: 'abcdef123456', contentSource: 'overlay', contentGeneratedAt: ''
      }),
      syncContent: async () => ({ updated: true, version: 'abcdef123456', changedCount: 2, source: 'overlay' }),
      checkApkUpdate: async () => ({ currentVersion: '1.0.15', latestVersion: '1.0.15', hasUpdate: false })
    }
  });
  assert.ok(env.androidOnly.every(el => el.hidden === false));
  assert.equal(env.timers.length, 1);
  env.timers[0]();
  await new Promise(r => setImmediate(r));
  await new Promise(r => setImmediate(r));
  assert.equal(env.elements.get('update-toast').hidden, false);
  assert.match(env.elements.get('update-toast-text').textContent, /行程数据已自动更新/);
  env.elements.get('update-toast-action').click();
  assert.equal(env.wasReloaded(), true);
});

test('APK update download reports progress and handles install permission flow', async () => {
  const calls = [];
  const env = setupUpdater({
    plugin: {
      getAppState: async () => ({
        versionName: '1.0.15', versionCode: 15,
        contentVersion: '111111111111', contentSource: 'bundled', contentGeneratedAt: '', hasDownloadedApk: false
      }),
      syncContent: async () => ({ updated: false, version: '111111111111', changedCount: 0 }),
      checkApkUpdate: async () => ({
        currentVersion: '1.0.15', latestVersion: '1.0.16', hasUpdate: true,
        downloadUrl: 'https://github.com/huangyingting/hainan/releases/download/v1.0.16/hainan-trip-v1.0.16.apk',
        releaseUrl: 'https://github.com/huangyingting/hainan/releases/tag/v1.0.16',
        notes: '更新内容', apkSize: 8 * 1024 * 1024, apkSha256: ''
      }),
      downloadAndInstallApk: async args => {
        calls.push(['download', args]);
        return { status: 'needs_permission' };
      },
      installDownloadedApk: async () => {
        calls.push(['install']);
        return { status: 'installing' };
      },
      openReleasePage: async args => calls.push(['browser', args])
    }
  });

  await env.window.openUpdateDialog();
  await new Promise(r => setImmediate(r));
  assert.equal(env.elements.get('update-dialog').open, true);
  assert.equal(env.elements.get('upd-download-apk').hidden, false);

  env.emitProgress({ percent: 45, downloadedBytes: 3.6 * 1024 * 1024, totalBytes: 8 * 1024 * 1024 });
  assert.equal(env.elements.get('upd-progress-bar').value, 45);
  assert.match(env.elements.get('upd-progress-text').textContent, /45%/);

  env.elements.get('upd-download-apk').click();
  await new Promise(r => setImmediate(r));
  assert.equal(calls[0][0], 'download');
  assert.equal(env.elements.get('upd-install-apk').hidden, false);
  assert.match(env.elements.get('upd-progress-text').textContent, /允许安装未知应用/);

  env.elements.get('upd-install-apk').click();
  await new Promise(r => setImmediate(r));
  assert.equal(calls[1][0], 'install');

  env.elements.get('upd-browser-apk').click();
  await new Promise(r => setImmediate(r));
  assert.equal(calls[2][0], 'browser');
});
