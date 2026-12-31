# 海南东线 + 广佛开平珠澳 · 24日家庭自驾手册（GitHub Pages）

面向家庭自驾出行的静态 Web / PWA 手册，涵盖**第一段：海南东线 15 天（1/2–1/16，4人）**与**第二段：广佛开平珠澳 9 天大环线（1/17–1/25，6人合体）**，包含每日重点与可跳过项、24 张离线每日路线图、全景交互地图、百度/高德双导航、可打勾预约总清单、双档住宿、停车场与沿线 10 家急诊医院。

## 项目结构

```text
.
├── index.html                           # GitHub Pages 入口页
├── 404.html                             # GitHub Pages 404 回退页
├── manifest.webmanifest                 # PWA 清单（支持子路径安装）
├── sw.js                                # Service Worker 离线缓存
├── .nojekyll                            # 禁用 Jekyll 处理，原样托管静态资源
├── assets/
│   ├── css/
│   │   └── styles.css                   # 响应式样式（手机/平板/桌面/大字模式）
│   ├── icons/                           # PWA 与站点图标
│   │   ├── icon.svg
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   ├── images/
│   │   ├── coast.svg                    # 首页海岸插画（支持离线显示）
│   │   ├── daily-maps/                  # 24 天路线参考图（day-01.png ~ day-24.png）
│   │   └── scenic-maps/                 # 景区离线导览图
│   ├── js/
│   │   ├── trip-data.js                 # 行程、点位、停车、医院与导览图数据
│   │   ├── route-stops.js               # 每日路线图的可点击标注，更换底图时需同步核对
│   │   ├── route-map.js                 # 按需加载的高德互动地图与离线切换
│   │   └── app.js                       # 交互逻辑与 Leaflet 地图
│   └── vendor/
│       └── leaflet/                     # 本地化 Leaflet 地图库
├── data/
│   └── points.csv                       # 地图点位导出表
├── docs/
│   └── itinerary.md                     # 完整书面行程文档
├── exports/
│   └── daily-cards/                     # 24 天手机长图（day-01.png ~ day-24.png，适合微信分享/手机相册保存）
├── android/                             # Capacitor Android 原生工程
├── scripts/
│   ├── prepare-www.mjs                  # 将静态网页与离线资源同步到 www/
│   └── build-apk.mjs                    # 本地 Gradle 打包 APK 脚本
├── capacitor.config.json                # Capacitor 应用配置（com.hainan.trip）
├── package.json                         # Capacitor 依赖与打包命令
└── .github/workflows/
    ├── deploy-pages.yml                 # GitHub Actions 自动部署 GitHub Pages
    └── build-apk.yml                    # GitHub Actions 自动编译 Android APK
```

## 每日路线图

「今天」和「每日行程」嵌入高德标准地图，支持拖动、双指缩放和全屏查看。手机上可双击放大、双指捏合缩小；桌面端另有缩放按钮。卫星图只在「全景地图」右上角切换。虚线按主线顺序直连，不是道路导航。「全程」恢复当日视野；有明确坐标的停车点可通过「停车」显示。未选酒店时住宿片区仅示候选酒店的范围中心，请以订单为准。

点图上的标记或图下的地点按钮即可查看详情，组合标注可切换具体地点。「地图定位」会在全景地图中放大选中的地点，无需授权；「我的位置」和「测量距离」需允许浏览器定位，距离为直线距离而非驾车里程。

断网或底图加载失败时自动切换到本地路线图，也可手动切换。Day 15～23 为行程顺序示意图，不表示方位、距离或道路。缓存完成后，路线图和地点详情可离线使用。全景地图离线时仅显示缓存过的底图，百度和高德导航需联网。

安卓版点击百度/高德导航以及携程酒店、景点来源等外链时，均会优先唤起手机已安装的对应 Android App（如百度地图、高德地图、携程旅行及其他支持该域名的原生应用）；未安装时自动回落到系统浏览器打开网页版。安卓正式版采用固定签名证书（通过 GitHub Secrets 注入），支持 **App 内自动检查并下载覆盖更新 APK**，以及联网时 **行程数据与离线地图在线热更新**（在「更多 → 检查更新」也可随时手动触发）。首次从旧调试版升级需先卸载旧版再安装固定签名正式版。

## 本地预览

```bash
python -m http.server 8000
```

浏览器打开 `http://127.0.0.1:8000/`（也可直接双击打开 `index.html`，离线图片和本地脚本均可用；PWA / Service Worker 需在 `http://localhost` 或 HTTPS 下启用）。

## 开发与自动发布流程（`dev` → PR → `main`）

1. 日常修改都在 **`dev`** 分支提交并推送（`git checkout dev`）。
2. 从 `dev` 向 **`main`** 发起 Pull Request，CI 会自动预编译 Android APK 进行校验（不会提前发版）。
3. 将 PR 合并到 `main` 后，GitHub Actions 自动并行完成两件事：
   - **GitHub Pages**：由 `.github/workflows/deploy-pages.yml` 自动部署最新网页版。
   - **GitHub Release（含 APK）**：由 `.github/workflows/build-apk.yml` 自动递增版本号（如 `v1.0.x`）、编译 APK 并发布到仓库 **Releases**，手机可直接下载 `.apk` 安装或覆盖升级。

## 部署到 GitHub Pages

1. 打开仓库 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**。
2. 每次 `dev` 合并到 `main` 后会自动发布；在手机联网打开一次站点，等待「景区与停车」页显示离线资源就绪，即可离线查看每日路线图和景区导览图，并可添加到主屏幕作为应用使用。

## 打包 Android APK（Capacitor）

本项目与 GitHub Pages 共用同一套静态前端代码，内置全部 24 天行程与离线路线图，同时支持定位、一键拨号及唤起高德/百度地图 App。

### 方式一：GitHub Releases 直接下载（推荐，免装 Android Studio）

- 每次 PR 合并到 `main`（或手动触发 **Actions → Build & Release Android APK**），会自动创建新 Release 并附上 `hainan-trip-v1.0.x.apk`。
- 直接打开仓库右侧 **Releases** 下载 `.apk` 传到安卓手机即可安装或覆盖升级（无需解压）。

### 方式二：本地打包（需 JDK 21 + Android SDK / Android Studio）

```bash
npm install
npm run cap:sync      # 同步网页资源到 android/ 工程
npm run android:apk   # 命令行编译，产物输出到 dist/hainan-trip-debug.apk
# 或运行 npm run cap:open 在 Android Studio 中打开并构建签名包
```
