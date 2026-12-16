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
│   │   ├── daily-maps/                  # 24 天路线参考图（day-01.png ~ day-24.png）
│   │   └── scenic-maps/                 # 景区离线导览图
│   ├── js/
│   │   ├── trip-data.js                 # 行程、点位、停车、医院与导览图数据
│   │   └── app.js                       # 交互逻辑与 Leaflet 地图
│   └── vendor/
│       └── leaflet/                     # 本地化 Leaflet 地图库
├── data/
│   └── points.csv                       # 地图点位导出表
├── docs/
│   └── itinerary.md                     # 完整书面行程文档
├── exports/
│   └── daily-cards/                     # 24 天手机长图（day-01.png ~ day-24.png，适合微信分享/手机相册保存）
└── .github/workflows/
    └── deploy-pages.yml                 # GitHub Actions 自动部署工作流
```

## 本地预览

```bash
python -m http.server 8000
```

浏览器打开 `http://127.0.0.1:8000/`（也可直接双击打开 `index.html`，离线图片和本地脚本均可用；PWA / Service Worker 需在 `http://localhost` 或 HTTPS 下启用）。

## 部署到 GitHub Pages

1. 将仓库推送到 GitHub（`main` 或 `master` 分支均可）。
2. 打开仓库 **Settings → Pages**：
   - **推荐（GitHub Actions）**：将 **Source** 设为 **GitHub Actions**，推送后 `.github/workflows/deploy-pages.yml` 会自动打包静态站点并发布。
   - **分支直出**：也可将 **Source** 设为 **Deploy from a branch**，选择 `main` / `/ (root)`，根目录即包含 `index.html` 与 `.nojekyll`。
3. 部署完成后在手机联网打开一次站点，等待「景区与停车」页显示离线资源就绪，即可离线查看每日路线图和景区导览图，并可添加到主屏幕作为应用使用。
