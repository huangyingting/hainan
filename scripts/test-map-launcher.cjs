const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync('assets/js/app.js', 'utf8').split('const elderBtn =')[0];

function setup({ native = true, launcher, userAgent = 'Android' } = {}) {
  let click;
  const alerts = [];
  const timers = [];
  const window = {
    Capacitor: {
      isNativePlatform: () => native,
      getPlatform: () => 'android',
      Plugins: launcher ? { MapLauncher: launcher } : {}
    },
    location: { href: '' },
    addEventListener() {},
    removeEventListener() {}
  };
  const context = vm.createContext({
    window, URL, console,
    localStorage: { getItem: () => null },
    navigator: { userAgent },
    document: {
      addEventListener(type, handler) { if (type === 'click') click = handler; },
      removeEventListener() {}
    },
    alert: message => alerts.push(message),
    setTimeout: fn => { timers.push(fn); return timers.length; },
    clearTimeout() {}
  });
  vm.runInContext(source, context);
  return {
    context, window, alerts, timers,
    click(appUrl, webUrl) {
      let prevented = false;
      click({
        target: { closest: () => ({ dataset: { appScheme: appUrl, webFallback: webUrl } }) },
        preventDefault() { prevented = true; }
      });
      return prevented;
    }
  };
}

for (const provider of ['baidu', 'amap']) {
  for (const target of [
    { type: 'nav', lat: 23.193625, lng: 113.244075, name: '广州白云站', city: '广州' },
    { type: 'search', keyword: '停车场', city: '广州', lat: null, lng: null }
  ]) {
    test(`Android ${provider} ${target.type} uses native launcher without a timer`, async () => {
      const calls = [];
      const app = setup({ launcher: { open: args => { calls.push(args); return Promise.resolve(); } } });
      app.context.target = target;
      const links = vm.runInContext(`buildMapLink('${provider}', target)`, app.context);
      assert.equal(app.click(links.appUrl, links.webUrl), true);
      assert.equal(calls.length, 1);
      assert.equal(calls[0].appUrl, links.appUrl);
      assert.equal(calls[0].webUrl, links.webUrl);
      assert.match(links.appUrl, provider === 'baidu' ? /^baidumap:/ : /^(amapuri|androidamap):/);
      assert.equal(app.timers.length, 0);
      assert.equal(app.window.location.href, '');
    });
  }
}

test('native launcher failure is reported rather than silently falling back', async () => {
  const app = setup({ launcher: { open: () => Promise.reject(new Error('unavailable')) } });
  app.click('baidumap://map/direction', 'https://api.map.baidu.com/direction');
  await new Promise(resolve => setImmediate(resolve));
  assert.match(app.alerts[0], /无法打开地图/);
  assert.equal(app.timers.length, 0);
});

test('missing native launcher prompts for an app update', () => {
  const app = setup();
  app.click('baidumap://map/direction', 'https://api.map.baidu.com/direction');
  assert.match(app.alerts[0], /更新/);
});

test('mobile browser retains the existing timed web fallback', () => {
  const app = setup({ native: false });
  app.click('baidumap://map/direction', 'https://api.map.baidu.com/direction');
  assert.equal(app.window.location.href, 'baidumap://map/direction');
  assert.equal(app.timers.length, 1);
  app.timers[0]();
  assert.equal(app.window.location.href, 'https://api.map.baidu.com/direction');
});
