const ICO_MAP = `<svg class="ico-svg" viewBox="0 0 24 24"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`;
const ICO_LIST = `<svg class="ico-svg" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`;
const ICO_NAV = `<svg class="ico-svg" viewBox="0 0 24 24"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`;
const ICO_PHONE = `<svg class="ico-svg" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const ICO_ZOOM = `<svg class="ico-svg" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`;

const NAV_STORAGE_KEY = 'hainan_nav_provider';
let navProvider = localStorage.getItem(NAV_STORAGE_KEY) === 'amap' ? 'amap' : 'baidu';
const UA = navigator.userAgent || '';
const IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const IS_MOBILE = /Android|iPhone|iPad|iPod|HarmonyOS/i.test(UA) || IS_IOS;
const IS_WECHAT = /MicroMessenger/i.test(UA);
const IS_NATIVE_APP = !!window.Capacitor?.isNativePlatform?.();

function escAttr(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function parseNavTarget(rawUrl, fallback = {}) {
  const fb = {
    lat: fallback.lat ?? null,
    lng: fallback.lng ?? null,
    name: fallback.name || '',
    city: fallback.city || '海南'
  };
  if (rawUrl) {
    try {
      const u = new URL(rawUrl);
      if (u.hostname === 'uri.amap.com' && u.pathname === '/navigation') {
        const to = u.searchParams.get('to') || '';
        const parts = to.split(',');
        const lng = parseFloat(parts[0]), lat = parseFloat(parts[1]);
        const name = parts.slice(2).join(',') || fb.name;
        if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
          return { type: 'nav', lat, lng, name, city: fb.city };
        }
      }
      if (u.hostname === 'uri.amap.com' && u.pathname === '/search') {
        const keyword = u.searchParams.get('keyword') || fb.name;
        const city = u.searchParams.get('city') || fb.city;
        const center = u.searchParams.get('center') || '';
        const cp = center.split(',');
        const cLng = parseFloat(cp[0]), cLat = parseFloat(cp[1]);
        return {
          type: 'search',
          keyword,
          city,
          lat: !Number.isNaN(cLat) ? cLat : null,
          lng: !Number.isNaN(cLng) ? cLng : null
        };
      }
    } catch {}
  }
  if (fb.lat != null && fb.lng != null) {
    return { type: 'nav', lat: fb.lat, lng: fb.lng, name: fb.name || '目的地', city: fb.city };
  }
  return { type: 'search', keyword: fb.name || '停车场', city: fb.city, lat: null, lng: null };
}

function buildMapLink(provider, target) {
  const city = target.city || '海南';
  const hasCoords = target.lat != null && target.lng != null;
  if (provider === 'baidu') {
    const srcApp = `${IS_IOS ? 'ios' : 'andr'}.hainan.trip`;
    if (target.type === 'nav' && hasCoords) {
      const name = target.name || '目的地';
      const dest = `latlng:${target.lat},${target.lng}|name:${encodeURIComponent(name)}`;
      return {
        appUrl: `baidumap://map/direction?destination=${dest}&coord_type=gcj02&mode=driving&src=${srcApp}`,
        webUrl: `https://api.map.baidu.com/direction?origin=${encodeURIComponent('我的位置')}&destination=${dest}&mode=driving&region=${encodeURIComponent(city)}&coord_type=gcj02&output=html&src=webapp.hainan.trip`
      };
    }
    const kw = target.keyword || target.name || '停车场';
    const locPart = hasCoords
      ? `&location=${target.lat},${target.lng}&radius=5000`
      : `&region=${encodeURIComponent(city)}`;
    return {
      appUrl: `baidumap://map/place/search?query=${encodeURIComponent(kw)}${locPart}&coord_type=gcj02&src=${srcApp}`,
      webUrl: `https://api.map.baidu.com/place/search?query=${encodeURIComponent(kw)}${locPart}&coord_type=gcj02&output=html&src=webapp.hainan.trip`
    };
  }

  // 高德地图 (Amap, GCJ-02: dev=0 / coordinate=gaode)
  if (target.type === 'nav' && hasCoords) {
    const name = target.name || '目的地';
    const appBase = IS_IOS ? 'iosamap://path?' : 'amapuri://route/plan/?';
    return {
      appUrl: `${appBase}sourceApplication=hainan_trip&dlat=${target.lat}&dlon=${target.lng}&dname=${encodeURIComponent(name)}&dev=0&t=0`,
      webUrl: `https://uri.amap.com/navigation?to=${target.lng},${target.lat},${encodeURIComponent(name)}&mode=car&coordinate=gaode&callnative=1`
    };
  }
  const kw = target.keyword || target.name || '停车场';
  const appUrl = IS_IOS
    ? `iosamap://poi?sourceApplication=hainan_trip&name=${encodeURIComponent(kw)}${hasCoords ? `&lat1=${target.lat}&lon1=${target.lng}` : ''}&dev=0`
    : `androidamap://poi?sourceApplication=hainan_trip&keywords=${encodeURIComponent(kw)}&dev=0`;
  const webUrl = `https://uri.amap.com/search?keyword=${encodeURIComponent(kw)}${hasCoords ? `&center=${target.lng},${target.lat}` : ''}${city ? `&city=${encodeURIComponent(city)}` : ''}&view=map&coordinate=gaode&callnative=1`;
  return { appUrl, webUrl };
}

function mapLinkHtml(provider, target, labelHtml, cls, stopProp = false) {
  const { appUrl, webUrl } = buildMapLink(provider, target);
  const stop = stopProp ? ' onclick="event.stopPropagation()"' : '';
  return `<a class="${cls}" href="${escAttr(webUrl)}" data-app-scheme="${escAttr(appUrl)}" data-web-fallback="${escAttr(webUrl)}" data-nav-provider="${provider}" target="_blank" rel="noopener"${stop}>${labelHtml}</a>`;
}

function mapPairHtml(target, opts = {}) {
  const baiduLabel = opts.baiduLabel || '百度导航';
  const amapLabel = opts.amapLabel || '高德导航';
  const primaryCls = opts.primaryCls || 'chip-link primary';
  const secondaryCls = opts.secondaryCls || 'chip-link';
  const icon = opts.icon ? ICO_NAV : '';
  const stopProp = !!opts.stopProp;
  return mapLinkHtml('baidu', target, `${icon}<span>${baiduLabel}</span>`, primaryCls, stopProp)
    + mapLinkHtml('amap', target, `${icon}<span>${amapLabel}</span>`, secondaryCls, stopProp);
}

// 手机端优先拉起百度地图 / 高德地图 App；未安装或超时自动回落到网页版
document.addEventListener('click', e => {
  const link = e.target.closest('a[data-app-scheme]');
  if (link) {
    if (!IS_MOBILE || IS_WECHAT) return;
    e.preventDefault();
    const appUrl = link.dataset.appScheme;
    const webUrl = link.dataset.webFallback || link.href;
    if (IS_NATIVE_APP && window.Capacitor.getPlatform() === 'android') {
      const launcher = window.Capacitor.Plugins?.MapLauncher;
      if (!launcher) {
        console.error('地图启动插件不可用');
        alert('无法打开地图，请更新至最新版本的 App。');
        return;
      }
      launcher.open({ appUrl, webUrl }).catch(error => {
        console.error('无法打开地图', error);
        alert('无法打开地图，请检查地图 App 或浏览器是否可用。');
      });
      return;
    }
    let handled = false;
    const cleanup = () => {
      handled = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', cleanup);
      window.removeEventListener('blur', cleanup);
    };
    const onHide = () => { if (document.hidden || document.visibilityState === 'hidden') cleanup(); };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', cleanup);
    window.addEventListener('blur', cleanup);
    const timer = setTimeout(() => {
      if (!handled) {
        cleanup();
        window.location.href = webUrl;
      }
    }, 1400);
    window.location.href = appUrl;
    return;
  }

  // 安卓 App 内点击携程等外部链接时，优先通过原生插件唤起已安装的对应 App，未安装再回落浏览器
  if (!IS_NATIVE_APP || window.Capacitor.getPlatform?.() !== 'android') return;
  const extLink = e.target.closest('a[href]');
  if (!extLink || extLink.hasAttribute('download')) return;
  const rawHref = extLink.getAttribute('href') || '';
  if (!/^https?:\/\//i.test(rawHref)) return;
  let parsed;
  try {
    parsed = new URL(extLink.href);
  } catch {
    return;
  }
  if (parsed.origin === window.location?.origin) return;
  const launcher = window.Capacitor.Plugins?.MapLauncher;
  if (typeof launcher?.openExternal !== 'function') return;
  e.preventDefault();
  launcher.openExternal({ url: parsed.href }).catch(error => {
    console.error('无法打开外部链接', error);
    alert('无法打开该链接，请检查相关 App 或浏览器是否可用。');
  });
}, true);

const elderBtn = document.getElementById('elder-btn');
function setElder(on) {
  document.body.classList.toggle('elder-mode', on);
  localStorage.setItem('hainan_elder_mode', on ? '1' : '0');
  elderBtn.textContent = on ? 'Aa 标准' : 'Aa 大字';
  const sl = document.getElementById('sheet-elder-label');
  if (sl) sl.innerHTML = (on ? '切换回标准字号' : '切换大字') + '<small>字号放大，方便长辈看</small>';
}
setElder(localStorage.getItem('hainan_elder_mode') === '1');
elderBtn.addEventListener('click', () => setElder(!document.body.classList.contains('elder-mode')));

let mapShown = false;
function switchTab(tabName) {
  document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.querySelectorAll('.bnav-btn').forEach(b => b.classList.toggle('active',
    b.dataset.tab ? b.dataset.tab === tabName : (b.dataset.tabs || '').split(' ').includes(tabName)));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabName));
  if (tabName === 'map' && window._leafletMap) {
    setTimeout(() => {
      window._leafletMap.invalidateSize();
      if (!mapShown) renderMap();
    }, 120);
  }
}
const moreSheet = document.getElementById('more-sheet');
document.querySelectorAll('.nav-tab, .bnav-btn').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.more) moreSheet.classList.add('open');
  else switchTab(btn.dataset.tab);
}));
moreSheet.addEventListener('click', e => {
  const item = e.target.closest('.sheet-item');
  if (item) {
    if (item.dataset.go === 'elder') setElder(!document.body.classList.contains('elder-mode'));
    else if (item.dataset.go === 'update') window.openUpdateDialog?.();
    else switchTab(item.dataset.go);
  }
  if (item || e.target === moreSheet) moreSheet.classList.remove('open');
});

const panelMap = document.getElementById('panel-map');
const mobileToggle = document.getElementById('mobile-map-toggle');
function setMobileListVisible(show) {
  panelMap.classList.toggle('show-list', show);
  mobileToggle.innerHTML = show ? (ICO_MAP + '<span>返回地图全屏</span>') : (ICO_LIST + '<span>查看地点列表</span>');
  if (!show && window._leafletMap) setTimeout(() => window._leafletMap.invalidateSize(), 100);
}
mobileToggle.addEventListener('click', () => setMobileListVisible(!panelMap.classList.contains('show-list')));

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.innerWidth > 900 && panelMap.classList.contains('show-list')) {
      setMobileListVisible(false);
    }
    if (panelMap.classList.contains('active') && window._leafletMap) {
      window._leafletMap.invalidateSize();
    }
  }, 150);
});

function jumpToMapDay(dayNum, focusPoint) {
  switchTab('map');
  setMobileListVisible(false);
  currentType = 'ALL';
  currentDay = String(dayNum);
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.type === 'ALL'));
  document.getElementById('day-select').value = String(dayNum);
  map.invalidateSize({ pan: false });
  renderMap(focusPoint);
}

function zoomToScenic(lat, lng) {
  switchTab('map');
  setMobileListVisible(false);
  setTimeout(() => {
    window._leafletMap.invalidateSize();
    window._leafletMap.flyTo([lat, lng], 16, { duration: 0.7 });
  }, 150);
}

const COLORS = {
  "景点": "#1b2226", "200-300档酒店": "#4b6b68", "300-500档酒店": "#1c5550",
  "美食小吃": "#8c5a2b", "超市补给": "#2f6134", "雨天室内": "#3d4f5f",
  "备选": "#7c6a53", "机场": "#1c5550", "取车点": "#1c5550", "还车点": "#1c5550"
};
function gaodeLayer(satellite = false) {
  const source = satellite ? 'webst' : 'webrd';
  const style = satellite ? 'style=6' : 'lang=zh_cn&size=1&scale=1&style=8';
  return L.tileLayer(`https://${source}0{s}.is.autonavi.com/appmaptile?${style}&x={x}&y={y}&z={z}`, {
    subdomains: ['1', '2', '3', '4'], maxZoom: 18, attribution: '高德地图'
  });
}
const gaodeRoad = gaodeLayer();
const gaodeSat = gaodeLayer(true);
function addMapZoom(view) {
  L.control.zoom({
    position: 'bottomleft', zoomInTitle: '放大地图', zoomOutTitle: '缩小地图'
  }).addTo(view);
}
const map = L.map('map', { center: [19.12, 110.05], zoom: 8, layers: [gaodeRoad], zoomControl: false });
window._leafletMap = map;
addMapZoom(map);
const satelliteToggle = L.control({ position: 'topright' });
satelliteToggle.onAdd = () => {
  const button = L.DomUtil.create('button', 'satellite-toggle');
  button.innerHTML = `<svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5"/></svg>卫星图`;
  button.setAttribute('aria-pressed', 'false');
  L.DomEvent.disableClickPropagation(button);
  button.addEventListener('click', () => {
    const enable = !map.hasLayer(gaodeSat);
    map.removeLayer(enable ? gaodeRoad : gaodeSat);
    map.addLayer(enable ? gaodeSat : gaodeRoad);
    button.setAttribute('aria-pressed', String(enable));
  });
  return button;
};
satelliteToggle.addTo(map);

const legend = L.control({ position: 'bottomright' });
legend.onAdd = function() {
  const div = L.DomUtil.create('div', 'legend');
  div.innerHTML = `
    <div><span class="legend-dot" style="background:#1b2226"></span>核心景点（数字=天数）</div>
    <div><span class="legend-dot" style="background:#4b6b68"></span>200-300档酒店（宿）</div>
    <div><span class="legend-dot" style="background:#1c5550"></span>300-500档酒店（优）</div>
    <div><span class="legend-dot" style="background:#8c5a2b"></span>当地小吃（食）</div>
    <div><span class="legend-dot" style="background:#2f6134"></span>大型超市（补）</div>
    <div><span class="legend-dot" style="background:#3d4f5f"></span>雨天室内（雨）</div>
    <div><span class="legend-dot" style="background:#7c6a53"></span>备选 / 上岛</div>
    <div><span class="legend-dot" style="background:#1c5550"></span>神州取车（取）/ 还车（还）</div>
  `;
  return div;
};
legend.addTo(map);

const daySelect = document.getElementById('day-select');
for (const { day: d } of DAILY_GUIDES) {
  const opt = document.createElement('option');
  opt.value = String(d);
  opt.textContent = `Day ${d} (${DAY_META[d].date}) · ${DAY_META[d].title}`;
  daySelect.appendChild(opt);
}

let currentType = 'ALL';
let currentDay = 'ALL';
const markerLayer = L.layerGroup().addTo(map);
const routeLayer = L.layerGroup().addTo(map);

function parkingForPoint(id) {
  return PARKING_TABLE.filter(pk => pk.point_ids.includes(id));
}

function parkingDetails(records) {
  return records.map(pk => {
    const target = parseNavTarget(pk.amap_nav_url, { lat: pk.lat, lng: pk.lng, name: pk.park, city: pk.city });
    const navHtml = mapPairHtml(target, {
      baiduLabel: pk.lat ? '百度导航停车' : '百度选点停车',
      amapLabel: pk.lat ? '高德停车' : '高德选点',
      stopProp: true
    });
    return `
    <div class="parking-info">
      <strong>停车场：${pk.park}</strong>
      <div>地址：${pk.addr}</div>
      <div>${pk.fee}</div>
      <div><strong>核实状态：</strong>${pk.status}</div>
      <div>${pk.tip}</div>
      <div class="item-links">${navHtml}</div>
      <div class="parking-source">查询于${pk.checked} · ${pk.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${s.label}</a>`).join(' / ')}</div>
    </div>`;
  }).join('');
}

function pointDetails(p) {
  const rental = p.tel ? `
    <div class="item-links">
      <a class="chip-link" href="tel:${p.tel}" onclick="event.stopPropagation()">门店 ${p.tel}</a>
      <a class="chip-link" href="tel:4006166666" onclick="event.stopPropagation()">神州客服</a>
      <a class="chip-link" href="${p.source_url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${p.source_label}</a>
    </div>` : '';
  return rental + parkingDetails(parkingForPoint(p.id));
}

document.querySelector('.filter-btn[data-type="ALL"]').textContent = `全部 (${POINTS.length})`;

function makeIcon(p, day = p.day) {
  const bg = COLORS[p.type] || '#3d4f5f';
  let label = day, special = false;
  if (p.type === '200-300档酒店') { label = '宿'; special = true; }
  else if (p.type === '300-500档酒店') { label = '优'; special = true; }
  else if (p.type === '美食小吃') { label = '食'; special = true; }
  else if (p.type === '超市补给') { label = '补'; special = true; }
  else if (p.type === '雨天室内') { label = '雨'; special = true; }
  else if (p.type === '取车点') { label = '取'; special = true; }
  else if (p.type === '还车点') { label = '还'; special = true; }
  return L.divIcon({
    className: '',
    html: `<div class="custom-pin ${special ? 'special-pin' : ''}" style="background:${bg}">${label}</div>`,
    iconSize: special ? [29, 29] : [28, 28],
    iconAnchor: special ? [14, 14] : [14, 14],
    popupAnchor: [0, -15]
  });
}

function renderMap(focusPoint) {
  if (panelMap.classList.contains('active')) mapShown = true;
  markerLayer.clearLayers();
  routeLayer.clearLayers();
  const listEl = document.getElementById('list');
  listEl.innerHTML = '';

  const guide = currentDay === 'ALL' ? null : DAILY_GUIDES[Number(currentDay) - 1];
  const sharedStops = guide && new Set([...guide.spots, ...guide.foods, ...guide.supplies, ...guide.rainSpots].map(p => p.id));
  const filtered = POINTS.filter(p => (currentType === 'ALL' || p.type === currentType) &&
    (!guide || p.day === guide.day || sharedStops.has(p.id) || p.id === focusPoint?.id ||
      (!isNoHotelDay(guide) && p.type.endsWith('档酒店') && p.day === guide.hotelDay)));
  const routePts = (guide ? guide.spots : POINTS).filter(p =>
    ['机场', '取车点', '还车点', '景点'].includes(p.type) && !(guide?.day === 15 && p.id === 105));
  if (routePts.length >= 2 && (currentType === 'ALL' || currentType === '景点')) {
    L.polyline(routePts.map(p => [p.lat, p.lng]), { color: '#1c5550', weight: 3, opacity: 0.55, dashArray: '6, 6' }).addTo(routeLayer);
  }

  let lastDay = null;
  let focusMarker;
  const bounds = [];

  filtered.forEach(p => {
    const zOff = p.type === '300-500档酒店' ? 450 : (p.type === '200-300档酒店' ? 400 : (p.type === '美食小吃' ? 300 : 150));
    const displayedDay = guide ? guide.day : p.day;
    const m = L.marker([p.lat, p.lng], { icon: makeIcon(p, displayedDay), title: p.name, zIndexOffset: zOff }).addTo(markerLayer);
    if (p.id === focusPoint?.id) focusMarker = m;
    const extraMeta = p.price ? `<div><strong>历史参考价：</strong>${p.price} · ${p.rating}，新日期请重新查询</div>` : '';
    const navTarget = parseNavTarget(p.amap_nav_url, { lat: p.lat, lng: p.lng, name: p.name });
    const ctripBtn = p.ctrip_url ? `<a class="popup-btn primary" href="${p.ctrip_url}" target="_blank" rel="noopener">携程预订</a>` : '';
    const popupNav = mapPairHtml(navTarget, {
      baiduLabel: '百度导航',
      amapLabel: '高德导航',
      primaryCls: 'popup-btn primary',
      secondaryCls: 'popup-btn outline'
    });
    m.bindPopup(`
      <div class="popup-title">Day ${displayedDay} · ${p.name}</div>
      <div class="popup-meta">
        ${extraMeta}
        <div><strong>地址：</strong>${p.addr}</div>
        <div style="margin-top:4px;">${p.note}</div>
        ${pointDetails(p)}
      </div>
      <div class="popup-actions">
        ${ctripBtn}
        ${popupNav}
      </div>
    `, { maxWidth: 360, maxHeight: Math.min(360, Math.max(100, (map.getSize().y || window.innerHeight) - 180)), autoPanPaddingBottomRight: [12, 76] });
    bounds.push([p.lat, p.lng]);

    if (displayedDay !== lastDay) {
      const dm = DAY_META[displayedDay];
      const dh = document.createElement('div');
      dh.className = 'day-header';
      dh.innerHTML = `
        <div class="day-header-top"><span>Day ${displayedDay} · ${dm.date}</span><span>${dm.title}</span></div>
        <div class="day-sub">车程：${dm.drive} ｜ ${dm.sun}<br>${dm.meals}</div>
      `;
      listEl.appendChild(dh);
      lastDay = displayedDay;
    }

    const item = document.createElement('div');
    item.className = 'item';
    const priceTag = p.price ? `<span class="price-tag">历史参考 ${p.price} · ${p.rating}</span>` : '';
    const ctripLink = p.ctrip_url ? `<a class="chip-link primary" href="${p.ctrip_url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">携程详情</a>` : '';
    item.innerHTML = `
      <div class="item-top">
        <span class="badge badge-${p.type}">${p.type}</span>
        ${priceTag}
        <span class="item-title">${p.name}</span>
      </div>
      <div class="item-note">地址：${p.addr}<br>${p.note}</div>
      ${pointDetails(p)}
      <div class="item-links">
        ${ctripLink}
        ${mapPairHtml(navTarget, { baiduLabel: '百度导航', amapLabel: '高德导航', stopProp: true })}
      </div>
    `;
    item.addEventListener('click', () => {
      setMobileListVisible(false);
      map.flyTo([p.lat, p.lng], 15, { duration: 0.6 });
      setTimeout(() => m.openPopup(), 250);
    });
    listEl.appendChild(item);
  });

  if (focusMarker) {
    map.setView(focusMarker.getLatLng(), 16, { animate: false });
    focusMarker.setZIndexOffset(1000).openPopup();
  } else if (bounds.length > 1) map.fitBounds(bounds, { padding: [36, 36] });
  else if (bounds.length === 1) map.setView(bounds[0], 14);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentType = btn.dataset.type;
    renderMap();
  });
});
daySelect.addEventListener('change', () => { currentDay = daySelect.value; renderMap(); });
renderMap();

function dailyMapImage(day) {
  return `assets/images/daily-maps/day-${String(day).padStart(2, '0')}.png`;
}

function isNoHotelDay(g) {
  return g.stay === '返程' || g.stay.startsWith('火车');
}

const routeActions = {
  fit: ['全程', 'M3 7V4h4m10 0h4v3M3 17v3h4m10 0h4v-3M6 14l4-5 4 5 4-5'],
  locate: ['我的位置', 'M12 2v3m0 14v3M2 12h3m14 0h3M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z'],
  parking: ['停车', 'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM10 17V7h3a3 3 0 0 1 0 6h-3'],
  expand: ['全屏', 'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6']
};

function dailyMapFigure(g) {
  const image = dailyMapImage(g.day);
  const label = g.day === 10 ? '机动日住宿片区图' : '当日路线图';
  const note = g.day === 10 ? '仅示石梅湾住宿片区，不是酒店定位。今天不设固定路线。'
    : g.day === 14 ? '上午在 A 火山口和 B 市区文化线之间择一；傍晚回骑楼片区。'
    : g.day === 15 ? '示意图只表示地点顺序；「火」是同日火车组的还车行程，不是备选。请使用当天导航。'
    : [16, 17, 18, 19, 21, 22, 23].includes(g.day) ? '示意图只表示地点顺序与备选项，不代表方位、距离或道路；请使用当天导航。'
    : g.day === 20 ? '左列为澳门半岛上午线与备选口岸（含大桥口岸报团方案B），右列为路氹下午线；带12岁娃勿穿娱乐场，17:00–21:00勿在永利皇宫坐回关闸车。'
    : '数字表示游览顺序，字母是备选，住宿仅标片区。线路按路网估算，开车请用当天的停车场导航。';
  const stops = routeStops(g.day);
  return `<figure class="daily-map" data-route="${g.day}">
    <div class="route-live">
      <div class="route-canvas" aria-label="第 ${g.day} 天高德互动地图"></div>
      <div class="route-toolbar">
        ${Object.entries(routeActions).filter(([action]) => action !== 'parking' || g.parking.some(pk => pk.lat && pk.lng))
          .map(([action, [text, path]]) => `<button data-action="${action}"${action === 'parking' ? ' aria-pressed="false"' : ''}>
            <svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><span>${text}</span>
          </button>`).join('')}
      </div>
      <div class="route-status" role="status"></div>
    </div>
    <div class="route-image" hidden>
      <a href="${image}" target="_blank" rel="noopener" tabindex="-1">
        <img src="${image}" width="1200" height="993" loading="lazy" decoding="async" alt="第 ${g.day} 天${label}：${g.route}">
      </a>
      ${stops.map(({name, x, y, width, dotX, dotY}, i) => `
        <button class="route-hit" data-stop="${i}" aria-label="${name}" aria-haspopup="dialog"
          style="left:${x/6}%;top:${(y-16)/4.96}%;width:${width/6}%;height:${32/4.96}%;--dot-x:${100*(dotX-x)/width}%;--dot-y:${100*(dotY-y+16)/32}%"></button>`).join('')}
    </div>
    <div class="route-links">
      <button class="text-btn" data-action="mode">切换离线图</button>
      <a href="${image}" target="_blank" rel="noopener">放大原图 ↗</a>
    </div>
    <div class="route-choices" aria-label="路线地点">
      ${stops.map(({name, label}, i) => `<button data-stop="${i}" aria-haspopup="dialog"><b>${label}</b>${name}</button>`).join('')}
    </div>
    <p class="route-hint" role="status"></p>
    <figcaption>${note}</figcaption>
  </figure>`;
}

const BOOKED_KEY = 'hainan_booked_hotel_v1';
const booked = JSON.parse(localStorage.getItem(BOOKED_KEY) || '{}');
const bookedHotel = hd => POINTS.find(p => p.id === booked[hd]) || null;

const BOOKING_KEY = 'hainan_trip_bookings_v1';
const savedBookings = JSON.parse(localStorage.getItem(BOOKING_KEY) || '{}');

function renderDayFocusHtml(g) {
  const items = BOOKING_CHECKLIST.filter(b => b.day === g.day);
  const bookingRow = items.length ? `
    <div class="focus-bookings">
      ${items.map(b => {
        const done = !!savedBookings[b.id];
        return `<button type="button" class="booking-pill${done ? ' done' : ''}" data-booking-toggle="${b.id}" title="${escAttr(b.channel + '：' + b.tip)}">${done ? '✓ 已约' : `预约提醒（${b.priority}）`} · ${b.name}</button>`;
      }).join('')}
    </div>` : '';
  return `
    <div class="focus-box">
      <div class="focus-row"><span class="focus-badge">今日重点</span><span class="focus-main">${g.focus}</span></div>
      ${g.skip ? `<div class="focus-row"><span class="focus-badge skip">可跳过</span><span class="focus-skip">${g.skip}</span></div>` : ''}
      ${bookingRow}
    </div>`;
}

const STAY_LABELS = {
  1: "1/2—1/3（1晚）· 崖州 / 南山", 2: "1/3—1/5（2晚）· 三亚湾", 4: "1/5—1/6（1晚）· 亚龙湾",
  5: "1/6—1/7（1晚）· 海棠湾", 6: "1/7—1/8（1晚）· 陵水清水湾", 7: "1/8—1/9（1晚）· 陵水香水湾",
  8: "1/9—1/12（3晚）· 万宁石梅湾（含Day 10机动）", 11: "1/12—1/13（1晚）· 琼海博鳌",
  12: "1/13—1/14（1晚）· 文昌市区", 13: "1/14—1/16（2晚）· 海口市区",
  15: "1/16—1/17（1晚）· 广州白云站附近（房数按实际人数）",
  16: "1/17—1/18（1晚）· 佛山顺德大良（清晖园片区 · 6人3间房）",
  17: "1/18—1/19（1晚）· 开平赤坎华侨古镇（6人3间房）",
  18: "1/19—1/20（1晚）· 珠海斗门御温泉片区（泡汤+庙会 · 6人3间房）",
  19: "1/20—1/22（2晚）· 珠海拱北情侣路（首推）/ 横琴（6人3间房）",
  21: "1/22—1/25（3晚）· 广州珠江新城 / 客村（6人3间房）"
};

function renderHotelTiersHtml(hd) {
  const t1 = POINTS.filter(p => p.day === hd && p.type === '200-300档酒店');
  const t2 = POINTS.filter(p => p.day === hd && p.type === '300-500档酒店');
  const renderTier = arr => arr.map(h => `
    <div class="hotel-item">
      <div class="hotel-item-name">${h.name}</div>
      <div class="hotel-item-meta">${hd === 15 ? '价格和房态以预订页面为准' : (h.price && h.price.includes('以实时预订为准') ? `${h.price} · ${h.rating}` : `历史参考 ${h.price} · ${h.rating}`)} · 停车政策待确认</div>
      <div class="hotel-item-actions">
        <a class="chip-link" href="${h.ctrip_url}" target="_blank" rel="noopener">携程查实时房态</a>
        ${mapPairHtml(parseNavTarget(h.amap_nav_url, { lat: h.lat, lng: h.lng, name: h.name }), { baiduLabel: '百度导航', amapLabel: '高德导航' })}
        <button type="button" class="chip-link pick-hotel" data-stay="${hd}" data-id="${h.id}" style="cursor:pointer;font-family:inherit;"></button>
      </div>
    </div>
  `).join('') || '<div class="hotel-item-meta">—</div>';
  if (hd === 15) {
    return `<div class="hotel-tiers"><div class="hotel-tier upgrade">
      <div class="hotel-tier-head">白云站附近候选 · 房价以预订页面为准</div>
      ${renderTier([...t1, ...t2])}
    </div></div>`;
  }
  const tier1Head = hd === 18 ? '200—300 元周边高性价比档（住附近，单买温泉/庙会票）' : '200—300 元经济舒适档';
  const tier2Head = hd === 18 ? '温泉度假村升级档（常含无限次温泉+大餐庙会，房价以预订页为准）' : '300—500 元品质升级档';
  return `
    <div class="hotel-tiers">
      <div class="hotel-tier">
        <div class="hotel-tier-head">${tier1Head}</div>
        ${renderTier(t1)}
      </div>
      <div class="hotel-tier upgrade">
        <div class="hotel-tier-head">${tier2Head}</div>
        ${renderTier(t2)}
      </div>
    </div>`;
}

function renderItineraryHotelsHtml(g) {
  if (isNoHotelDay(g)) return '';
  const hd = g.hotelDay;
  if (g.day === hd) {
    const label = STAY_LABELS[hd] || g.stay;
    const extraNote = hd === 15
      ? '请核对 1/16 入住日期、实际人数、房价、停车与限高；火车及航班以票面和实时信息为准。'
      : hd === 8
      ? '价格为历史参考，请按 1/9 入住、1/12 退房（3晚）核对两间房房态及停车政策；若 1/15 返程则取消 Day 10 机动、只订 2 晚。'
      : hd >= 16
        ? '大湾区段为 6 人（3 间房），价格为历史参考；出发前请核对实时房态与 7 座 MPV 免费停车及限高。'
        : '价格为历史参考，请按当天入住/退房日期核对两间房房态及停车政策。';
    return `
      <div class="hotel-section" id="hotel-card-${hd}">
        <div class="hotel-section-head">
          <span class="hotel-section-title">当晚住宿建议 · ${label}</span>
          <span class="pill">${hd === 15 ? '候选酒店' : '两档备选'} · 可点「订了这家」标记</span>
        </div>
        <div class="hotel-note">${extraNote}</div>
        ${renderHotelTiersHtml(hd)}
      </div>`;
  }
  const picked = bookedHotel(hd);
  return `
    <div class="hotel-continue" data-continue-stay="${hd}">
      <span><strong>续住不换酒店：</strong>${picked ? `已标记「${picked.name}」（与 Day ${hd} 同酒店）` : `继续住 Day ${hd} 同一酒店（${STAY_LABELS[hd] || g.stay}）`}</span>
      <a class="chip-link" href="#hotel-card-${hd}">查看 Day ${hd} 备选酒店 ↑</a>
    </div>`;
}

const jumpBar = document.getElementById('day-jump-bar');
const itinEl = document.getElementById('itinerary-cards');
DAILY_GUIDES.forEach(g => {
  if (g.day === 16) {
    const sep = document.createElement('div');
    sep.className = 'hero-banner';
    sep.style.margin = '26px 0 18px';
    sep.innerHTML = `
      <div class="hero-kicker">PHASE 2 · DAY 16 — DAY 24 · 广佛开平珠澳 9 天大环线</div>
      <h2>第二段 · 6人合体大湾区体验</h2>
      <p>1月16日晚已在白云站接站并就近住宿；1月17日前往番禺休整、会友，再前往<strong>顺德 → 开平 → 珠海 → 澳门 → 广州 → 佛山</strong>。机场取还条件和费用以订单为准。</p>
    `;
    itinEl.appendChild(sep);
  }
  const pill = document.createElement('a');
  pill.className = 'day-pill';
  pill.href = '#day-card-' + g.day;
  pill.textContent = `Day ${g.day} · ${g.date.split(' ')[0]}`;
  jumpBar.appendChild(pill);

  const card = document.createElement('div');
  card.className = 'card';
  card.id = 'day-card-' + g.day;
  card.innerHTML = `
    <div class="card-head">
      <div>
        <div class="card-title">Day ${g.day}（${g.date}）· ${g.route}</div>
        <div style="margin-top:6px;"><span class="pill">车程：${g.drive}</span></div>
      </div>
      <button class="btn-primary" onclick="jumpToMapDay(${g.day})">${ICO_MAP}<span>地图上看当天</span></button>
    </div>
    ${renderDayFocusHtml(g)}
    <div class="day-overview">
      ${dailyMapFigure(g)}
      <div>
        <div class="timeline-item"><span class="tl-tag">上午</span><div class="tl-body">${g.morning}</div></div>
        <div class="timeline-item"><span class="tl-tag">下午</span><div class="tl-body">${g.afternoon}</div></div>
        <div class="timeline-item"><span class="tl-tag">日落</span><div class="tl-body">${g.sunset}</div></div>
        <div class="timeline-item"><span class="tl-tag">餐饮</span><div class="tl-body">${g.meals}</div></div>
        <div class="timeline-item"><span class="tl-tag">住宿</span><div class="tl-body">${g.stay}</div></div>
      </div>
    </div>
    <div class="callout"><strong>自带食物与贴士：</strong>${g.bring}</div>
    <div class="callout rain"><strong>下雨 / 大风备选：</strong>${g.rain}</div>
    ${renderItineraryHotelsHtml(g)}
  `;
  itinEl.appendChild(card);
});

const scenicEl = document.getElementById('scenic-cards');
document.getElementById('offline-guide-maps').innerHTML = Object.entries(SCENIC_MAPS)
  .filter(([, info]) => info.image)
  .map(([name, info]) => `<details class="guide-map" id="offline-map-${info.id}">
    <summary>Day ${info.day} · ${name}</summary>
    <div>${info.note}</div>
    <a href="${info.image}" target="_blank" rel="noopener" aria-label="打开${name}原图，可放大"><img src="${info.image}" alt="${name}导览图，点击查看原图" loading="lazy"></a>
    <a href="${info.image}" download>下载原图</a> · <a href="${info.url}" target="_blank" rel="noopener">查看来源（需联网）↗</a>
  </details>`).join('');
function openOfflineMap(id) {
  switchTab('scenic');
  const mapDetails = document.getElementById('offline-map-' + id);
  mapDetails.open = true;
  mapDetails.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
SCENIC_GUIDES.forEach((s, index) => {
  const flowHtml = s.route_steps.map((st, i) => `<span class="step-node">${i+1}. ${st}</span>` + (i < s.route_steps.length - 1 ? '<span class="step-arrow">→</span>' : '')).join('');
  const zoomBtn = s.lat ? `<button class="btn-primary btn-outline" onclick="zoomToScenic(${s.lat}, ${s.lng})">${ICO_ZOOM}<span>查看周边地图</span></button>` : '';
  const parkingHtml = parkingDetails(s.parking_ids.map(id => PARKING_TABLE.find(pk => pk.id === id)));
  const scenicMap = SCENIC_MAPS[s.name];
  const mapRow = scenicMap
    ? `<div class="timeline-item"><span class="tl-tag">导览图</span><div class="tl-body">${scenicMap.note}<br>${scenicMap.image ? `<button class="chip-link" onclick="openOfflineMap('${scenicMap.id}')">查看离线导览图</button>` : `<a href="${scenicMap.url}" target="_blank" rel="noopener">${scenicMap.label} ↗</a>`}</div></div>`
    : `<div class="timeline-item"><span class="tl-tag">导览图</span><div class="tl-body">暂未找到可确认的园内导览图；可向游客中心询问最新地图或展厅分布。周边地图仅供查看位置，不是园内导览图。</div></div>`;
  const card = document.createElement('div');
  card.className = 'card';
  card.id = 'scenic-guide-' + index;
  card.innerHTML = `
    <div class="card-head">
      <span class="card-title">${s.name}</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <span class="pill">${s.day}</span>
        <span class="pill warm">建议 ${s.duration}</span>
      </div>
    </div>
    <div style="font-weight:700;font-size:var(--fs-sm);color:var(--ink);">长辈省力游览顺序</div>
    <div class="route-flow">${flowHtml}</div>
    ${s.intro ? `<div class="timeline-item"><span class="tl-tag">简介</span><div class="tl-body">${s.intro}</div></div>` : ''}
    ${s.booking ? `<div class="timeline-item"><span class="tl-tag">预约</span><div class="tl-body">${s.booking}</div></div>` : ''}
    <div class="timeline-item"><span class="tl-tag">门票</span><div class="tl-body">${s.ticket}</div></div>
    <div class="timeline-item"><span class="tl-tag">轮椅</span><div class="tl-body">${s.wheelchair}</div></div>
    <div class="timeline-item"><span class="tl-tag">停车</span><div class="tl-body">${parkingHtml}</div></div>
    ${mapRow}
    <div class="callout"><strong>实战提醒：</strong>${s.tips}</div>
    <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">${zoomBtn}</div>
  `;
  scenicEl.appendChild(card);
});

const rentalList = document.getElementById('rental-list');
POINTS.filter(p => p.type === '取车点' || p.type === '还车点').forEach(p => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="card-head"><span class="card-title">Day ${p.day} · ${p.name}</span><span class="pill">${p.type}</span></div>
    <div><strong>地址：</strong>${p.addr}</div>
    <div class="item-note">${p.note}</div>
    ${pointDetails(p)}
    <div class="item-links">${mapPairHtml(parseNavTarget(p.amap_nav_url, { lat: p.lat, lng: p.lng, name: p.name }), { baiduLabel: `百度导航${p.type}`, amapLabel: `高德导航${p.type}` })}</div>
  `;
  rentalList.appendChild(card);
});

const parkList = document.getElementById('parking-list');
document.getElementById('parking-count').textContent = `全线 ${PARKING_TABLE.length} 项停车方案与线索（含备选）`;
PARKING_TABLE.forEach(pk => {
  const row = document.createElement('div');
  row.className = 'data-card';
  row.innerHTML = `
    <div class="data-card-main">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <span class="pill">${pk.day}</span>
        <strong style="font-size:var(--fs-base);">${pk.spot}</strong>
      </div>
      ${parkingDetails([pk])}
    </div>
  `;
  parkList.appendChild(row);
});

const hospEl = document.getElementById('hospital-list');
HOSPITALS.forEach(h => {
  const telClean = h.tel.replace(/-/g, '');
  const row = document.createElement('div');
  row.className = 'data-card';
  row.style.background = '#fff';
  row.innerHTML = `
    <div class="data-card-main">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <span class="pill danger">${h.seg}</span>
        <span class="pill">${h.level}</span>
      </div>
      <div style="font-weight:700;font-size:var(--fs-base);">${h.name}</div>
      <div style="font-size:var(--fs-sm);color:var(--ink-soft);margin-top:3px;">地址：${h.addr}</div>
      <div style="font-size:var(--fs-sm);color:var(--ink-mute);margin-top:2px;">${h.note}</div>
    </div>
    <div class="data-card-actions">
      <a class="btn-primary btn-call" href="tel:${telClean}">${ICO_PHONE}<span>${h.tel}</span></a>
      ${mapPairHtml(parseNavTarget(h.amap_nav, { lat: h.lat, lng: h.lng, name: h.name }), { baiduLabel: '百度导航', amapLabel: '高德导航', primaryCls: 'btn-primary', secondaryCls: 'btn-primary btn-outline', icon: true })}
    </div>
  `;
  hospEl.appendChild(row);
});

const bookingListEl = document.getElementById('booking-list');
const bookingProgressEl = document.getElementById('booking-progress-pill');
function renderBookingChecklist() {
  if (!bookingListEl) return;
  let doneCount = 0;
  bookingListEl.innerHTML = BOOKING_CHECKLIST.map(b => {
    const done = !!savedBookings[b.id];
    if (done) doneCount++;
    const pCls = b.priority === '主线必约' ? 'danger' : (b.priority === '备选按需约' ? '' : 'warm');
    return `<label class="booking-item${done ? ' done' : ''}">
      <input type="checkbox" data-booking-id="${b.id}" ${done ? 'checked' : ''}>
      <div class="booking-item-main">
        <div class="booking-item-head">
          <span class="pill">Day ${b.day} · ${b.date}</span>
          <span class="pill ${pCls}">${b.priority}</span>
          <span class="booking-item-name">${b.name}</span>
        </div>
        <div class="booking-item-ch">渠道：${b.channel}</div>
        <div class="booking-item-tip">${b.tip}</div>
      </div>
    </label>`;
  }).join('');
  if (bookingProgressEl) bookingProgressEl.textContent = `${doneCount} / ${BOOKING_CHECKLIST.length} 已处理`;
}
function syncBookingUI() {
  renderBookingChecklist();
  document.querySelectorAll('[data-booking-toggle]').forEach(btn => {
    const id = btn.dataset.bookingToggle;
    const b = BOOKING_CHECKLIST.find(x => x.id === id);
    if (!b) return;
    const done = !!savedBookings[id];
    btn.classList.toggle('done', done);
    btn.textContent = `${done ? '✓ 已约' : `预约提醒（${b.priority}）`} · ${b.name}`;
  });
}
renderBookingChecklist();
bookingListEl?.addEventListener('change', e => {
  if (!e.target.matches('input[data-booking-id]')) return;
  const id = e.target.dataset.bookingId;
  if (e.target.checked) savedBookings[id] = true;
  else delete savedBookings[id];
  localStorage.setItem(BOOKING_KEY, JSON.stringify(savedBookings));
  syncBookingUI();
});
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-booking-toggle]');
  if (!btn) return;
  const id = btn.dataset.bookingToggle;
  if (savedBookings[id]) delete savedBookings[id];
  else savedBookings[id] = true;
  localStorage.setItem(BOOKING_KEY, JSON.stringify(savedBookings));
  syncBookingUI();
});

const ckGrid = document.getElementById('checklist-grid');
const savedCk = JSON.parse(localStorage.getItem('hainan_trip_checklist_v1') || '{}');
PACKING_CHECKLIST.forEach((group, gi) => {
  const box = document.createElement('div');
  box.style.background = 'var(--surface-soft)';
  box.style.padding = '15px 16px';
  box.style.borderRadius = '10px';
  box.style.border = '1px solid var(--border)';
  let itemsHtml = '';
  group.items.forEach((txt, ii) => {
    const key = `g${gi}_i${ii}`;
    const checked = !!savedCk[key];
    itemsHtml += `<label class="check-item ${checked ? 'done' : ''}"><input type="checkbox" data-key="${key}" ${checked ? 'checked' : ''}><span>${txt}</span></label>`;
  });
  box.innerHTML = `<div style="font-family:var(--font-serif);font-weight:700;color:var(--ink);margin-bottom:8px;">${group.cat}</div>${itemsHtml}`;
  ckGrid.appendChild(box);
});
ckGrid.addEventListener('change', e => {
  if (e.target.matches('input[type="checkbox"]')) {
    const k = e.target.dataset.key;
    savedCk[k] = e.target.checked;
    localStorage.setItem('hainan_trip_checklist_v1', JSON.stringify(savedCk));
    e.target.closest('.check-item').classList.toggle('done', e.target.checked);
  }
});

/* ================= 今天 ================= */
const TRIP_START_UTC = Date.UTC(2027, 0, 2);
const TRIP_DAYS = DAILY_GUIDES.length;
const urlParams = new URLSearchParams(location.search);

function chinaNow() {
  // 预览用：?now=2027-01-04T15:30
  const forced = (urlParams.get('now') || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
  if (forced) return { y: +forced[1], mo: +forced[2], d: +forced[3], h: +(forced[4] || 9), mi: +(forced[5] || 0) };
  const parts = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).forEach(p => { parts[p.type] = p.value; });
  return { y: +parts.year, mo: +parts.month, d: +parts.day, h: +parts.hour % 24, mi: +parts.minute };
}
let NOW = chinaNow();
let dayOffset = Math.round((Date.UTC(NOW.y, NOW.mo - 1, NOW.d) - TRIP_START_UTC) / 86400000);
let TRIP_DAY = dayOffset >= 0 && dayOffset < TRIP_DAYS ? dayOffset + 1 : null;
let selectedDay = TRIP_DAY || (dayOffset < 0 ? 1 : TRIP_DAYS);
const forcedDay = parseInt(urlParams.get('day'), 10);
if (forcedDay >= 1 && forcedDay <= TRIP_DAYS) selectedDay = forcedDay;
let followToday = !(forcedDay >= 1 && forcedDay <= TRIP_DAYS);

let userPos = null;

const TI = {
  car: '<path d="m4 10 2-6h12l2 6M3 17v3m18-3v3M6 13h2m8 0h2"/><rect x="2" y="9" width="20" height="8" rx="2"/>',
  sunset: '<path d="M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 2v6m-3-3 3 3 3-3M3 9l2 2m16-2-2 2"/>',
  spot: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  plane: '<path d="M10.5 13.5 3 11l1.5-1.5 8 .5 4.5-4.5a2.1 2.1 0 0 1 3 3L15.5 13l.5 8L14.5 22.5 12 15"/><path d="M6 18l2-2"/>',
  food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  umbrella: '<path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"/>',
  bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  wc: '<circle cx="7" cy="4.5" r="1.8"/><path d="M4.5 9h5v6h-1v6h-3v-6h-1z"/><circle cx="17" cy="4.5" r="1.8"/><path d="M15 9h4l1.5 7H18v5h-2v-5h-2.5z"/>',
  fuel: '<line x1="3" y1="22" x2="15" y2="22"/><line x1="4" y1="9" x2="14" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
  hospital: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v12h14V9"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  locate: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><line x1="12" y1="1" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="23"/><line x1="1" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="23" y2="12"/>'
};
const tsvg = k => `<svg class="ico-svg" viewBox="0 0 24 24">${TI[k]}</svg>`;

// 浏览器定位为 WGS-84，本页坐标为高德 GCJ-02，需要换算后再算距离
function wgs84ToGcj02(lat, lng) {
  const a = 6378245.0, ee = 0.00669342162296594323, PI = Math.PI;
  const x = lng - 105, y = lat - 35;
  let dLat = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
  dLat += (20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2 / 3;
  dLat += (20 * Math.sin(y * PI) + 40 * Math.sin(y / 3 * PI)) * 2 / 3;
  dLat += (160 * Math.sin(y / 12 * PI) + 320 * Math.sin(y * PI / 30)) * 2 / 3;
  let dLng = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
  dLng += (20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2 / 3;
  dLng += (20 * Math.sin(x * PI) + 40 * Math.sin(x / 3 * PI)) * 2 / 3;
  dLng += (150 * Math.sin(x / 12 * PI) + 300 * Math.sin(x / 30 * PI)) * 2 / 3;
  const radLat = lat / 180 * PI;
  let magic = Math.sin(radLat); magic = 1 - ee * magic * magic;
  const sq = Math.sqrt(magic);
  dLat = (dLat * 180) / ((a * (1 - ee)) / (magic * sq) * PI);
  dLng = (dLng * 180) / (a / sq * Math.cos(radLat) * PI);
  return { lat: lat + dLat, lng: lng + dLng };
}
function distKm(a, b) {
  const R = 6371, toR = d => d * Math.PI / 180;
  const dLat = toR(b.lat - a.lat), dLng = toR(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtDist(km) {
  if (km < 1) return `约 ${Math.max(50, Math.round(km * 20) * 50)} 米`;
  return `约 ${km < 10 ? km.toFixed(1) : Math.round(km)} 公里`;
}
const searchTarget = kw => ({
  type: 'search',
  keyword: kw,
  city: '海南',
  lat: userPos ? +userPos.lat.toFixed(6) : null,
  lng: userPos ? +userPos.lng.toFixed(6) : null
});

function splitMeals(text) {
  const out = {};
  text.replace(/。$/, '').split('｜').map(s => s.trim()).forEach(s => {
    const i = s.indexOf('：');
    const label = i > -1 ? s.slice(0, i) : '';
    const body = i > -1 ? s.slice(i + 1) : s;
    if (label.includes('晚')) out.dinner = body;
    else if (label.includes('午') || label.includes('早')) out.lunch = body;
  });
  return out;
}

const todayEls = {
  strip: document.getElementById('today-strip'),
  status: document.getElementById('today-status'),
  hero: document.getElementById('today-hero'),
  sun: document.getElementById('today-sun'),
  timeline: document.getElementById('today-timeline'),
  bring: document.getElementById('today-bring'),
  rain: document.getElementById('today-rain'),
  hotelCard: document.getElementById('today-hotel-card'),
  places: document.getElementById('today-places'),
  guides: document.getElementById('today-guides'),
  quick: document.getElementById('quick-grid'),
  nearby: document.getElementById('nearby-list'),
  locLine: document.getElementById('loc-line'),
  locateBtn: document.getElementById('locate-btn'),
  mapBtn: document.getElementById('today-map-btn')
};
todayEls.mapBtn.textContent = '查看地图 →';
const calendarArrows = document.querySelectorAll('.calendar-arrow');
function syncCalendarArrows() {
  const { scrollLeft, clientWidth, scrollWidth } = todayEls.strip;
  calendarArrows[0].disabled = scrollLeft <= 1;
  calendarArrows[1].disabled = scrollLeft + clientWidth >= scrollWidth - 1;
}
calendarArrows.forEach(btn => btn.addEventListener('click', () => {
  todayEls.strip.scrollBy({
    left: Number(btn.dataset.scroll) * todayEls.strip.clientWidth * 0.85,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}));
todayEls.strip.addEventListener('scroll', syncCalendarArrows);
new ResizeObserver(syncCalendarArrows).observe(todayEls.strip);
todayEls.locateBtn.innerHTML = tsvg('locate') + '<span>用我的位置</span>';

function placeRow(pl) {
  const dist = userPos && pl.lat ? fmtDist(distKm(userPos, pl)) : '';
  const target = pl.pick ? null : (pl.navTarget || parseNavTarget(pl.nav, { lat: pl.lat, lng: pl.lng, name: pl.name }));
  const suffix = pl.navLabel || '导航';
  const action = pl.pick
    ? `<button class="btn-nav-sm" data-pick="${pl.pick}">选酒店</button>`
    : `<div class="nav-pair">${mapPairHtml(target, {
        baiduLabel: `百度${suffix}`,
        amapLabel: '高德',
        primaryCls: 'btn-nav-sm',
        secondaryCls: 'btn-nav-sm secondary',
        icon: true
      })}</div>`;
  return `
    <div class="place-row">
      <div class="place-ico">${tsvg(pl.ico)}</div>
      <div class="place-main">
        <div class="place-kind">${pl.kind}${dist ? ` · <span class="place-dist">${dist}</span>` : ''}</div>
        <div class="place-name">${pl.name}</div>
        ${pl.sub ? `<div class="place-sub">${pl.sub}</div>` : ''}
        ${pl.details ? `<details class="place-details"><summary>${pl.detailsLabel || '停车与地点详情'}</summary>${pl.details}</details>` : ''}
      </div>
      ${action}
    </div>`;
}

function renderToday() {
  const g = DAILY_GUIDES[selectedDay - 1];
  const dm = DAY_META[selectedDay];
  const live = TRIP_DAY === selectedDay;
  const hotel = bookedHotel(g.hotelDay);
  document.getElementById('today-focus').innerHTML = renderDayFocusHtml(g);
  const route = document.getElementById('today-route-map');
  if (route.firstElementChild?.dataset.route !== String(g.day)) {
    if (route.firstElementChild) unwatchRoute(route.firstElementChild);
    route.innerHTML = dailyMapFigure(g);
    watchRoute(route.firstElementChild);
  }

  const stripFocused = todayEls.strip.contains(document.activeElement);
  todayEls.strip.innerHTML = DAILY_GUIDES.map(d => {
    const segs = d.city.split(' · ');
    return `<button class="day-chip${d.day === selectedDay ? ' active' : ''}${d.day === TRIP_DAY ? ' is-today' : ''}" data-day="${d.day}" aria-pressed="${d.day === selectedDay}" aria-label="第${d.day}天 ${d.date} ${d.city}">
      <span class="dc-d">DAY ${String(d.day).padStart(2, '0')}</span><span class="dc-n">${d.date.split(' ')[0]}</span><span class="dc-c">${segs[segs.length - 1]}</span></button>`;
  }).join('');
  const activeChip = todayEls.strip.querySelector('.day-chip.active');
  if (activeChip) {
    if (stripFocused) activeChip.focus({ preventScroll: true });
    const sr = todayEls.strip.getBoundingClientRect(), cr = activeChip.getBoundingClientRect();
    todayEls.strip.scrollLeft += cr.left - sr.left - (sr.width - cr.width) / 2;
  }
  syncCalendarArrows();

  let msg, back = '';
  if (dayOffset < 0) msg = `距出发还有 <strong>${-dayOffset}</strong> 天`;
  else if (TRIP_DAY) {
    msg = live ? `今天 · 第 ${TRIP_DAY} 天` : '';
    if (!live) back = `<button class="text-btn" data-day="${TRIP_DAY}">回到今天 →</button>`;
  } else msg = '行程已结束';
  todayEls.status.innerHTML = `<span>${msg}</span>${back}`;

  const stayLabel = selectedDay === TRIP_DAYS ? '返沪' : '今晚住';
  const stayValue = selectedDay === TRIP_DAYS
    ? '白云机场同店还车、6人同飞上海'
    : (hotel ? hotel.name : g.stay);
  todayEls.hero.innerHTML = `
    <div class="hero-kicker"><b>DAY ${String(g.day).padStart(2, '0')} / ${TRIP_DAYS}</b>${g.date} · ${g.day === 15 ? '海南返程 · 广州会合' : g.day >= 16 ? '大湾区 · 6人' : '海南东线 · 4人'}</div>
    <h2>${dm.title.replaceAll('—', ' · ')}</h2>
    <p>${g.route}</p>
    <div class="today-facts">
      <div class="today-fact">${tsvg('car')}<div><div class="tf-k">交通</div><div class="tf-v">${g.drive}</div></div></div>
      <div class="today-fact">${isNoHotelDay(g) ? ICO_NAV : tsvg('bed')}<div><div class="tf-k">${stayLabel}</div><div class="tf-v">${stayValue}</div></div></div>
    </div>`;

  const sunTime = (g.sunset.match(/(\d{1,2}):(\d{2})/) || []);
  const showSun = g.sunset.includes('日落') && sunTime[1] && +sunTime[1] >= 17;
  todayEls.sun.style.display = showSun ? '' : 'none';
  todayEls.sun.innerHTML = showSun ? `${tsvg('sunset')} 日落约 ${sunTime[0]}` : '';

  const meals = splitMeals(g.meals);
  const night = [meals.dinner ? '晚饭：' + meals.dinner : '', !isNoHotelDay(g) ? '住：' + (hotel ? hotel.name : g.stay) : ''].filter(Boolean).join('<br>');
  const rows = [
    { k: '夜间', from: 0, to: 360, text: '建议休息；出发和游玩时间以实际情况为准。' },
    { k: '上午', from: 360, to: 690, text: g.morning },
    { k: '中午', from: 690, to: 810, text: meals.lunch ? '午饭：' + meals.lunch : '' },
    { k: '下午', from: 810, to: 990, text: g.afternoon },
    { k: '傍晚', from: 990, to: 1140, text: g.sunset },
    { k: '晚上', from: 1140, to: 1440, text: night }
  ].filter(r => r.text);
  const mins = NOW.h * 60 + NOW.mi;
  todayEls.timeline.innerHTML = rows.map(r => {
    const state = !live ? '' : (mins >= r.to ? 'past' : (mins >= r.from ? 'current' : ''));
    return `<div class="now-row ${state}" data-from="${r.from}" data-to="${r.to}"><div class="now-time">${r.k}</div><div class="now-text">${state === 'current' ? '<span class="now-flag">现在</span><br>' : ''}${r.text}</div></div>`;
  }).join('');
  todayEls.bring.innerHTML = `<strong>记得带：</strong>${g.bring}`;
  todayEls.rain.innerHTML = `<strong>下雨 / 大风：</strong>${g.rain}`;

  if (isNoHotelDay(g)) {
    todayEls.hotelCard.style.display = 'none';
    todayEls.hotelCard.innerHTML = '';
  } else {
    todayEls.hotelCard.style.display = '';
    const hd = g.hotelDay;
    const isContinue = g.day !== hd;
    const label = STAY_LABELS[hd] || g.stay;
    const pickedHtml = hotel ? `
      <div class="hotel-picked-box">
        <div class="hotel-item-name">✓ 已标记入住：${hotel.name}</div>
        <div class="hotel-item-meta">${hotel.addr} · ${hd === 15 ? '房价以预订页面为准' : `历史参考 ${hotel.price}`}</div>
        <div class="hotel-item-actions">
          <a class="chip-link" href="${hotel.ctrip_url}" target="_blank" rel="noopener">携程详情</a>
          ${mapPairHtml(parseNavTarget(hotel.amap_nav_url, { lat: hotel.lat, lng: hotel.lng, name: hotel.name }), { baiduLabel: '百度回酒店', amapLabel: '高德回酒店' })}
          <button type="button" class="chip-link pick-hotel" data-stay="${hd}" data-id="${hotel.id}" style="cursor:pointer;font-family:inherit;"></button>
        </div>
      </div>` : '';
    const tiersHtml = renderHotelTiersHtml(hd);
    const bodyHtml = hotel
      ? `${pickedHtml}<details class="hotel-more"><summary>查看或更换其他备选酒店（${label}）</summary><div style="margin-top:10px;">${tiersHtml}</div></details>`
      : isContinue
        ? `<div class="hotel-note">今天继续住 <strong>Day ${hd}</strong> 同一酒店，不换住处。尚未标记已订酒店时，可在下方展开挑选。</div><details class="hotel-more"><summary>展开 ${label} 两档备选酒店</summary><div style="margin-top:10px;">${tiersHtml}</div></details>`
        : `<div class="hotel-note">${hd === 15 ? '请核对 1/16 入住日期、实际人数、房价、停车及限高；航班与车票以订单为准。' : hd >= 16 ? '大湾区段为 6 人（3 间房），历史参考价，出发前请核对实时房态、取消条款与 7 座 MPV 停车及限高；订好后点「订了这家」即可一键回酒店。' : '历史参考价，出发前请核对两间房房态、取消条款与停车政策；订好后点「订了这家」即可一键回酒店。'}</div>${tiersHtml}`;
    todayEls.hotelCard.innerHTML = `
      <div class="card-head">
        <div>
          <span class="card-title">${isContinue ? `今晚续住 · ${label}` : `今晚住宿建议 · ${label}`}</span>
        </div>
        <span class="pill">${isContinue ? `与 Day ${hd} 同酒店` : hd === 15 ? '候选酒店' : '两档备选'}</span>
      </div>
      ${bodyHtml}`;
    refreshPickButtons();
  }

  const clean = t => (t || '').replace(/🅿\s*/g, '');
  const places = [];
  const addPlace = (p, kind, ico) => {
    const primaryParking = parkingForPoint(p.id).find(pk => !pk.alternative);
    places.push({
      kind, ico, name: p.name,
      sub: primaryParking ? `停车：${primaryParking.addr}` : p.addr,
      details: `${clean(p.note)}${pointDetails(p)}`,
      detailsLabel: primaryParking ? '查看停车收费、备选与提示' : '查看地点提示',
      lat: p.lat, lng: p.lng,
      nav: primaryParking ? primaryParking.amap_nav_url : p.amap_nav_url,
      navLabel: primaryParking ? (primaryParking.lat ? '去停车' : '选停车') : '导航'
    });
  };
  g.spots.forEach(p => addPlace(p, p.type, p.type === '机场' ? 'plane' : (['取车点', '还车点'].includes(p.type) ? 'parking' : 'spot')));
  g.foods.forEach(p => addPlace(p, '吃饭', 'food'));
  g.supplies.forEach(p => addPlace(p, '超市补给', 'cart'));
  g.rainSpots.forEach(p => addPlace(p, '下雨时去', 'umbrella'));
  const shownParking = new Set([...g.spots, ...g.foods, ...g.supplies, ...g.rainSpots].flatMap(p => parkingForPoint(p.id).map(pk => pk.id)));
  g.parking.filter(pk => !shownParking.has(pk.id)).forEach(pk => places.push({
    kind: '停车 / 备选', ico: 'parking', name: pk.spot,
    sub: `停车：${pk.addr}`, details: parkingDetails([pk]), detailsLabel: '查看停车收费、状态与提示', lat: pk.lat, lng: pk.lng,
    nav: pk.amap_nav_url, navLabel: pk.lat ? '去停车' : '选停车'
  }));
  if (!isNoHotelDay(g)) {
    places.push(hotel
      ? { kind: '今晚住', ico: 'bed', name: hotel.name, sub: hotel.addr, lat: hotel.lat, lng: hotel.lng, nav: hotel.amap_nav_url }
      : { kind: '今晚住', ico: 'bed', name: g.stay, sub: '还没选定酒店。订好后点「选酒店」标记一下，这里就能直接导航回去。', pick: g.hotelDay });
  }
  todayEls.places.innerHTML = places.map(placeRow).join('');
  const relevantGuides = SCENIC_GUIDES.map((guide, index) => ({ guide, index })).filter(({ guide }) => {
    const match = guide.day.match(/Day\s*(\d+)(?:[～—-](\d+))?/);
    return match && selectedDay >= +match[1] && selectedDay <= +(match[2] || match[1]);
  });
  todayEls.guides.innerHTML = relevantGuides.map(({ guide, index }) =>
    `<button class="chip-link" data-scenic="${index}">${guide.name} · 游览与停车</button>`
  ).join('') + Object.entries(SCENIC_MAPS)
    .filter(([, info]) => info.image && info.day === selectedDay)
    .map(([name, info]) => `<button class="chip-link primary" data-offline-map="${info.id}">${name} · 离线图</button>`).join('');

  const hospital = userPos ? HOSPITALS.map(h => ({ ...h, km: distKm(userPos, h) })).sort((a, b) => a.km - b.km)[0] : null;
  document.querySelectorAll('#nav-provider-switch [data-nav-pref]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.navPref === navProvider);
  });
  const quick = [
    { ico: 'cart', label: '附近超市', target: searchTarget('超市') },
    { ico: 'pill', label: '附近药店', target: searchTarget('药店') },
    { ico: 'wc', label: '附近厕所', target: searchTarget('公共厕所') },
    { ico: 'fuel', label: '附近加油', target: searchTarget('加油站') },
    { ico: 'parking', label: '附近停车', target: searchTarget('停车场') },
    { ico: 'hospital', label: '最近医院', target: hospital ? { type: 'nav', lat: hospital.lat, lng: hospital.lng, name: hospital.name, city: '海南' } : searchTarget('医院 急诊') },
    hotel ? { ico: 'home', label: '回酒店', target: parseNavTarget(hotel.amap_nav_url, { lat: hotel.lat, lng: hotel.lng, name: hotel.name }) } : { ico: 'home', label: '回酒店', pick: g.hotelDay },
    { ico: 'phone', label: '拨打 120', href: 'tel:120', cls: 'danger' }
  ];
  todayEls.quick.innerHTML = quick.map(q => {
    if (q.pick) return `<button class="quick-btn" data-pick="${q.pick}">${tsvg(q.ico)}<span>${q.label}</span></button>`;
    if (q.target) return mapLinkHtml(navProvider, q.target, `${tsvg(q.ico)}<span>${q.label}</span>`, `quick-btn ${q.cls || ''}`);
    return `<a class="quick-btn ${q.cls || ''}" href="${q.href}">${tsvg(q.ico)}<span>${q.label}</span></a>`;
  }).join('');

  if (userPos) {
    const market = POINTS.filter(p => p.type === '超市补给').map(p => ({ ...p, km: distKm(userPos, p) })).sort((a, b) => a.km - b.km)[0];
    const first = places.find(p => p.lat);
    const far = hospital.km > 300;
    const hospTarget = { type: 'nav', lat: hospital.lat, lng: hospital.lng, name: hospital.name, city: '海南' };
    todayEls.locLine.textContent = `已定位（误差约 ${Math.round(userPos.acc)} 米）。` +
      (first ? `离「${first.name}」${fmtDist(distKm(userPos, first))}（直线）。` : '') +
      (far ? '你离行程区域较远，距离仅供参考。' : '');
    todayEls.nearby.innerHTML = `
      <div class="place-row">
        <div class="place-ico">${tsvg('hospital')}</div>
        <div class="place-main">
          <div class="place-kind">最近的急诊医院 · <span class="place-dist">${fmtDist(hospital.km)}</span></div>
          <div class="place-name">${hospital.name}</div>
          <div class="place-sub">${hospital.addr}</div>
        </div>
        <div class="nav-pair">
          <a class="btn-nav-sm tel" href="tel:${hospital.tel.replace(/-/g, '')}">${ICO_PHONE}<span>电话</span></a>
          ${mapPairHtml(hospTarget, { baiduLabel: '百度导航', amapLabel: '高德', primaryCls: 'btn-nav-sm', secondaryCls: 'btn-nav-sm secondary', icon: true })}
        </div>
      </div>
      ${placeRow({ kind: '最近的计划补给点', ico: 'cart', name: market.name, sub: market.note, lat: market.lat, lng: market.lng, nav: market.amap_nav_url })}`;
  } else {
    todayEls.nearby.innerHTML = '';
  }
}

document.getElementById('nav-provider-switch')?.addEventListener('click', e => {
  const btn = e.target.closest('[data-nav-pref]');
  if (!btn) return;
  navProvider = btn.dataset.navPref === 'amap' ? 'amap' : 'baidu';
  localStorage.setItem(NAV_STORAGE_KEY, navProvider);
  renderToday();
});

const stopSheet = document.getElementById('stop-sheet');
const stopOptions = document.getElementById('stop-options');
const stopDistance = document.getElementById('stop-distance');
const stopLocate = document.getElementById('stop-locate');
const stopMap = document.getElementById('stop-map');
const stopPoint = () => POINTS.find(p => p.id === Number(stopOptions.value));

function updateStopDistance() {
  const p = stopPoint();
  stopDistance.textContent = userPos && p
    ? `直线距离：${fmtDist(distKm(userPos, p))} · 定位误差约 ${Math.round(userPos.acc)} 米`
    : '';
}

function renderStop() {
  const p = stopPoint();
  stopMap.parentElement.hidden = !p;
  updateStopDistance();
  document.getElementById('stop-content').innerHTML = p ? `
    <h3>${p.name}</h3>
    <p>${p.addr}</p>
    <div class="stop-tools">${mapPairHtml(parseNavTarget(p.amap_nav_url, p), {
      primaryCls: 'btn-nav-sm', secondaryCls: 'btn-nav-sm secondary', icon: true
    })}</div>` : '';
  document.getElementById('stop-extra').innerHTML = p ? `<p>${p.note}</p>${pointDetails(p)}` : '';
  stopSheet.querySelector('.stop-body').scrollTop = 0;
}

document.addEventListener('click', e => {
  const hit = e.target.closest('.daily-map [data-stop]');
  if (!hit) return;
  const day = hit.closest('.daily-map').dataset.route;
  openStop(day, routeStops(day)[hit.dataset.stop]);
});
function openStop(day, { name, ids, stay }) {
  const places = ids.map(id => POINTS.find(p => p.id === id));
  const hotels = stay ? POINTS.filter(p => p.day === stay && p.type.endsWith('档酒店')) : [];
  const picked = stay && bookedHotel(stay);
  stopSheet.dataset.route = day;
  document.getElementById('stop-day').textContent = `DAY ${day} · ${DAY_META[day].date}`;
  document.getElementById('stop-title').textContent = name;
  const area = document.getElementById('stop-area');
  area.hidden = !stay;
  area.textContent = '住宿片区仅供参考，请选择酒店并按订单核实门店和入口。';
  stopOptions.replaceChildren();
  if (!places.length && !picked) stopOptions.add(new Option('请选择住宿地点', ''));
  for (const p of [...places, ...hotels]) {
    stopOptions.add(new Option((picked?.id === p.id ? '已订 · ' : '') + p.name, p.id));
  }
  if (!places.length && picked) stopOptions.value = String(picked.id);
  stopOptions.hidden = stopOptions.length === 1;
  renderStop();
  stopSheet.showModal();
}
stopOptions.addEventListener('change', renderStop);
stopSheet.addEventListener('click', e => {
  if (e.target === stopSheet) stopSheet.close();
});
stopMap.addEventListener('click', () => {
  stopSheet.close();
  closeRouteView();
  jumpToMapDay(Number(stopSheet.dataset.route), stopPoint());
});
stopLocate.innerHTML = tsvg('locate') + '测量距离';
stopMap.innerHTML = ICO_MAP + '地图定位';
stopLocate.addEventListener('click', () => locate(false));

function setLocLine(text) {
  todayEls.locLine.textContent = text;
  if (stopSheet.open) stopDistance.textContent = text;
}
function locate(silent, report = setLocLine, onLocated) {
  if (!navigator.geolocation) { if (!silent) report('浏览器不支持定位，可直接使用百度或高德地图。'); return; }
  if (!window.isSecureContext) { if (!silent) report('请用 HTTPS 网址打开以使用定位，或直接使用百度或高德地图。'); return; }
  if (!silent) report('正在定位…');
  navigator.geolocation.getCurrentPosition(pos => {
    const p = wgs84ToGcj02(pos.coords.latitude, pos.coords.longitude);
    userPos = { lat: p.lat, lng: p.lng, acc: pos.coords.accuracy };
    if (stopSheet.open) updateStopDistance();
    for (const route of activeRoutes.values()) route.showPosition();
    onLocated?.();
    renderToday();
  }, err => {
    if (silent) return;
    report(err.code === 1
      ? '未获得定位权限。请在手机设置里允许浏览器使用位置，或直接使用百度或高德地图。'
      : '暂时无法定位，请稍后再试，或直接使用百度或高德地图。');
  }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 120000 });
}
todayEls.locateBtn.addEventListener('click', () => locate(false));
todayEls.mapBtn.addEventListener('click', () => jumpToMapDay(selectedDay));

function goPickHotel(hd) {
  const onToday = document.getElementById('panel-today').classList.contains('active');
  if (onToday && DAILY_GUIDES[selectedDay - 1]?.hotelDay === +hd && todayEls.hotelCard.style.display !== 'none') {
    const more = todayEls.hotelCard.querySelector('.hotel-more');
    if (more) more.open = true;
    todayEls.hotelCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  switchTab('itinerary');
  setTimeout(() => {
    const card = document.getElementById('hotel-card-' + hd) || document.getElementById('day-card-' + hd);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}
document.getElementById('panel-today').addEventListener('click', e => {
  const dayBtn = e.target.closest('[data-day]');
  if (dayBtn) { selectedDay = +dayBtn.dataset.day; followToday = selectedDay === TRIP_DAY; renderToday(); return; }
  const offlineMap = e.target.closest('[data-offline-map]');
  if (offlineMap) { openOfflineMap(offlineMap.dataset.offlineMap); return; }
  const scenic = e.target.closest('[data-scenic]');
  if (scenic) {
    switchTab('scenic');
    document.getElementById('scenic-guide-' + scenic.dataset.scenic).scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const pick = e.target.closest('[data-pick]');
  if (pick) goPickHotel(pick.dataset.pick);
});

function refreshPickButtons() {
  document.querySelectorAll('.pick-hotel').forEach(b => {
    const on = String(booked[b.dataset.stay]) === b.dataset.id;
    b.textContent = on ? '✓ 已订这家' : '订了这家';
    b.classList.toggle('primary', on);
  });
  document.querySelectorAll('[data-continue-stay]').forEach(el => {
    const hd = +el.dataset.continueStay;
    const picked = bookedHotel(hd);
    const span = el.querySelector('span');
    if (span) {
      span.innerHTML = `<strong>续住不换酒店：</strong>${picked ? `已标记「${picked.name}」（与 Day ${hd} 同酒店）` : `继续住 Day ${hd} 同一酒店（${STAY_LABELS[hd] || ''}）`}`;
    }
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pick-hotel');
  if (!b) return;
  const stay = b.dataset.stay;
  if (String(booked[stay]) === b.dataset.id) delete booked[stay];
  else booked[stay] = +b.dataset.id;
  localStorage.setItem(BOOKED_KEY, JSON.stringify(booked));
  for (const route of activeRoutes.values()) route.drawStops();
  refreshPickButtons();
  renderToday();
});

function refreshClock() {
  const next = chinaNow();
  const nextOffset = Math.round((Date.UTC(next.y, next.mo - 1, next.d) - TRIP_START_UTC) / 86400000);
  const dayChanged = nextOffset !== dayOffset;
  NOW = next;
  dayOffset = nextOffset;
  TRIP_DAY = dayOffset >= 0 && dayOffset < TRIP_DAYS ? dayOffset + 1 : null;
  if (dayChanged) {
    if (followToday) selectedDay = TRIP_DAY || (dayOffset < 0 ? 1 : TRIP_DAYS);
    renderToday();
    return;
  }
  const minutes = NOW.h * 60 + NOW.mi;
  todayEls.timeline.querySelectorAll('.now-row').forEach(row => {
    const current = TRIP_DAY === selectedDay && minutes >= +row.dataset.from && minutes < +row.dataset.to;
    row.classList.toggle('current', current);
    row.classList.toggle('past', TRIP_DAY === selectedDay && minutes >= +row.dataset.to);
    const flag = row.querySelector('.now-flag');
    if (flag && !current) { flag.nextSibling?.remove(); flag.remove(); }
    if (!flag && current) row.querySelector('.now-text').insertAdjacentHTML('afterbegin', '<span class="now-flag">现在</span><br>');
  });
}
document.querySelectorAll('#itinerary-cards .daily-map').forEach(watchRoute);
refreshPickButtons();
renderToday();
setInterval(refreshClock, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshClock(); });
window.addEventListener('focus', refreshClock);
if (navigator.permissions && window.isSecureContext) {
  navigator.permissions.query({ name: 'geolocation' }).then(r => { if (r.state === 'granted') locate(true); }).catch(() => {});
}
if (IS_NATIVE_APP) {
  document.getElementById('offline-map-status').textContent = 'App 安装包已内置全部每日路线图和景区导览图，联网时支持在线热更新最新行程与图片；高德互动底图与外链导航仍需联网。';
  window.Capacitor?.Plugins?.App?.addListener('backButton', () => {
    const updateDialog = document.getElementById('update-dialog');
    if (updateDialog?.open) { updateDialog.close(); return; }
    if (stopSheet?.open) { stopSheet.close(); return; }
    if (typeof routeView !== 'undefined' && routeView?.open) { closeRouteView(); return; }
    if (moreSheet?.classList.contains('open')) { moreSheet.classList.remove('open'); return; }
    if (panelMap?.classList.contains('show-list')) { setMobileListVisible(false); return; }
    const activePanel = document.querySelector('.tab-panel.active');
    if (activePanel && activePanel.id !== 'panel-today') { switchTab('today'); return; }
    window.Capacitor.Plugins.App.exitApp();
  });
} else if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', async () => {
    const status = document.getElementById('offline-map-status');
    const updateStatus = async () => {
      const images = [...DAILY_GUIDES.map(g => dailyMapImage(g.day)),
        ...Object.values(SCENIC_MAPS).filter(info => info.image).map(info => info.image)];
      const cached = await Promise.all(images.map(image => caches.match(image)));
      status.textContent = cached.every(Boolean)
        ? '每日路线截图和景区导览图均已准备好，可离线放大；请勿清除浏览器站点数据。互动地图只缓存浏览过的区域，导航仍需联网。'
        : '每日路线截图和景区导览图尚未全部缓存，请保持联网并刷新页面后再检查。';
    };
    try {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        updateStatus().catch(error => {
          status.textContent = '检查离线缓存失败，请检查浏览器设置后刷新。';
          console.error('检查离线缓存失败', error);
        });
      });
      await navigator.serviceWorker.register('./sw.js', { scope: './' });
      await navigator.serviceWorker.ready;
      await updateStatus();
    } catch (error) {
      status.textContent = '离线缓存准备失败，请检查网络及浏览器设置后刷新。直接使用本地文件时，请保留整个配套文件夹。';
      console.error('离线缓存准备失败', error);
    }
  });
} else {
  document.getElementById('offline-map-status').textContent = '本地打开时请保留 index.html 及 assets 文件夹；通过 GitHub Pages 等网站使用时，先联网打开即可准备离线缓存。';
}
