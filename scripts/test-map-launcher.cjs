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
    location: { href: '', origin: 'https://localhost' },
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
        target: {
          closest: sel => (sel === 'a[data-app-scheme]'
            ? { dataset: { appScheme: appUrl, webFallback: webUrl } }
            : null)
        },
        preventDefault() { prevented = true; }
      });
      return prevented;
    },
    clickExternal(href, { download = false } = {}) {
      let prevented = false;
      const el = {
        href: href.startsWith('http') || href.startsWith('tel:') ? href : `https://localhost/${href.replace(/^\//, '')}`,
        getAttribute: attr => (attr === 'href' ? href : null),
        hasAttribute: attr => (attr === 'download' ? download : false)
      };
      click({
        target: {
          closest: sel => (sel === 'a[href]' ? el : null)
        },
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

test('Android external links (e.g. Ctrip) route through native openExternal', () => {
  const calls = [];
  const app = setup({
    launcher: {
      open: () => Promise.resolve(),
      openExternal: args => { calls.push(args); return Promise.resolve({ openedWith: 'app_scheme' }); }
    }
  });
  const ctrip = 'https://hotels.ctrip.com/hotels/detail/?hotelId=115832136&checkIn=2027-01-02&checkOut=2027-01-03';
  assert.equal(app.clickExternal(ctrip), true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, ctrip);
});

test('Android openExternal failure reports an alert', async () => {
  const app = setup({
    launcher: {
      openExternal: () => Promise.reject(new Error('no handler'))
    }
  });
  assert.equal(app.clickExternal('https://hotels.ctrip.com/hotels/129922652.html'), true);
  await new Promise(resolve => setImmediate(resolve));
  assert.match(app.alerts[0], /无法打开该链接/);
});

test('local assets, tel links, download links, and mobile web are not intercepted by openExternal', () => {
  const calls = [];
  const launcher = { openExternal: args => { calls.push(args); return Promise.resolve(); } };
  const app = setup({ launcher });
  assert.equal(app.clickExternal('assets/images/daily-maps/day-20.png'), false);
  assert.equal(app.clickExternal('tel:120'), false);
  assert.equal(app.clickExternal('https://hotels.ctrip.com/hotels/129922652.html', { download: true }), false);
  assert.equal(calls.length, 0);

  const webApp = setup({ native: false, launcher });
  assert.equal(webApp.clickExternal('https://hotels.ctrip.com/hotels/129922652.html'), false);
  assert.equal(calls.length, 0);
});
