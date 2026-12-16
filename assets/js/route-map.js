const activeRoutes = new Map();
const routeView = document.getElementById('route-view');
let expandedRoute;

function closeRouteView() {
  if (!expandedRoute) return;
  const figure = expandedRoute;
  expandedRoute = null;
  figure.prepend(routeView.firstElementChild);
  figure.querySelector('[data-action="expand"] span').textContent = '全屏';
  routeView.close();
  activeRoutes.get(figure)?.resize();
}
routeView.addEventListener('cancel', closeRouteView);

function releaseRoute(figure) {
  if (expandedRoute === figure) closeRouteView();
  activeRoutes.get(figure)?.destroy();
  activeRoutes.delete(figure);
}

function showRouteImage(figure, reason) {
  releaseRoute(figure);
  figure.querySelector('.route-live').hidden = true;
  figure.querySelector('.route-image').hidden = false;
  figure.querySelector('figcaption').hidden = false;
  figure.querySelector('[data-action="mode"]').textContent = '打开高德互动地图';
  figure.querySelector('.route-hint').textContent = reason;
}

function showRouteMap(figure) {
  if (activeRoutes.has(figure)) return;
  if (!navigator.onLine) {
    showRouteImage(figure, '当前离线，已显示本地路线图。');
    return;
  }
  const day = Number(figure.dataset.route);
  const guide = DAILY_GUIDES[day - 1];
  const live = figure.querySelector('.route-live');
  const canvas = live.querySelector('.route-canvas');
  const status = live.querySelector('.route-status');
  live.hidden = false;
  figure.querySelector('.route-image').hidden = true;
  figure.querySelector('figcaption').hidden = ![10, 14, 20].includes(day);
  figure.querySelector('[data-action="mode"]').textContent = '切换离线图';
  figure.querySelector('.route-hint').textContent = day === 10 ? '点标记查看住宿和休闲地点。'
    : '数字为主线，字母为备选。虚线仅示顺序，不是驾车路线。';
  const road = gaodeLayer();
  const view = L.map(canvas, { layers: [road], zoomControl: false, scrollWheelZoom: false, minZoom: 3, maxZoom: 18 });
  view.attributionControl.setPrefix(false);
  addMapZoom(view);
  const pins = L.featureGroup().addTo(view);
  const parking = L.featureGroup();
  const leaders = L.layerGroup().addTo(view);
  const position = L.layerGroup().addTo(view);
  const listeners = new AbortController();
  const report = text => { status.textContent = text; };
  let timeout;
  function unavailable() {
    if (!listeners.signal.aborted) showRouteImage(figure, '高德底图加载失败，已显示本地路线图，可点击上方按钮重试。');
  }
  road.on('loading', () => {
    clearTimeout(timeout);
    timeout = setTimeout(unavailable, 12000);
  });
  road.on('load', () => {
    if (!view.hasLayer(road)) return;
    clearTimeout(timeout);
    const tiles = road.getContainer().querySelectorAll('img');
    if (![...tiles].some(tile => tile.naturalWidth > 0)) unavailable();
  });

  function addPin(group, point, label, title, kind) {
    const icon = L.divIcon({
      className: `route-pin ${kind}`, html: label, iconSize: [32, 32], iconAnchor: [16, 16]
    });
    return L.marker(point, { icon, title, riseOnHover: true, zIndexOffset: group === parking ? 500 : 0 })
      .bindTooltip(title, { direction: 'top', offset: [0, -15] }).addTo(group);
  }
  // 仅错开屏幕上的编号，地理坐标、线路和导航终点不变。
  function arrangePins() {
    leaders.clearLayers();
    const occupied = [];
    const size = view.getSize();
    const markers = [...pins.getLayers(), ...(view.hasLayer(parking) ? parking.getLayers() : [])];
    for (const marker of markers) {
      if (!(marker instanceof L.Marker)) continue;
      const origin = view.latLngToContainerPoint(marker.getLatLng());
      let target = origin;
      const crowded = pt => occupied.some(other => other.distanceTo(pt) < 37);
      if (crowded(origin)) {
        const candidates = [];
        for (let radius = 16; radius <= 96; radius += 8) {
          for (let i = 0; i < 16; i++) {
            const angle = i * Math.PI / 8;
            const pt = origin.add([radius * Math.cos(angle), radius * Math.sin(angle)]).round();
            if (pt.x < 19 || pt.y < 19 || pt.x > size.x - 19 || pt.y > size.y - 22) continue;
            if (!crowded(pt)) candidates.push(pt);
          }
          if (candidates.length) break;
        }
        target = candidates[0] || origin;
      }
      occupied.push(target);
      const offset = target.subtract(origin);
      const el = marker.getElement();
      el.style.marginLeft = `${offset.x - 16}px`;
      el.style.marginTop = `${offset.y - 16}px`;
      if (!target.equals(origin)) {
        const style = { color: '#193b62', weight: 2, interactive: false };
        L.polyline([marker.getLatLng(), view.containerPointToLatLng(target)], style).addTo(leaders);
        L.circleMarker(marker.getLatLng(), { ...style, radius: 3, fillOpacity: 1 }).addTo(leaders);
      }
    }
  }
  function fit() {
    const bounds = pins.getBounds();
    if (view.hasLayer(parking)) bounds.extend(parking.getBounds());
    view.fitBounds(bounds, { padding: [42, 52], maxZoom: 15, animate: false });
    arrangePins();
  }
  function drawStops() {
    pins.clearLayers();
    const line = [];
    const stays = new Set();
    for (const stop of routeStops(day)) {
      const { label, ids, stay, name } = stop;
      const picked = stay && bookedHotel(stay);
      const point = ids.length ? POINTS.find(p => p.id === ids[0]) : picked;
      // 未选酒店时仅示候选住宿的中心，点开后必须先选具体门店。
      const coords = point ? L.latLng(point.lat, point.lng) : L.latLngBounds(
        POINTS.filter(p => p.day === stay && p.type.endsWith('档酒店')).map(p => [p.lat, p.lng])
      ).getCenter();
      const main = typeof label === 'number';
      if (main) line.push(coords);
      if (!ids.length) stays.add(stay);
      addPin(pins, coords, label, picked && !ids.length ? `已订 · ${picked.name}` : name,
        (!ids.length && picked) || label === '宿' ? 'hotel' : main ? 'main' : 'option')
        .on('click', () => openStop(day, stop));
    }
    if (!isNoHotelDay(guide)) {
      const hotel = bookedHotel(guide.hotelDay);
      if (hotel && !stays.has(guide.hotelDay)) {
        addPin(pins, [hotel.lat, hotel.lng], '宿', `已订 · ${hotel.name}`, 'hotel')
          .on('click', () => openStop(day, { name: '已订酒店', ids: [], stay: guide.hotelDay }));
      }
    }
    if (line.length > 1) {
      L.polyline(line, { color: '#1461db', weight: 4, dashArray: '7 7', interactive: false }).addTo(pins);
    }
    fit();
  }
  for (const pk of guide.parking.filter(p => p.lat && p.lng)) {
    addPin(parking, [pk.lat, pk.lng], 'P', pk.park, 'parking')
      .bindPopup(parkingDetails([pk]), { maxWidth: Math.min(300, canvas.clientWidth - 60), maxHeight: 160 });
  }
  function showPosition() {
    position.clearLayers();
    if (!userPos) return;
    L.circleMarker(userPos, { radius: 8, color: 'white', weight: 3, fillColor: '#1371ff', fillOpacity: 1 })
      .bindTooltip('我的位置').addTo(position);
  }
  function resize() {
    view.invalidateSize({ animate: false });
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  live.querySelector('.route-toolbar').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    report('');
    switch (button.dataset.action) {
      case 'fit': fit(); break;
      case 'parking':
        if (view.hasLayer(parking)) parking.remove();
        else parking.addTo(view);
        button.setAttribute('aria-pressed', String(view.hasLayer(parking)));
        fit();
        break;
      case 'locate':
        locate(false, report, () => {
          if (listeners.signal.aborted) return;
          view.setView(userPos, 16, { animate: false });
          report(`定位误差约 ${Math.round(userPos.acc)} 米 · 点「全程」返回`);
        });
        break;
      case 'expand':
        if (expandedRoute) closeRouteView();
        else {
          expandedRoute = figure;
          routeView.append(live);
          button.querySelector('span').textContent = '退出全屏';
          routeView.showModal();
          resize();
        }
        break;
    }
  }, { signal: listeners.signal });
  activeRoutes.set(figure, {
    resize, drawStops, showPosition,
    destroy() {
      listeners.abort();
      clearTimeout(timeout);
      observer.disconnect();
      view.off('moveend', arrangePins);
      view.remove();
      canvas.replaceChildren();
      live.querySelector('[data-action="parking"]')?.setAttribute('aria-pressed', 'false');
      report('');
    }
  });
  drawStops();
  view.on('moveend', arrangePins);
  showPosition();
}

// 只为视口附近的日期创建地图，避免一次请求 24 天的瓦片。
const routeObserver = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!target.isConnected || target === expandedRoute) continue;
    if (!isIntersecting) releaseRoute(target);
    else if (target.querySelector('.route-image').hidden) showRouteMap(target);
  }
}, { rootMargin: '160px 0px' });

function watchRoute(figure) {
  routeObserver.observe(figure);
}
function unwatchRoute(figure) {
  routeObserver.unobserve(figure);
  releaseRoute(figure);
}
document.addEventListener('click', e => {
  const button = e.target.closest('.daily-map [data-action="mode"]');
  if (!button) return;
  const figure = button.closest('.daily-map');
  if (figure.querySelector('.route-image').hidden) showRouteImage(figure, '点图上标注查看地点。');
  else showRouteMap(figure);
});
window.addEventListener('offline', () => {
  for (const figure of activeRoutes.keys()) showRouteImage(figure, '当前离线，已显示本地路线图。');
});
